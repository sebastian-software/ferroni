//! Rust-only ([ADR-008](https://ferroni.dev/adr/008-rust-only-optimizations)):
//! the read-only tables of compiled programs, shared between every live
//! program that holds the same one. A program that compiles many patterns
//! repeats a few classes and start-byte maps in most of them: a Unicode class
//! such as `\w` is kilobytes of code ranges, and a byte map is 256 bytes.

use std::borrow::Borrow;
use std::collections::HashSet;
use std::hash::Hash;
use std::ops::Deref;
use std::sync::{Arc, LazyLock, Mutex, MutexGuard, PoisonError};

use crate::regint::CHAR_MAP_SIZE;

type Table<T> = LazyLock<Mutex<HashSet<Arc<T>>>>;

/// A kind of value that is shared.
pub(crate) trait Shareable: Hash + Eq + 'static {
    /// Those in use.
    fn table() -> &'static Table<Self>;
    /// What a holder is left with once it has given its value up.
    fn nothing() -> Arc<Self>;
}

impl Shareable for [u32] {
    fn table() -> &'static Table<Self> {
        static CLASS_RANGES: Table<[u32]> = LazyLock::new(Mutex::default);
        &CLASS_RANGES
    }
    fn nothing() -> Arc<Self> {
        static NOTHING: LazyLock<Arc<[u32]>> = LazyLock::new(Arc::default);
        Arc::clone(&NOTHING)
    }
}

impl Shareable for [u8; CHAR_MAP_SIZE] {
    fn table() -> &'static Table<Self> {
        static BYTE_MAPS: Table<[u8; CHAR_MAP_SIZE]> = LazyLock::new(Mutex::default);
        &BYTE_MAPS
    }
    fn nothing() -> Arc<Self> {
        static NOTHING: LazyLock<Arc<[u8; CHAR_MAP_SIZE]>> =
            LazyLock::new(|| Arc::new([0; CHAR_MAP_SIZE]));
        Arc::clone(&NOTHING)
    }
}

fn locked<T: Shareable + ?Sized>() -> MutexGuard<'static, HashSet<Arc<T>>> {
    T::table().lock().unwrap_or_else(PoisonError::into_inner)
}

/// A value its table holds for as long as a program does: the last `Shared`
/// to go takes it out and frees it.
#[derive(Debug, PartialEq, Eq)]
pub(crate) struct Shared<T: Shareable + ?Sized>(Arc<T>);

impl<T: Shareable + ?Sized> Clone for Shared<T> {
    fn clone(&self) -> Self {
        Shared(Arc::clone(&self.0))
    }
}

impl<T: Shareable + ?Sized> Shared<T> {
    /// The value in use that equals `value`, or `value` itself from now on.
    fn new<V: Borrow<T> + Into<Arc<T>>>(value: V) -> Self {
        let mut table = locked::<T>();
        let shared = match table.get(value.borrow()) {
            Some(shared) => Arc::clone(shared),
            None => {
                let shared: Arc<T> = value.into();
                table.insert(Arc::clone(&shared));
                shared
            }
        };
        Shared(shared)
    }

    /// A value too small to be worth a table entry.
    fn alone(value: impl Into<Arc<T>>) -> Self {
        Shared(value.into())
    }
}

impl<T: Shareable + ?Sized> Deref for Shared<T> {
    type Target = T;

    #[inline]
    fn deref(&self) -> &T {
        &self.0
    }
}

impl<T: Shareable + ?Sized> Drop for Shared<T> {
    fn drop(&mut self) {
        // The table's own is one more, so a lone reference is not in it.
        if Arc::strong_count(&self.0) == 1 {
            return;
        }
        let mut table = locked::<T>();
        // Given up under the lock, so that of two that go at once one is the last.
        let given_up = std::mem::replace(&mut self.0, T::nothing());
        if Arc::strong_count(&given_up) == 2 {
            table.remove(&*given_up);
        }
        drop(given_up);
    }
}

/// The code ranges of a multibyte class.
pub(crate) fn class_ranges(ranges: Vec<u32>) -> Shared<[u32]> {
    // Only a range table worth more than the lookup that shares it.
    if ranges.len() < 8 {
        return Shared::alone(ranges);
    }
    Shared::new(ranges)
}

/// A byte map: the optimizer's, or a map of the bytes a match starts with.
pub(crate) fn byte_map(map: [u8; CHAR_MAP_SIZE]) -> Shared<[u8; CHAR_MAP_SIZE]> {
    Shared::new(map)
}

#[cfg(test)]
mod tests {
    use super::*;

    fn in_use<T: Shareable + ?Sized>(value: &T) -> bool {
        locked::<T>().contains(value)
    }

    #[test]
    fn equal_tables_are_one_allocation() {
        let mut map = [0u8; CHAR_MAP_SIZE];
        map[b'a' as usize] = 1;
        let first = byte_map(map);
        assert!(std::ptr::eq(&*first, &*byte_map(map)));
        map[b'b' as usize] = 1;
        assert!(!std::ptr::eq(&*first, &*byte_map(map)));

        let ranges: Vec<u32> = (0..9).collect();
        let first = class_ranges(ranges.clone());
        assert!(std::ptr::eq(&*first, &*class_ranges(ranges)));
    }

    #[test]
    fn a_table_is_freed_with_its_last_holder() {
        let mut map = [0u8; CHAR_MAP_SIZE];
        map[0x7f] = 3;
        let first = byte_map(map);
        // The table holds nothing but the value itself, which this watches.
        let freed = Arc::downgrade(&first.0);
        let second = first.clone();
        drop(first);
        assert!(in_use(&map));
        drop(second);
        assert!(!in_use(&map));
        assert_eq!(freed.strong_count(), 0);

        let few = class_ranges(vec![1, 0xE9, 0xE9]);
        let copy = few.clone();
        drop(few);
        assert_eq!(*copy, [1, 0xE9, 0xE9]);
    }

    #[test]
    fn holders_that_go_at_once_leave_nothing() {
        let ranges: Vec<u32> = (100..120).collect();
        std::thread::scope(|scope| {
            for _ in 0..8 {
                scope.spawn(|| {
                    for _ in 0..500 {
                        let held = class_ranges(ranges.clone());
                        assert_eq!(*held.clone(), *ranges);
                    }
                });
            }
        });
        assert!(!in_use(ranges.as_slice()));
    }
}
