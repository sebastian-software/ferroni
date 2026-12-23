import {
  MonoActions,
  MonoCapabilityGrid,
  type MonoCapabilityItem,
  MonoChapter,
  MonoCredit,
  MonoDisclosure,
} from "ferramenta-family/monografie";
import { capture, scanner } from "ferramenta-family/photography/ferroni";

import { speedupOverC } from "./benchmark-summary";
import { EvidenceDialog } from "./evidence-dialog";
import { FeatureSpecimens } from "./feature-specimens";
import { Highlighted } from "./highlighted";
import { featureCount, spelled } from "./home-specimen-data";
import { PatternWorkbench } from "./pattern-workbench";
import { ScannerWalkthrough } from "./scanner-walkthrough";
import { UNSAFE_SITES, upstreamCases } from "./upstream-tests";

const capitalized = (text: string) => `${text[0].toUpperCase()}${text.slice(1)}`;

/* The home page's reading chapters: the scanner, the overview and the syntax. */

export function Scanner() {
  return (
    <MonoChapter
      id="fr-scanner"
      photo={{
        ...scanner,
        position: "right",
        alt: "The lens isolates const, the first keyword on the line.",
      }}
      label="Scanner"
      title="Many patterns in. The next token out."
      lead={
        <>
          <p>
            A highlighter asks the same question at every position: keyword, string or comment,
            which one comes next? Give Ferroni’s scanner the patterns that apply. It returns the
            earliest match, the pattern that won and its capture groups.
          </p>
          <p>
            It follows the scanning model of vscode-oniguruma and reports both byte and UTF-16
            positions, so a JavaScript editor colors the right character. Your runtime keeps the
            grammar and the scopes.
          </p>
        </>
      }
    >
      <ScannerWalkthrough />
      <MonoDisclosure summary="Show the Rust behind it">
        <pre className="fr-code fr-scan-code">
          <Highlighted name="scanner" />
        </pre>
      </MonoDisclosure>
      <MonoCredit>
        <a href="https://ferriki.dev">Ferriki</a> runs TextMate grammars on this scanner. The{" "}
        <a href="/guide/scanner">scanner guide</a> shows how to build your own tokenizer.
      </MonoCredit>
    </MonoChapter>
  );
}

const CAPABILITIES: MonoCapabilityItem[] = [
  {
    tag: "Speed",
    title: "Search faster than C",
    summary:
      "Compile a pattern once and reuse it on every line, without generating machine code at runtime.",
    meta: `${speedupOverC()} vs. Oniguruma`,
    href: "#fr-speed",
  },
  {
    tag: "Compatibility",
    title: "Keep every offset",
    summary:
      "Oniguruma’s engine, ported function by function and checked against its own test cases.",
    meta: `${upstreamCases} upstream tests`,
    href: "#fr-why",
  },
  {
    tag: "Syntax",
    title: "Bring the difficult patterns",
    summary:
      "Lookbehind over any distance, backreferences, recursion and Unicode case folding, in twelve syntax modes.",
    meta: `${String(featureCount.ferroni)} / ${String(featureCount.total)} features`,
    href: "#fr-syntax",
  },
  {
    tag: "Scanner",
    title: "Find the next token",
    summary:
      "Search several patterns at once and learn which one won, in the units your editor uses.",
    meta: "Bytes and UTF-16",
    href: "#fr-scanner",
  },
  {
    tag: "Safety",
    title: "Put a limit on every search",
    summary:
      "Time, retry and stack limits for text you did not write, on an engine that processes buffers in safe Rust.",
    meta: `${String(UNSAFE_SITES)} unsafe sites`,
    href: "#fr-safety",
  },
  {
    tag: "Startup",
    title: "Compile a grammar once",
    summary:
      "Share patterns between scanners, or ship them prepared so the next start only decodes them.",
    meta: "Native and WebAssembly",
    href: "#fr-precompiled",
  },
];

export function Capabilities() {
  return (
    <MonoChapter
      id="fr-capabilities"
      label="Overview"
      title="From one match to a whole grammar."
      lead={
        <p>
          One crate covers everyday matching, demanding Oniguruma patterns and the scanner under a
          syntax highlighter.
        </p>
      }
    >
      <MonoCapabilityGrid label="What Ferroni covers" items={CAPABILITIES} />
    </MonoChapter>
  );
}

/** The complete feature comparison, one click away and part of the static page. */
function FeatureComparison() {
  return (
    <EvidenceDialog
      action={`Compare all ${spelled(featureCount.total)} features`}
      title="Which engine supports what"
      subtitle="Every pattern ran against real text. The highlighted text is the match Ferroni returned."
    >
      <FeatureSpecimens />
      <MonoCredit>
        Every Yes and No is an executable check in <code>tests/regex_feature_matrix.rs</code>.
        Ruby’s Onigmo is part of the{" "}
        <a href="/perf/regex-workloads#syntax-coverage">full syntax comparison</a>.
      </MonoCredit>
    </EvidenceDialog>
  );
}

export function Syntax() {
  return (
    <MonoChapter
      id="fr-syntax"
      photo={{
        ...capture,
        position: "left",
        alt: "The reader underlines 2026, 09 and 26 separately, leaving the Date label untouched.",
      }}
      label="Syntax"
      title={`${capitalized(spelled(featureCount.total))} features checked. One Rust engine has them all.`}
      lead={
        <>
          <p>
            A heredoc ends with the word that opened it. A nested comment closes as often as it
            opened. TextMate grammars describe both with backreferences and recursion, because they
            are written for Oniguruma.
          </p>
          <p>
            Ferroni runs those patterns unchanged, in all twelve Oniguruma syntax modes and on
            Unicode 18.0 tables. Among the Rust engines we checked, it is the only one that passes
            all {spelled(featureCount.total)} features.
          </p>
        </>
      }
    >
      <PatternWorkbench />
      <MonoActions>
        <FeatureComparison />
      </MonoActions>
    </MonoChapter>
  );
}
