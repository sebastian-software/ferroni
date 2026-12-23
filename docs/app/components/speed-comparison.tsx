import { type ReactNode, useState } from "ardo/react";
import {
  MonoRaceChart,
  type MonoRaceRow,
  MonoSegmented,
  MonoTableViewport,
} from "ferramenta-family/monografie";

import { comparison, type Lane, type Profile } from "./benchmark-summary";
import { EvidenceDialog } from "./evidence-dialog";
import "./speed-comparison.css";

/** The original first, then the best-known alternatives. */
const ENGINES = [
  { id: "c", label: "Oniguruma", language: "C, the original" },
  { id: "onigmo", label: "Onigmo", language: "C, Ruby’s fork" },
  { id: "pcre2", label: "PCRE2", language: "C, interpreter" },
  { id: "pcre2_jit", label: "PCRE2 with JIT", language: "C, machine code" },
  { id: "fancy_regex", label: "fancy-regex", language: "Rust" },
  { id: "regex", label: "regex", language: "Rust" },
];
const LANES: Array<{ value: Lane; label: string; phrase: string }> = [
  { value: "steady", label: "Reused pattern", phrase: "searching with a compiled pattern" },
  { value: "compile", label: "Compilation", phrase: "compiling the pattern" },
  { value: "first_use", label: "First use", phrase: "compiling and searching once" },
];
const PLATFORMS: Array<{ value: Profile; label: string }> = [
  { value: "macos-arm64", label: "macOS arm64" },
  { value: "linux-x86-64", label: "Linux x86-64" },
];

const laneOf = (lane: Lane) => LANES.find((entry) => entry.value === lane) ?? LANES[0];
const platformOf = (profile: Profile) =>
  PLATFORMS.find((entry) => entry.value === profile) ?? PLATFORMS[0];

function rowsFor(profile: Profile, lane: Lane): MonoRaceRow[] {
  return [
    { id: "ferroni", label: "Ferroni", sub: "Rust", value: 1, own: true },
    ...ENGINES.map((engine) => {
      const pair = comparison(profile, engine.id, lane);
      return {
        id: engine.id,
        label: engine.label,
        sub: `${engine.language} · ${String(pair.case_count)} tasks`,
        value: pair.family_weighted_ratio,
      };
    }),
  ];
}

/** One engine and phase: the ratio on each machine and how the shared tasks split. */
function FigureRow({ engine, lane }: { engine: (typeof ENGINES)[number]; lane: Lane }) {
  return (
    <tr>
      <th scope="row">{engine.label}</th>
      <td>{laneOf(lane).label}</td>
      {PLATFORMS.map((platform) => {
        const pair = comparison(platform.value, engine.id, lane);
        return (
          <td key={platform.value} className="mono-num">
            <b>{pair.family_weighted_ratio.toFixed(2)}×</b>
            <small>
              {pair.ferroni_cases} / {pair.comparator_cases} / {pair.inconclusive_cases}
            </small>
          </td>
        );
      })}
      <td className="mono-num">{comparison("macos-arm64", engine.id, lane).case_count}</td>
    </tr>
  );
}

/** Every figure of the chart, for both machines. */
function Figures() {
  return (
    <MonoTableViewport aria-label="Every published figure">
      <table className="mono-table fr-figures">
        <thead>
          <tr>
            <th scope="col">Engine</th>
            <th scope="col">Phase</th>
            {PLATFORMS.map((platform) => (
              <th key={platform.value} scope="col" className="mono-num">
                {platform.label}
              </th>
            ))}
            <th scope="col" className="mono-num">
              Tasks
            </th>
          </tr>
        </thead>
        <tbody>
          {ENGINES.flatMap((engine) =>
            LANES.map((lane) => (
              <FigureRow key={`${engine.id}-${lane.value}`} engine={engine} lane={lane.value} />
            )),
          )}
        </tbody>
      </table>
    </MonoTableViewport>
  );
}

function Controls({
  lane,
  profile,
  onLane,
  onProfile,
}: {
  lane: Lane;
  profile: Profile;
  onLane: (lane: Lane) => void;
  onProfile: (profile: Profile) => void;
}) {
  return (
    <>
      <MonoSegmented
        label="Phase"
        value={lane}
        options={LANES}
        onChange={(value) => {
          onLane(LANES.find((entry) => entry.value === value)?.value ?? "steady");
        }}
      />
      <MonoSegmented
        label="Machine"
        value={profile}
        options={PLATFORMS}
        onChange={(value) => {
          onProfile(PLATFORMS.find((entry) => entry.value === value)?.value ?? "macos-arm64");
        }}
      />
    </>
  );
}

export type SpeedComparisonProps = {
  /** The measuring conditions, shown in their own dialog. */
  conditions: ReactNode;
  /** The way to the full report. */
  report: ReactNode;
};

/** The full table and the measuring conditions; both stay mounted in the static page. */
function Evidence({ conditions }: Pick<SpeedComparisonProps, "conditions">) {
  return (
    <>
      <EvidenceDialog
        action="Every figure"
        title="Every published figure"
        subtitle="Time relative to Ferroni; above 1× favors Ferroni. Below each ratio: tasks where Ferroni led / the other engine led / too close to call."
      >
        <Figures />
      </EvidenceDialog>
      <EvidenceDialog action="How it was measured" title="How this was measured">
        {conditions}
      </EvidenceDialog>
    </>
  );
}

/**
 * Time for the same work, relative to Ferroni, from the verified benchmark
 * summary: one bar per engine for the chosen phase and machine.
 */
export function SpeedComparison({ conditions, report }: SpeedComparisonProps) {
  const [lane, setLane] = useState<Lane>("steady");
  const [profile, setProfile] = useState<Profile>("macos-arm64");
  return (
    <div className="fr-race">
      <MonoRaceChart
        title="Time for the same work"
        description="Ferroni is 1×. Every bar starts at zero, and a shorter bar took less time. Each engine is compared only on the tasks it shares with Ferroni."
        ariaLabel={`Time relative to Ferroni for ${laneOf(lane).phrase} on ${platformOf(profile).label}`}
        rows={rowsFor(profile, lane)}
        controls={
          <Controls lane={lane} profile={profile} onLane={setLane} onProfile={setProfile} />
        }
        actions={<Evidence conditions={conditions} />}
        reportLink={report}
      />
    </div>
  );
}
