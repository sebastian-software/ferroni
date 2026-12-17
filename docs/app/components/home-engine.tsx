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
        <p>
          A highlighter opens the same grammars on every launch. The optional{" "}
          <a href="/guide/precompiled-eager">
            <code>precompiled-eager</code>
          </a>{" "}
          feature moves the work of preparing static patterns into your build.
        </p>
      }
    >
      <Stages />
      <MonoCredit>
        Patterns that depend on captured text still resolve locally. If an entry is missing, the
        scanner prepares it on demand.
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
        <p>
          A match one byte off can change the color of the rest of a file. Ferroni checks the exact
          offsets from Oniguruma’s UTF-8 tests, then runs the scanner cases from vscode-oniguruma.
        </p>
      }
    >
      <MonoSpread layout="balanced">
        <div>
          <p>
            The Rust port follows the C modules function by function. When a case fails, you can
            compare the parser, compiler or matching machine with the original implementation.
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
        <p>
          When one match fails, a backtracking engine tries another route. A short pattern can leave
          it with an enormous number of routes to explore. Ferroni can warn you at compile time,
          reject risky patterns or stop a search at a limit you set.
        </p>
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
        <p>
          Choose Ferroni for Oniguruma syntax and editor scanning. For a guaranteed linear running
          time, consider Rust’s <code>regex</code> crate. For legacy encodings or the POSIX and GNU
          interfaces, check the <a href="/guide/compatibility">port’s limits</a> first.
        </p>
      }
    >
      <MonoAsides>
        <MonoAside
          label="Editors and tokenizers"
          links={<a href="/guide/scanner">Scanner guide&nbsp;→</a>}
        >
          <p>
            Multi-pattern scanning with byte or UTF-16 positions. Your runtime reads the grammar.
          </p>
        </MonoAside>
        <MonoAside
          label="Rust applications"
          links={<a href="/guide/getting-started">First match&nbsp;→</a>}
        >
          <p>
            Keep your Oniguruma patterns without a C toolchain or bindgen. Cargo builds it alone.
          </p>
        </MonoAside>
        <MonoAside label="Native and WebAssembly">
          <p>Cargo builds both. There is no npm package.</p>
        </MonoAside>
        <MonoAside label="ASCII and UTF-8">
          <p>Shift_JIS, EUC-JP and the other legacy encodings stay with C. Ruby runs Onigmo.</p>
        </MonoAside>
      </MonoAsides>
    </MonoChapter>
  );
}
