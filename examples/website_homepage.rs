//! Generate the real output the home page shows: Ferroni's match for every
//! selected feature, a date read by named captures and rewritten, the scanner
//! steps on an ASCII line and on a line where bytes and UTF-16 units differ, the
//! workbench's grammar-style patterns, and the backtracking guardrails. `pnpm sample:write` in `docs/` writes the result
//! to `docs/app/data/home-specimens.json`; `pnpm sample:check` compares it.

use std::path::Path;
use std::time::Duration;

use ferroni::prelude::*;
use serde_json::{Value, json};

const DATE_PATTERN: &str = r"(?<=Date: )(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})";
const DATE_TEXT: &str = "Date: 2026-09-26";
const DATE_REPLACEMENT: &str = "${day}.${month}.${year}";
const SCANNER_PATTERNS: [&str; 3] = [r"\b(function|const|let|var)\b", r#""[^"]*""#, r"//.*$"];
const ASCII_LINE: &str = r#"const x = "hello" // greeting"#;
const WIDE_LINE: &str = r#"let größe = "Straße" // Maß"#;
const RISKY_PATTERN: &str = r"(a+)+$";
const HOSTILE_PATTERN: &str = r"(a+)+b";
const HOSTILE_REPEAT: usize = 40;
const TIME_LIMIT_MS: u64 = 50;

/// A pattern of the homepage's workbench, with the feature of the checked
/// matrix it relies on.
struct Specimen {
    tab: &'static str,
    id: &'static str,
    label: &'static str,
    feature: &'static str,
    pattern: &'static str,
    input: &'static str,
}

const WORKBENCH: [Specimen; 9] = [
    Specimen {
        tab: "backreferences",
        id: "heredoc",
        label: "Shell heredoc",
        feature: "backreference",
        pattern: r"(?m)<<(?<tag>\w+).*?^\k<tag>$",
        input: "psql <<SQL\nSELECT count(*) FROM orders;\nSQL\necho done",
    },
    Specimen {
        tab: "backreferences",
        id: "raw-string",
        label: "Rust raw string",
        feature: "backreference",
        pattern: r#"(?m)r(?<hashes>#+)".*?"\k<hashes>"#,
        input: r##"let html = r#"<a href="/guide">"#;"##,
    },
    Specimen {
        tab: "backreferences",
        id: "fence",
        label: "Markdown fence",
        feature: "backreference",
        pattern: r"(?m)^(?<fence>`{3,})(?<lang>\w+)$.*?^\k<fence>$",
        input: "Install it:\n```sh\ncargo add ferroni\n```\nThen run it.",
    },
    Specimen {
        tab: "lookbehind",
        id: "version",
        label: "Any distance",
        feature: "unbounded_lookbehind",
        pattern: r"(?<=version:\s*)\d+\.\d+\.\d+",
        input: "name: storefront\nversion:   4.12.0",
    },
    Specimen {
        tab: "lookbehind",
        id: "method",
        label: "Method call",
        feature: "lookaround",
        pattern: r"(?<=\.)\w+(?=\()",
        input: "const total = cart.subtotal() + shipping;",
    },
    Specimen {
        tab: "recursion",
        id: "css",
        label: "CSS function",
        feature: "subexpression",
        pattern: r"clamp(?<args>\((?:[^()]++|\g<args>)*\))",
        input: "font-size: clamp(1rem, calc(2vw + (1rem / 2)), 3rem);",
    },
    Specimen {
        tab: "recursion",
        id: "comment",
        label: "Nested comment",
        feature: "subexpression",
        pattern: r"(?m)(?<comment>/\*(?:(?!/\*|\*/).|\g<comment>)*\*/)",
        input: "/* outer /* inner */ still outer */ fn main() {}",
    },
    Specimen {
        tab: "unicode",
        id: "folding",
        label: "Case folding",
        feature: "full_case_folding",
        pattern: r"(?i)strasse",
        input: "Hauptstraße 12, 10827 Berlin",
    },
    Specimen {
        tab: "unicode",
        id: "script",
        label: "Script property",
        feature: "unicode_properties",
        pattern: r"\p{Greek}+",
        input: "The Greek word κόσμος means order.",
    },
];

/// The features and engine support checked by `tests/regex_feature_matrix.rs`.
fn capabilities() -> Value {
    let path = Path::new(env!("CARGO_MANIFEST_DIR")).join("docs/app/data/regex-capabilities.json");
    let text = std::fs::read_to_string(path).expect("the capability matrix is readable");
    serde_json::from_str(&text).expect("the capability matrix is JSON")
}

fn features() -> Result<Vec<Value>, RegexError> {
    let capabilities = capabilities();
    let mut features = Vec::new();
    for feature in capabilities["features"].as_array().expect("a feature list") {
        let pattern = feature["pattern"].as_str().expect("a pattern");
        let input = feature["input"].as_str().expect("an input");
        let found = Regex::new(pattern)?
            .find(input)
            .expect("every selected feature matches its input");
        features.push(json!({
            "id": feature["id"], "label": feature["label"], "pattern": pattern,
            "input": input, "support": feature["support"],
            "match": {
                "before": &input[..found.start()], "matched": found.as_str(),
                "after": &input[found.end()..], "start": found.start(), "end": found.end(),
            },
        }));
    }
    Ok(features)
}

/// Ferroni's match and named captures for every workbench pattern.
fn workbench() -> Result<Vec<Value>, RegexError> {
    let mut specimens = Vec::new();
    for specimen in &WORKBENCH {
        let input = specimen.input;
        let regex = Regex::new(specimen.pattern)?;
        let captures = regex
            .captures(input)
            .expect("every workbench pattern matches its input");
        let found = captures.get(0).expect("group 0 is the whole match");
        let named: Vec<Value> = regex
            .capture_names()
            .flatten()
            .filter_map(|name| captures.name(name).map(|value| (name, value)))
            .map(|(name, value)| {
                json!({ "name": name, "value": value.as_str(), "start": value.start(), "end": value.end() })
            })
            .collect();
        specimens.push(json!({
            "tab": specimen.tab, "id": specimen.id, "label": specimen.label,
            "feature": specimen.feature, "pattern": specimen.pattern,
            "match": {
                "before": &input[..found.start()], "matched": found.as_str(),
                "after": &input[found.end()..], "start": found.start(), "end": found.end(),
            },
            "captures": named,
        }));
    }
    Ok(specimens)
}

fn date() -> Result<Value, RegexError> {
    let regex = Regex::new(DATE_PATTERN)?;
    let captures = regex.captures(DATE_TEXT).expect("the sample date matches");
    let named: Vec<Value> = ["year", "month", "day"]
        .iter()
        .map(|name| {
            let value = captures.name(name).expect("the named group exists");
            json!({ "name": name, "value": value.as_str(), "start": value.start(), "end": value.end() })
        })
        .collect();
    Ok(json!({
        "pattern": DATE_PATTERN, "input": DATE_TEXT, "captures": named,
        "replacement": DATE_REPLACEMENT,
        "replaced": regex.replace_all(DATE_TEXT, DATE_REPLACEMENT),
    }))
}

fn scan(scanner: &mut Scanner, input: &str) -> Value {
    let mut steps = Vec::new();
    let mut from = 0;
    while let Some(found) = scanner.find_next_match(input, from, ScannerFindOptions::NONE) {
        let hit = &found.captures()[0];
        steps.push(json!({
            "from": from, "index": found.index, "start": hit.start, "end": hit.end,
            "utf16Start": input[..hit.start].encode_utf16().count(),
            "utf16End": input[..hit.end].encode_utf16().count(),
            "matched": &input[hit.start..hit.end],
        }));
        from = hit.end;
    }
    json!({ "input": input, "steps": steps })
}

fn guardrails() -> Result<Value, RegexError> {
    let warnings: Vec<String> = Regex::new(RISKY_PATTERN)?
        .backtracking_warnings()
        .iter()
        .map(ToString::to_string)
        .collect();
    let strict = Regex::builder(RISKY_PATTERN)
        .reject_backtracking_risks(true)
        .build()
        .expect_err("the strict build refuses the risky pattern");
    let hostile = "a".repeat(HOSTILE_REPEAT);
    let options = SearchOptions::new().timeout(Duration::from_millis(TIME_LIMIT_MS));
    let stopped = Regex::new(HOSTILE_PATTERN)?
        .find_with(&hostile, options)
        .expect_err("the time limit stops the hostile search");
    Ok(json!({
        "pattern": RISKY_PATTERN, "warnings": warnings, "strictError": strict.to_string(),
        "timeoutPattern": HOSTILE_PATTERN, "timeoutRepeat": HOSTILE_REPEAT,
        "timeoutMs": TIME_LIMIT_MS, "timeoutError": format!("{stopped:?}"),
    }))
}

fn main() -> Result<(), RegexError> {
    let mut scanner = Scanner::new(&SCANNER_PATTERNS)?;
    let ascii = scan(&mut scanner, ASCII_LINE);
    let wide = scan(&mut scanner, WIDE_LINE);
    let specimens = json!({
        "features": features()?,
        "date": date()?,
        "scanner": { "patterns": SCANNER_PATTERNS, "ascii": ascii, "wide": wide },
        "workbench": workbench()?,
        "guardrails": guardrails()?,
    });
    println!(
        "{}",
        serde_json::to_string_pretty(&specimens).expect("the specimens serialize")
    );
    Ok(())
}
