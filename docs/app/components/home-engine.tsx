// cspell:words Onigmo mbregex
import {
  MonoAside,
  MonoAsides,
  MonoChapter,
  MonoCredit,
  type MonoLayerItem,
  MonoLayerStack,
  MonoProofs,
  MonoQuestions,
  MonoTerms,
} from "ferramenta-family/monografie";
import { limit } from "ferramenta-family/photography/ferroni";
import { displayName, family } from "ferramenta-family/registry";

import { EvidenceDialog } from "./evidence-dialog";
import { GuardrailStage } from "./guardrail-stage";
import { PortMap } from "./port-map";
import {
  counted,
  SCANNER_CASES,
  UNSAFE_SITES,
  UPSTREAM_UTF8,
  upstreamCases,
} from "./upstream-tests";

/* The home page's engine chapters: compatibility, safety, startup and scope. */

const all = (cases: number | string) => `${String(cases)} / ${String(cases)}`;
const PROOFS = [
  ...UPSTREAM_UTF8.map(({ label, cases }) => ({ label, value: all(counted(cases)) })),
  { label: "vscode-oniguruma scanner tests", value: all(SCANNER_CASES) },
];
/** The Ferramenta engines that depend on Ferroni, from the family registry. */
const dependents = family.filter((tool) => tool.uses?.includes("ferroni"));
const names = dependents
  .map((tool) => displayName(tool))
  .join(", ")
  .replace(/, ([^,]+)$/u, " and $1");

const LAYERS: MonoLayerItem[] = [
  {
    code: "L1",
    role: "Ported engine",
    title: "Oniguruma’s parser, compiler and matcher",
    metric: all(upstreamCases),
    status: "UTF-8 cases pass",
    chips: ["regparse.rs", "regcomp.rs", "regexec.rs", "regset.rs"],
    tone: "core",
  },
  {
    code: "L2",
    role: "Syntax and Unicode",
    title: "Every syntax mode, on Unicode 18.0 tables",
    metric: all(12),
    status: "syntax modes",
    chips: ["Oniguruma", "Ruby", "Perl", "Python", "Java", "POSIX"],
    tone: "standard",
  },
  {
    code: "L3",
    role: "Added in Rust",
    title: "A scanner that follows vscode-oniguruma",
    metric: all(SCANNER_CASES),
    status: "scanner tests pass",
    chips: ["UTF-16 positions", "Pattern cache", "Prepared archives", "Search limits"],
    tone: "optional",
  },
  {
    code: "L4",
    role: "Built on Ferroni",
    title: names,
    metric: String(dependents.length),
    status: "sibling engines",
    chips: dependents.map((tool) => tool.editorial?.navigation ?? tool.job),
    tone: "ecosystem",
  },
];

/** The upstream test files and the C-to-Rust module list, in one dialog. */
function PortEvidence() {
  return (
    <EvidenceDialog
      action="Test files and module map"
      title="How the port is checked"
      subtitle="Upstream test cases by file, then the C sources beside the Rust modules that port them."
    >
      <MonoProofs items={PROOFS} />
      <PortMap />
      <MonoCredit>
        Eight of thirteen modules shown.{" "}
        <a href="/guide/compatibility#how-the-port-maps-to-c">The complete mapping</a>
      </MonoCredit>
    </EvidenceDialog>
  );
}

export function Compatibility() {
  return (
    <MonoChapter
      id="fr-why"
      label="Compatibility"
      title={`Same pattern, same offsets: ${upstreamCases} tests agree.`}
      lead={
        <>
          <p>
            A match one byte off can change the color of the rest of a file. So Ferroni ports
            Oniguruma file by file and function by function, and checks the exact offsets from
            Oniguruma’s own UTF-8 tests.
          </p>
          <p>
            The Rust additions sit on top of that port. They do not change what a pattern matches.
          </p>
        </>
      }
    >
      <MonoLayerStack
        label="How Ferroni is built"
        layers={LAYERS}
        footerText="Unicode 18.0 and a bounded backtracking stack are deliberate differences from C. The compatibility guide lists every one."
        footerActions={
          <>
            <PortEvidence />
            <a href="/guide/compatibility">Compatibility guide →</a>
          </>
        }
      />
    </MonoChapter>
  );
}

export function Guardrails() {
  return (
    <MonoChapter
      id="fr-safety"
      photo={{
        ...limit,
        position: "right",
        alt: "A hand sets the mechanical stop that limits the pointer’s travel.",
      }}
      label="Untrusted input"
      title="Give every search a budget."
      lead={
        <>
          <p>
            Search queries, uploaded files and third-party grammars are text nobody on your team
            wrote. Ferroni backtracks like Oniguruma, and on the wrong input a short pattern can
            face an enormous number of routes.
          </p>
          <p>
            Set a time or retry limit and the search stops with an error, not a false “no match”. Or
            catch risky patterns when they compile. These are guardrails, not a linear-time
            guarantee.
          </p>
        </>
      }
    >
      <GuardrailStage />
      <MonoAsides>
        <MonoAside
          label="Safe Rust where it counts"
          links={<a href="/adr/002-unsafe-code-policy">Unsafe code policy&nbsp;→</a>}
        >
          <p>
            Buffer and string processing use safe Rust. The {UNSAFE_SITES} unsafe sites are confined
            to links between parse-tree nodes.
          </p>
        </MonoAside>
        <MonoAside
          label="Fuzzed on every pull request"
          links={
            <a href="/guide/compatibility#how-compatibility-is-checked">How we check&nbsp;→</a>
          }
        >
          <p>
            Six fuzz targets cover compilation, matching, the scanner, its pre-filter and both
            archive loaders. Each also runs for 15 minutes every week.
          </p>
        </MonoAside>
        <MonoAside
          label="In the browser, count retries"
          links={<a href="/guide/untrusted-input#limit-each-search">Set a limit&nbsp;→</a>}
        >
          <p>
            Browser WebAssembly has no clock. A retry limit works there and stops at the same point
            on every machine.
          </p>
        </MonoAside>
      </MonoAsides>
    </MonoChapter>
  );
}

export function Prepared() {
  return (
    <MonoChapter
      id="fr-precompiled"
      label="Startup"
      tone="steel"
      title="Compile a grammar once. Reuse it on every start."
      lead={
        <>
          <p>
            In one recorded session, the C++ grammar opened 96 scanners with 4,026 patterns. Only
            250 of them were distinct. A shared pattern cache compiles each one once, which cut
            construction from 231.3 to 24.4 ms on an Apple M1 Ultra.{" "}
            <a href="/adr/006-scanner-api#pattern-cache">See the measurement</a>
          </p>
          <p>
            The optional{" "}
            <a href="/guide/precompiled-eager">
              <code>precompiled-eager</code>
            </a>{" "}
            feature moves that work into your build. It shortens the start, not the searches, and a
            group missing from the archive is prepared as usual.
          </p>
        </>
      }
    >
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
      <MonoCredit>
        Load archives from a producer you trust: checksums detect damage, but they do not prove who
        made the file.
      </MonoCredit>
    </MonoChapter>
  );
}

export function Scope() {
  return (
    <MonoChapter
      id="fr-fit"
      label="Choosing an engine"
      title="Before you switch engines."
      lead={
        <p>
          Ferroni is for code that already speaks Oniguruma, or needs what Oniguruma can express.
          These are its limits.
        </p>
      }
    >
      <MonoQuestions
        items={[
          {
            question: "When is Rust’s regex crate the better choice?",
            answer: (
              <p>
                When your users write the patterns. The <code>regex</code> crate leaves out
                lookbehind and backreferences on purpose, and in return it guarantees a search time
                that grows linearly with the input. Ferroni does not.
              </p>
            ),
          },
          {
            question: "What changes if I move from regex or onig?",
            answer: (
              <p>
                A few defaults differ, such as line anchors and unnamed groups. The{" "}
                <a href="/guide/coming-from-regex">migration guide</a> shows each one with the
                matching API.
              </p>
            ),
          },
          {
            question: "Which text encodings does it read?",
            answer: (
              <p>
                ASCII and UTF-8, two of Oniguruma’s 29 encodings. Shift_JIS, EUC-JP and the other
                legacy encodings stay with C, and so do the POSIX and GNU interfaces.
              </p>
            ),
          },
          {
            question: "Do patterns from PHP, jq or Ruby carry over?",
            answer: (
              <p>
                Patterns for PHP’s mbregex and jq carry over as long as the text is UTF-8. Ruby runs
                Onigmo, a fork with its own history, and is not a compatibility target.{" "}
                <a href="/guide/compatibility#what-ferroni-covers">What Ferroni covers</a>
              </p>
            ),
          },
          {
            question: "Does it run in the browser?",
            answer: (
              <p>
                Cargo builds the same crate for native targets and WebAssembly. There is no npm
                package and no browser binding, so you bring your own.
              </p>
            ),
          },
        ]}
      />
    </MonoChapter>
  );
}
