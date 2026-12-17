// cspell:words mbstring Kosako Onigmo
import {
  MonoCard,
  MonoCards,
  MonoChapter,
  MonoCredit,
  MonoSpread,
  MonoVerdict,
  MonoWide,
} from "ferramenta-family/monografie";
import { capture, scanner } from "ferramenta-family/photography/ferroni";

import { CaptureSpecimen } from "./capture-specimen";
import { FeatureSpecimens } from "./feature-specimens";
import { Highlighted } from "./highlighted";
import { featureCount, spelled } from "./home-specimen-data";
import { ScannerWalkthrough } from "./scanner-walkthrough";

const capitalized = (text: string) => `${text[0].toUpperCase()}${text.slice(1)}`;

/* The home page's reading chapters: what a regex is, the syntax, the scanner. */

export function Explainer() {
  return (
    <MonoChapter
      id="fr-run"
      photo={{
        ...capture,
        position: "left",
        alt: "The reader underlines 2026, 09 and 26 separately, leaving the Date label untouched.",
      }}
      label="Named captures"
      title="Move the day. Keep the date."
      lead={
        <p>
          A log says <code>Date: 2026-09-26</code>. You want <code>26.09.2026</code>, with the label
          left in place. A regular expression describes which pieces of the text to find. Naming
          each piece lets you put them back in a different order.
        </p>
      }
    >
      <CaptureSpecimen />
    </MonoChapter>
  );
}

export function Syntax() {
  return (
    <MonoChapter
      id="fr-syntax"
      label="Syntax"
      bridge="A date needs only captures. Other text asks for more."
      title="What can a pattern ask for?"
      lead={
        <p>
          Find a word only if it follows a particular label. Spot a repeated word. Match Greek
          letters or treat ß and ss as equivalent. Ferroni supports all twelve Oniguruma syntax
          modes, including Ruby, Perl and Python.
        </p>
      }
    >
      <MonoSpread layout="balanced">
        <p>
          Rust’s <code>regex</code> crate leaves out lookbehind and backreferences to guarantee
          linear time. A grammar that relies on either needs an engine that understands both.
        </p>
        <p>
          {capitalized(spelled(featureCount.total))} features, each checked with real text. Ferroni
          is the only Rust engine here that passes all {featureCount.ferroni}. The highlighted text
          is the match it returned.
        </p>
      </MonoSpread>
      <MonoWide>
        <FeatureSpecimens />
        <MonoCredit>
          Every Yes and No is an executable check in <code>tests/regex_feature_matrix.rs</code>.
          Ruby’s Onigmo is part of the{" "}
          <a href="/perf/regex-workloads#syntax-coverage">full syntax comparison</a>.
        </MonoCredit>
      </MonoWide>
    </MonoChapter>
  );
}

/** The same scanner in Rust, and the sibling engine that runs on it. */
function ScannerCards() {
  return (
    <MonoWide>
      <MonoCards layout="lead">
        <MonoCard
          className="fr-scanner-code"
          title="The same scanner in Rust"
          api="Scanner::new, find_next_match"
        >
          <pre>
            <Highlighted name="scanner" />
          </pre>
        </MonoCard>
        <MonoCard title="Underneath Ferriki" api="Shiki-compatible highlighting">
          <MonoVerdict style={{ marginTop: 0 }}>
            Ferriki, a sibling engine, runs TextMate grammars on this scanner and returns
            highlighted HTML. You can build your own tokenizer the same way; no other Ferramenta
            engine is required.
          </MonoVerdict>
          <MonoVerdict>
            <a href="https://ferriki.dev">ferriki.dev</a>
          </MonoVerdict>
        </MonoCard>
      </MonoCards>
    </MonoWide>
  );
}

export function Scanner() {
  return (
    <MonoChapter
      id="fr-scanner"
      photo={{
        ...scanner,
        position: "right",
        alt: "The lens isolates const, the first keyword on the line.",
      }}
      label="Editor integration"
      bridge="A log filter repeats one pattern. An editor weighs several at the cursor."
      title="Which pattern wins?"
      lead={
        <p>
          A code editor needs to decide what to color next. Give Ferroni the patterns that apply at
          the cursor. The scanner finds the earliest match and tells you which pattern found it.
        </p>
      }
    >
      <MonoSpread layout="balanced">
        <p>
          On the first line, <code>const</code> wins. Search again from the end of that word to find
          the string, then the comment. Your tokenizer chooses which patterns enter each search.
        </p>
        <p>
          Switch to the line with ß. One letter takes two UTF-8 bytes but only one UTF-16 unit.
          Ferroni reports both positions, so a JavaScript editor can highlight the right character.
        </p>
      </MonoSpread>
      <ScannerWalkthrough />
      <ScannerCards />
    </MonoChapter>
  );
}
