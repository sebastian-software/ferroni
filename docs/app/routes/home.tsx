// cspell:words mbstring Kosako Onigmo
import type { ArdoMetaFunction } from "ardo/runtime";

import {
  MonoActions,
  MonoChapter,
  MonoInterlude,
  MonoProductPage,
  MonoSpread,
} from "ferramenta-family/monografie";
import { banner, opening, velocity } from "ferramenta-family/photography/ferroni";
import { WORKSHOP } from "ferramenta-family/registry";

import { speedupOverC, summary } from "../components/benchmark-summary";
import { Guardrails, Port, Prepared, Scope } from "../components/home-engine";
import { Explainer, Scanner, Syntax } from "../components/home-reading";
import { featureCount, spelled } from "../components/home-specimen-data";
import { SpeedComparison } from "../components/speed-comparison";
import { upstreamCases } from "../components/upstream-tests";
import { rustVersion, version } from "../data/site.json";

// oxlint-disable-next-line react/only-export-components -- Ardo reads route metadata.
export const meta: ArdoMetaFunction = () => [
  { title: "Ferroni — Oniguruma regex in pure Rust" },
  {
    name: "description",
    content:
      "Keep your Oniguruma patterns in native Rust: lookbehind, backreferences, Unicode and a TextMate scanner. No C toolchain required.",
  },
];
// oxlint-disable-next-line react/only-export-components -- Ardo reads the route layout.
export const handle = { layout: "bare" };

const release = version.split(".").slice(0, 2).join(".");
const runDay = summary.run.created_at.slice(0, 10);
/** How the speed figures were measured, from the published run. */
function Conditions() {
  return (
    <>
      <h3>How this was measured</h3>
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
      bridge="Supporting a pattern is one thing. Running it on every line is another."
      align="end"
      tone="steel"
      title="One pattern. A million lines."
      lead={
        <>
          <p>
            A log filter can spend all day looking for the same pattern. Compiling it happens once;
            searching happens on every line. For work like that, the speed of the repeated search
            decides how long you wait.
          </p>
          <p>
            Compile the pattern once and Ferroni reuses it on every line, without generating machine
            code at runtime. On these workloads, Ferroni beats C Oniguruma, fancy-regex and Rust’s
            regex crate on repeated searches. PCRE2 with JIT is faster still. Switch to compilation
            to see where C Oniguruma wins, which matters most if you use a pattern only a few times.
          </p>
        </>
      }
    >
      <SpeedComparison
        after={
          <p>
            Each row compares only the tasks both engines can run.{" "}
            <a href="/perf/regex-workloads">Every task, platform and timing</a>
          </p>
        }
        conditions={<Conditions />}
      />
    </MonoChapter>
  );
}

const hero = {
  product: "ferroni",
  photo: opening,
  banner,
  instrumentLabel:
    "An optical reader marks matches in orange as a roll of printed text passes under its cast iron arch.",
  kicker: `Regular expressions for Rust / v${release}`,
  title: "Ferroni",
  subtitle: "Keep your patterns. Search faster.",
  pitch: (
    <>
      Bring your Oniguruma patterns to Rust, lookbehind and all. Ferroni scans for several patterns
      at once and builds with Cargo alone. In our tests, Ferroni took less time than the original
      Oniguruma engine to search repeatedly with the same compiled patterns.{" "}
      <a href="#fr-speed">See where each engine wins&nbsp;↓</a>
    </>
  ),
  figures: [
    {
      value: speedupOverC(),
      label: "faster than C Oniguruma with a reused compiled pattern, on macOS and Linux",
      href: "#fr-speed",
    },
    {
      value: `${featureCount.ferroni} / ${featureCount.total}`,
      label: "syntax features checked; the only Rust engine here to pass all",
      href: "#fr-syntax",
    },
    {
      value: upstreamCases,
      label: "of Oniguruma’s own UTF-8 test cases pass, at the same offsets",
      href: "#fr-why",
    },
    {
      value: `Rust ${rustVersion}`,
      label: "or newer, and nothing else: no C compiler, no bindgen",
      href: "#install",
    },
  ],
} as const;
const close = {
  line: "Bring the patterns you have. Cargo builds the rest.",
  text: "The guides cover the scanner, prepared archives, limits for untrusted input and the move from regex or onig.",
};
const install = {
  label: "Installation",
  bridge: "That’s the engine. Now add it to your project.",
  title: (
    <span id="fr-start">
      <span id="work">Run your first match.</span>
    </span>
  ),
  lead: (
    <>
      <p>
        Ferroni needs Rust {rustVersion} or newer and nothing else: no C compiler and no bindgen. In
        an existing Cargo project, one command adds it.
      </p>
      <p>
        The default crate covers matching, replacement and the scanner. Choose prepared scanners
        only if you want to ship compiled grammars with your application.
      </p>
    </>
  ),
  commands: [
    { label: "Standard", value: "standard", command: "cargo add ferroni" },
    {
      label: "Prepared scanners",
      value: "prepared",
      command: "cargo add ferroni --features precompiled-eager",
    },
  ],
} as const;
function Origin() {
  return (
    <MonoChapter
      id="project-status"
      label="Origins"
      bridge="Oniguruma syntax is why you would choose Ferroni, and why it was written."
      align="end"
      title="The patterns outlived the project."
      lead={
        <>
          <p>
            K. Kosako’s Oniguruma powers PHP’s mbstring, jq and the patterns in TextMate grammars.
            When the C project closed in April 2025, those patterns were still running in editors
            and applications around the world.
          </p>
          <p>
            Ferroni began as the regex engine for Ferriki, a syntax highlighter in Rust. Its
            Oniguruma compatibility scope is now complete and maintained: bug fixes, Unicode updates
            and security fixes continue.
          </p>
        </>
      }
    >
      <MonoSpread layout="balanced">
        <p>
          Ferroni continues that work independently in Rust. Its scanner follows Microsoft’s
          vscode-oniguruma API and tests. The original author has no affiliation with Ferroni and
          has not endorsed it.
        </p>
        <p>
          Part of <a href="https://ferramenta.dev">Ferramenta</a>, made by Sebastian Software in
          Mainz, Germany. Ferroni {version} requires Rust {rustVersion} or newer and retains the
          BSD-2-Clause license.
        </p>
      </MonoSpread>
    </MonoChapter>
  );
}
export default function HomePage() {
  return (
    <MonoProductPage
      hero={hero}
      guide="/guide/getting-started"
      install={install}
      close={close}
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
      <Explainer />
      <Syntax />
      <MonoInterlude
        {...velocity}
        alt="A stream of printed lines rushing past the fixed pointer."
      />
      <Speed />
      <Scanner />
      <Prepared />
      <Port />
      <Guardrails />
      <Scope />
      <Origin />
    </MonoProductPage>
  );
}
