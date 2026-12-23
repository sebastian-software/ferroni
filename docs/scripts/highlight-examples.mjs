import { highlightCode } from "ardo/vite";
import { foundryTheme, paperTheme } from "ferramenta-family/syntax";
import { writeFile } from "node:fs/promises";

import specimens from "../app/data/home-specimens.json" with { type: "json" };
import walkthrough from "../app/data/regex-walkthrough.json" with { type: "json" };

/** The homepage stands on the dark Foundry surface, the guide on light paper. */
async function highlight(text, language, theme = foundryTheme) {
  const rendered = await highlightCode(text, language, { theme });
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

/** The first call in the installation chapter: the workbench's version lookbehind. */
const version = specimens.workbench.find(({ id }) => id === "version");
if (!version) throw new Error("The installation chapter needs the version specimen.");
const { before, matched, after } = version.match;
const firstSource = [
  "use ferroni::prelude::*;",
  "",
  `let re = Regex::new(r"${version.pattern}")?;`,
  `let yaml = ${JSON.stringify(before + matched + after)};`,
  "",
  "if let Some(found) = re.find(yaml) {",
  '    println!("{}", found.as_str());',
  "}",
].join("\n");

/** Highlighted patterns by their source text. */
async function patterns(sources, theme) {
  const entries = sources.map(async (source) => [source, await highlight(source, "regex", theme)]);
  return Object.fromEntries(await Promise.all(entries));
}

const examples = {
  first: await highlight(firstSource, "rust"),
  scanner: await highlight(scannerSource, "rust"),
  strict: await highlight(
    `Regex::builder(r"${guardrails.pattern}")\n    .reject_backtracking_risks(true)\n    .build()`,
    "rust",
  ),
  timeout: await highlight(
    `Regex::new(r"${guardrails.timeoutPattern}")?\n    .find_with(&"a".repeat(${String(guardrails.timeoutRepeat)}), options)`,
    "rust",
  ),
  warnings: await highlight(
    `Regex::new(r"${guardrails.pattern}")?\n    .backtracking_warnings()`,
    "rust",
  ),
  specimens: await patterns(
    specimens.workbench.map(({ pattern }) => pattern),
    foundryTheme,
  ),
  patterns: await patterns(
    walkthrough.syntax.map(({ pattern }) => pattern),
    paperTheme,
  ),
};
// eslint-disable-next-line security/detect-non-literal-fs-filename -- Fixed output path relative to this build script.
await writeFile(new URL("../app/data/syntax.json", import.meta.url), JSON.stringify(examples));
