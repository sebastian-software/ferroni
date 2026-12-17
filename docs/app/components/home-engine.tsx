// cspell:words Onigmo
import {
  MonoAside,
  MonoAsides,
  MonoChapter,
  MonoCredit,
  MonoProofs,
  MonoSpread,
  MonoTerms,
} from "ferramenta-family/monografie";
import { limit } from "ferramenta-family/photography/ferroni";

import { version } from "../data/site.json";
import { GuardrailCards } from "./guardrail-cards";
import { PortMap } from "./port-map";

/** Upstream test files and the cases Ferroni passes, from the compatibility guide's parity table. */
const PROOFS = [
  { label: "test_utf8.c", value: "1,554 / 1,554" },
  { label: "test_back.c", value: "1,225 / 1,225" },
  { label: "test_syntax.c", value: "144 / 144" },
  { label: "test_options.c and test_regset.c", value: "51 / 51" },
  { label: "vscode-oniguruma scanner tests", value: "15 / 15" },
];

/* The home page's engine chapters: prepared archives, the port, guardrails, scope. */

function Stages() {
  return (
    <MonoTerms
      prose
      columns={3}
      items={[
        {
          term: "At build time",
          description:
            "Prepare the static scanner sets and export compiled programs with their group instructions.",
        },
        {
          term: "In your release",
          description:
            "Commit, embed or serve the paired archives. Native and WebAssembly builds read the same files.",
        },
        {
          term: "On each start",
          description:
            "Decode the programs and groups you request. Search caches stay local to the process.",
        },
      ]}
    />
  );
}
export function Prepared() {
  return (
    <MonoChapter
      id="fr-precompiled"
      label="Startup"
      bridge="Before the scanner can search, its patterns have to be compiled."
      align="end"
      title="Ship the work you’ve already done."
      lead={
        <>
          <p>
            A highlighter opens the same grammars every time it starts. Before it colors the first
            line, the scanner compiles their patterns and prepares each group of them for searching.
            The result is the same on every launch, and so is the work.
          </p>
          <p>
            With the optional{" "}
            <a href="/guide/precompiled-eager">
              <code>precompiled-eager</code>
            </a>{" "}
            feature, you do that preparation once in your build and ship it as a pair of files. On
            start, Ferroni decodes only the groups you request. This reduces the work at startup; it
            does not make searches faster, and a group missing from the archive is prepared as
            usual.
          </p>
        </>
      }
    >
      <Stages />
      <MonoCredit>
        Patterns that depend on captured text still resolve locally. Load archives from a producer
        you trust: checksums detect damage, but they do not prove who made the file.
      </MonoCredit>
    </MonoChapter>
  );
}

export function Port() {
  return (
    <MonoChapter
      id="fr-why"
      label="Compatibility"
      bridge="A faster start counts only if the matches stay the same."
      title="Same pattern. Same positions."
      lead={
        <>
          <p>
            A match one byte off can change the color of the rest of a file. That is what makes
            replacing the engine under a highlighter risky: every pattern has to keep matching at
            exactly the same offsets.
          </p>
          <p>
            Ferroni ports Oniguruma file by file and function by function. It checks the exact
            offsets from Oniguruma’s own UTF-8 tests, then runs the scanner cases from
            vscode-oniguruma. Below are the module map and the test counts.
          </p>
        </>
      }
    >
      <MonoSpread layout="balanced">
        <div>
          <p>
            Each C source file maps to one Rust module, with the same function names and control
            flow. When a case fails, you can compare the parser, compiler or matching machine with
            the original implementation, side by side.
          </p>
          <PortMap />
          <MonoCredit className="fr-port-credit">
            Eight of thirteen modules shown.{" "}
            <a href="/guide/compatibility#how-the-port-maps-to-c">The complete mapping</a>
          </MonoCredit>
        </div>
        <div>
          <p>
            All 2,974 upstream UTF-8 cases pass. The{" "}
            <a href="/guide/compatibility">compatibility guide</a> documents deliberate differences,
            including Unicode 18.0 tables and a bounded backtracking stack.
          </p>
          <MonoProofs items={PROOFS} />
        </div>
      </MonoSpread>
    </MonoChapter>
  );
}

export function Guardrails() {
  return (
    <MonoChapter
      id="fr-safety"
      photo={{
        ...limit,
        position: "left",
        alt: "A hand sets the mechanical stop that limits the pointer’s travel.",
      }}
      label="Untrusted input"
      bridge="Following Oniguruma closely means following its backtracking too."
      title="Give a search a budget."
      lead={
        <>
          <p>
            Search queries, uploaded files and third-party grammars are text nobody on your team
            wrote. When one attempt fails, a backtracking engine tries another route, and on the
            wrong input a short pattern can leave it with an enormous number of routes to explore.
          </p>
          <p>
            At compile time, Ferroni can warn about the pattern shapes most likely to run away, or
            refuse them outright. At search time, a retry limit or a timeout stops the work, and the
            fallible <code>*_with</code> methods report it as an error rather than as no match.
            These are guardrails, not a linear-time guarantee.
          </p>
        </>
      }
    >
      <GuardrailCards />
      <MonoCredit>
        Real output of ferroni {version}. In browser WebAssembly there is no clock: use a retry
        limit there. <a href="/guide/untrusted-input">Untrusted input</a>
      </MonoCredit>
    </MonoChapter>
  );
}

export function Scope() {
  return (
    <MonoChapter
      id="fr-fit"
      label="Choosing an engine"
      bridge="Every engine on this page makes a different trade-off."
      title="Where Ferroni fits."
      lead={
        <>
          <p>
            Ferroni is for code that already speaks Oniguruma: TextMate grammars, editor tokenizers,
            and Rust applications whose patterns rely on lookbehind, backreferences or one of
            Oniguruma’s syntax modes.
          </p>
          <p>
            For a guaranteed linear running time, for example with patterns your users write, Rust’s{" "}
            <code>regex</code> crate is the better fit. Ferroni reads only ASCII and UTF-8 and
            leaves out the POSIX and GNU interfaces, so if you rely on either, check the{" "}
            <a href="/guide/compatibility">port’s limits</a> first.
          </p>
        </>
      }
    >
      <MonoAsides>
        <MonoAside
          label="Editors and tokenizers"
          links={<a href="/guide/scanner">Scanner guide&nbsp;→</a>}
        >
          <p>
            Multi-pattern scanning with byte offsets for Rust and UTF-16 positions for JavaScript
            editors. Your runtime loads the grammar and assigns scopes.
          </p>
        </MonoAside>
        <MonoAside
          label="Rust applications"
          links={
            <>
              <a href="/guide/getting-started">First match&nbsp;→</a>{" "}
              <a href="/guide/coming-from-regex">Coming from regex or onig&nbsp;→</a>
            </>
          }
        >
          <p>
            Keep your Oniguruma patterns without a C toolchain or bindgen; Cargo builds it alone.
            Moving from <code>regex</code>? A few defaults differ, such as line anchors and unnamed
            groups, and the migration guide shows each one.
          </p>
        </MonoAside>
        <MonoAside label="Native and WebAssembly">
          <p>
            Cargo builds both from the same crate, and both read the same prepared scanner archives.
            There is no npm package and no browser binding.
          </p>
        </MonoAside>
        <MonoAside label="ASCII and UTF-8">
          <p>
            Ferroni ports two of Oniguruma’s 29 encodings. Shift_JIS, EUC-JP and the other legacy
            encodings stay with C. Ruby runs Onigmo, a fork with its own encodings.
          </p>
        </MonoAside>
      </MonoAsides>
    </MonoChapter>
  );
}
