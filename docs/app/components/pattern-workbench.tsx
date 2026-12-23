import { useState } from "ardo/react";
import { MonoStagePair, MonoSubBar, MonoWorkbench } from "ferramenta-family/monografie";

import { CaptureSpecimen } from "./capture-specimen";
import { Highlighted } from "./highlighted";
import { FEATURE_ENGINES, specimens } from "./home-specimen-data";
import "./pattern-workbench.css";

type Specimen = (typeof specimens.workbench)[number];

/** The engines that passed the executable check for the feature a pattern relies on. */
function supportLine(featureId: string) {
  const feature = specimens.features.find((entry) => entry.id === featureId);
  if (feature === undefined) throw new Error(`No checked feature called ${featureId}.`);
  const engines = (passed: boolean) =>
    FEATURE_ENGINES.filter((engine) => feature.support[engine.id] === passed)
      .map((engine) => engine.label)
      .join(", ");
  const label = feature.label.split(" · ")[0].toLowerCase();
  const missing = engines(false);
  return `Checked for ${label.replace("unicode", "Unicode")}. Yes: ${engines(true)}.${missing === "" ? "" : ` No: ${missing}.`}`;
}

function Found({ specimen }: { specimen: Specimen }) {
  const { match, captures } = specimen;
  return (
    <>
      <pre className="fr-code" data-output="">
        {match.before}
        <mark>{match.matched}</mark>
        {match.after}
      </pre>
      <ul className="fr-out fr-found">
        <li>
          <span>whole match</span>
          <span>
            bytes {match.start}–{match.end}
          </span>
        </li>
        {captures.map((capture) => (
          <li key={capture.name}>
            <span>
              {capture.name} <b>{capture.value}</b>
            </span>
            <span>
              bytes {capture.start}–{capture.end}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

function Stage({ specimen, hidden }: { specimen: Specimen; hidden: boolean }) {
  const { match } = specimen;
  return (
    <MonoStagePair
      hidden={hidden}
      leftTitle="Pattern and text"
      leftMeta="Regex::new()"
      leftBody={
        <>
          <pre className="fr-code">
            <Highlighted specimen={specimen.pattern} />
          </pre>
          <pre className="fr-code fr-text" data-output="">
            {match.before}
            {match.matched}
            {match.after}
          </pre>
        </>
      }
      rightTitle="What Ferroni found"
      rightMeta="captures()"
      rightBody={<Found specimen={specimen} />}
      caption={supportLine(specimen.feature)}
    />
  );
}

function PatternTab({ tab }: { tab: string }) {
  const options = specimens.workbench.filter((specimen) => specimen.tab === tab);
  const [selected, setSelected] = useState(options[0].id);
  return (
    <div className="fr-bench">
      <MonoSubBar label="Pattern" options={options} value={selected} onChange={setSelected} />
      {options.map((specimen) => (
        <Stage key={specimen.id} specimen={specimen} hidden={specimen.id !== selected} />
      ))}
    </div>
  );
}

const TABS = [
  { id: "backreferences", label: "Backreferences", meta: String.raw`\k<name>` },
  { id: "lookbehind", label: "Lookbehind", meta: "(?<=…)" },
  { id: "recursion", label: "Recursion", meta: String.raw`\g<name>` },
  { id: "unicode", label: "Unicode", meta: String.raw`(?i) \p{…}` },
];

/** Grammar-style patterns with Ferroni's real matches, one calm stage per capability. */
export function PatternWorkbench() {
  return (
    <MonoWorkbench
      label="Pattern features"
      tabs={[
        ...TABS.map((tab) => ({
          ...tab,
          id: `fr-${tab.id}`,
          content: <PatternTab tab={tab.id} />,
        })),
        {
          id: "fr-run",
          label: "Named captures",
          meta: "(?<name>…)",
          content: <CaptureSpecimen />,
        },
      ]}
    />
  );
}
