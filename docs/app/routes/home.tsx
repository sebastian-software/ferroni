import type { ArdoMetaFunction } from "ardo/runtime";

import {
  MonoActions,
  MonoChapter,
  MonoHeroInstall,
  MonoInterlude,
  MonoProductPage,
  MonoStagePair,
} from "ferramenta-family/monografie";
import { banner, opening, velocity } from "ferramenta-family/photography/ferroni";
import { WORKSHOP } from "ferramenta-family/registry";

import { speedupOverC, summary } from "../components/benchmark-summary";
import { Highlighted } from "../components/highlighted";
import { Compatibility, Guardrails, Prepared, Scope } from "../components/home-engine";
import { Finale } from "../components/home-finale";
import { Capabilities, Scanner, Syntax } from "../components/home-reading";
import { featureCount, specimens, spelled } from "../components/home-specimen-data";
import { SpeedComparison } from "../components/speed-comparison";
import { upstreamCases } from "../components/upstream-tests";
import { rustVersion } from "../data/site.json";
import "../components/home.css";

// oxlint-disable-next-line react/only-export-components -- Ardo reads route metadata.
export const meta: ArdoMetaFunction = () => [
  { title: "Ferroni — Oniguruma regex in pure Rust" },
  {
    name: "description",
    content:
      "The pure-Rust successor to Oniguruma: lookbehind, backreferences, recursion and a TextMate scanner, checked against Oniguruma’s own tests. No C compiler.",
  },
];
// oxlint-disable-next-line react/only-export-components -- Ardo reads the route layout.
export const handle = { layout: "bare" };

const runDay = summary.run.created_at.slice(0, 10);
/** How the speed figures were measured, from the published run. */
function Conditions() {
  return (
    <>
      <p>
        Run of {runDay} on Blacksmith VMs: macOS arm64 with 6 vCPU, Linux x86-64 with 4 vCPU.{" "}
        {summary.case_count} tasks from {summary.family_count} project families.
      </p>
      <p>
        We took the tasks from Django, Rails, WordPress and eight other projects. Every task must
        reproduce the output of its source project before it is timed.
      </p>
      <p>
        Project families weigh equally. Each figure is a geometric mean of median task ratios over{" "}
        {spelled(summary.platforms[0].repetitions)} runs.
      </p>
      <p>Isolated regex work, not whole applications. Results vary by task.</p>
    </>
  );
}

function Speed() {
  return (
    <MonoChapter
      id="fr-speed"
      label="Performance"
      tone="steel"
      title={`${speedupOverC()} faster than C Oniguruma on reused patterns.`}
      lead={
        <>
          <p>
            A log filter compiles its pattern once and searches with it on every line, so the
            repeated search decides how long you wait. There, Ferroni beats C Oniguruma, fancy-regex
            and Rust’s regex crate without generating machine code at runtime.
          </p>
          <p>
            PCRE2 with JIT is faster still, and C Oniguruma compiles patterns faster. Switch to
            compilation or first use if you rarely reuse a pattern.
          </p>
        </>
      }
    >
      <SpeedComparison
        conditions={<Conditions />}
        report={<a href="/perf/regex-workloads">Tasks, sources and raw data →</a>}
      />
    </MonoChapter>
  );
}

/** The match of the first call, the lookbehind specimen of the workbench. */
const firstMatch = specimens.workbench.find(({ id }) => id === "version")?.match.matched;

/** The commands of the hero and of the installation chapter. */
const COMMANDS = [
  { label: "Standard", value: "standard", command: "cargo add ferroni" },
  {
    label: "Prepared scanners",
    value: "prepared",
    command: "cargo add ferroni --features precompiled-eager",
  },
];

const hero = {
  product: "ferroni",
  photo: opening,
  banner,
  instrumentLabel:
    "An optical reader marks matches in orange as a roll of printed text passes under its cast iron arch.",
  title: "Ferroni",
  subtitle: (
    <>
      The <span className="fr-keep">pure-Rust</span> successor to Oniguruma.
    </>
  ),
  pitch: (
    <>
      <p className="fr-pitch">
        Ferroni passes all {upstreamCases} of Oniguruma’s own UTF-8 tests and searches{" "}
        {speedupOverC()} faster than the C engine in our benchmark of reused patterns. The scanner
        that syntax highlighters need is built in.
      </p>
      <MonoHeroInstall
        commands={COMMANDS.map(({ label, value, command }) => ({ id: value, label, command }))}
      />
    </>
  ),
  figures: [
    {
      value: speedupOverC(),
      label: "faster than C Oniguruma with a reused compiled pattern, on macOS and Linux",
      href: "#fr-speed",
    },
    {
      value: upstreamCases,
      label: "of Oniguruma’s own UTF-8 test cases pass, at the same offsets",
      href: "#fr-why",
    },
    {
      value: `${featureCount.ferroni} / ${featureCount.total}`,
      label: "syntax features checked; the only Rust engine here to pass all",
      href: "#fr-syntax",
    },
    {
      value: `Rust ${rustVersion}`,
      label: "or newer, and nothing else: no C compiler, no bindgen",
      href: "#install",
    },
  ],
} as const;

const install = {
  label: "Installation",
  title: (
    <span id="fr-start">
      <span id="work">Run your first match.</span>
    </span>
  ),
  lead: (
    <p>
      Ferroni needs Rust {rustVersion} or newer and nothing else: no C compiler and no bindgen. The
      default crate covers matching, replacement and the scanner. Choose prepared scanners only if
      you want to ship compiled grammars with your application.
    </p>
  ),
  commands: COMMANDS,
  after: (
    <div className="fr-first">
      <MonoStagePair
        leftTitle="Your first match"
        leftMeta="main.rs"
        leftBody={
          <pre className="fr-code">
            <Highlighted name="first" />
          </pre>
        }
        rightTitle="What it prints"
        rightMeta="stdout"
        rightBody={
          <pre className="fr-code" data-output="">
            {firstMatch}
          </pre>
        }
        caption="The lookbehind requires the label, whatever the space after it, and leaves it out of the match."
      />
    </div>
  ),
};

export default function HomePage() {
  return (
    <MonoProductPage
      hero={hero}
      guide="/guide/getting-started"
      install={install}
      finale={<Finale />}
      links={
        <MonoActions>
          <a href="/guide/getting-started">First match →</a>
          <a href="/guide/scanner">Scanner guide →</a>
          <a href="https://docs.rs/ferroni">API reference</a>
          <a href="https://crates.io/crates/ferroni">crates.io</a>
          <a href="https://github.com/sebastian-software/ferroni">GitHub</a>
          <a href={WORKSHOP.consulting}>Integration and support</a>
        </MonoActions>
      }
    >
      <Scanner />
      <Capabilities />
      <MonoInterlude
        {...velocity}
        alt="A stream of printed lines rushing past the fixed pointer."
      />
      <Speed />
      <Compatibility />
      <Syntax />
      <Guardrails />
      <Prepared />
      <Scope />
    </MonoProductPage>
  );
}
