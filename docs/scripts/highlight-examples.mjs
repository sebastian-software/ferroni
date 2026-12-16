import { highlightCode } from "ardo/vite";
import { paperTheme } from "ferramenta-family/syntax";
import { writeFile } from "node:fs/promises";

import specimens from "../app/data/home-specimens.json" with { type: "json" };
import walkthrough from "../app/data/regex-walkthrough.json" with { type: "json" };

async function highlight(text, language) {
  const rendered = await highlightCode(text, language, { theme: paperTheme });
  const html = rendered.split("<code>")[1]?.split("</code>")[0];
  if (!html?.includes('style="color:'))
    throw new Error(`Missing Ferriki tokens for ${language}: ${text.slice(0, 40)}`);
  return html;
}

const { guardrails } = specimens;
/** The Rust that runs the walkthrough's scanner, built from its patterns. */
const scannerSource = [
  "use ferroni::prelude::*;",
  "",
  "let mut scanner = Scanner::new(&[",
  ...specimens.scanner.patterns.map(
    (pattern) => `    ${pattern.includes('"') ? `r#"${pattern}"#` : `r"${pattern}"`},`,
  ),
  "])?;",
  "",
  "let mut from = 0;",
  "while let Some(m) = scanner.find_next_match(line, from, ScannerFindOptions::NONE) {",
  "    let hit = &m.captures()[0];",
  "    // m.index is the winning pattern, hit.start..hit.end the match",
  "    from = hit.end;",
  "}",
].join("\n");

const examples = {
  scanner: await highlight(scannerSource, "rust"),
  strict: await highlight(
    `Regex::builder(r"${guardrails.pattern}")\n    .reject_backtracking_risks(true)\n    .build()`,
    "rust",
  ),
  timeout: await highlight(
    `Regex::new(r"${guardrails.timeoutPattern}")?\n    .find_with(&"a".repeat(${String(guardrails.timeoutRepeat)}), options)`,
    "rust",
  ),
  patterns: Object.fromEntries(
    await Promise.all(
      walkthrough.syntax.map(async ({ pattern }) => [pattern, await highlight(pattern, "regex")]),
    ),
  ),
};
// eslint-disable-next-line security/detect-non-literal-fs-filename -- Fixed output path relative to this build script.
await writeFile(new URL("../app/data/syntax.json", import.meta.url), JSON.stringify(examples));
