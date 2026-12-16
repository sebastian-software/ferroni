//! Rust-only ([ADR-008](https://ferroni.dev/adr/008-rust-only-optimizations)):
//! the read-only tables of compiled programs, shared between every live
//! program that holds the same one. A program that compiles many patterns
//! repeats a few classes and start-byte maps in most of them: a Unicode class
//! such as `\w` is kilobytes of code ranges, and a byte map is 256 bytes.

use std::borrow::Borrow;
use std::collections::HashMap;
use std::hash::{BuildHasher, Hash, RandomState};
use std::sync::{Arc, Mutex, PoisonError, Weak};

use crate::regint::CHAR_MAP_SIZE;

/// One table per type of shared value. Entries are weak, so a value goes
/// when its last program does; dead ones are swept whenever the table has
/// doubled since the last sweep.
struct Interner<T: ?Sized> {
    table: Mutex<Option<Table<T>>>,
}

struct Table<T: ?Sized> {
    state: RandomState,
    by_hash: HashMap<u64, Vec<Weak<T>>>,
    entries: usize,
    swept_at: usize,
}

impl<T: ?Sized + Hash + Eq> Interner<T> {
    const fn new() -> Self {
        Interner {
            table: Mutex::new(None),
        }
    }

    /// The live value equal to `value`, or `value` itself, now shared.
    fn share<V: Borrow<T> + Into<Arc<T>>>(&self, value: V) -> Arc<T> {
        let mut table = self.table.lock().unwrap_or_else(PoisonError::into_inner);
        let table = table.get_or_insert_with(|| Table {
            state: RandomState::new(),
            by_hash: HashMap::new(),
            entries: 0,
            swept_at: 0,
        });
        let hash = table.state.hash_one(value.borrow());
        let bucket = table.by_hash.entry(hash).or_default();
        if let Some(shared) = bucket
            .iter()
            .filter_map(Weak::upgrade)
            .find(|shared| **shared == *value.borrow())
        {
            return shared;
        }
        let shared: Arc<T> = value.into();
        bucket.push(Arc::downgrade(&shared));
        table.entries += 1;
        if table.entries >= 2 * table.swept_at.max(256) {
            table.by_hash.retain(|_, bucket| {
                bucket.retain(|weak| weak.strong_count() > 0);
                !bucket.is_empty()
            });
            table.entries = table.by_hash.values().map(Vec::len).sum();
            table.swept_at = table.entries;
        }
        shared
    }
}

static CLASS_RANGES: Interner<[u32]> = Interner::new();
static BYTE_MAPS: Interner<[u8; CHAR_MAP_SIZE]> = Interner::new();

/// The code ranges of a multibyte class.
pub(crate) fn class_ranges(ranges: Vec<u32>) -> Arc<[u32]> {
    // Only a range table worth more than the lookup that shares it.
    if ranges.len() < 8 {
        return ranges.into();
    }
    CLASS_RANGES.share(ranges)
}

/// A byte map: the optimizer's, or a map of the bytes a match starts with.
pub(crate) fn byte_map(map: [u8; CHAR_MAP_SIZE]) -> Arc<[u8; CHAR_MAP_SIZE]> {
    BYTE_MAPS.share(map)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn equal_tables_are_one_allocation() {
        let mut map = [0u8; CHAR_MAP_SIZE];
        map[b'a' as usize] = 1;
        let first = byte_map(map);
        assert!(Arc::ptr_eq(&first, &byte_map(map)));
        map[b'b' as usize] = 1;
        assert!(!Arc::ptr_eq(&first, &byte_map(map)));

        let ranges: Vec<u32> = (0..9).collect();
        assert!(Arc::ptr_eq(
            &class_ranges(ranges.clone()),
            &class_ranges(ranges)
        ));
    }

    #[test]
    fn a_table_goes_with_its_last_holder() {
        let mut map = [0u8; CHAR_MAP_SIZE];
        map[0x7f] = 3;
        let weak = Arc::downgrade(&byte_map(map));
        assert_eq!(weak.strong_count(), 0);
        assert_eq!(byte_map(map)[0x7f], 3);
    }
}
