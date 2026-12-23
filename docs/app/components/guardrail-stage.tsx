import { useState } from "ardo/react";
import { MonoStagePair, MonoSubBar, MonoWide } from "ferramenta-family/monografie";

import { Highlighted } from "./highlighted";
import { specimens } from "./home-specimen-data";
import "./guardrail-stage.css";

const { guardrails } = specimens;

/** The real backtracking warning, strict refusal and time limit of the published crate. */
const GUARDS = [
  {
    id: "timeout",
    label: "Time limit",
    call: "find_with()",
    result: `Err(${guardrails.timeoutError})`,
    caption: `Forty letters without a b leave the pattern an enormous number of routes. The search stops after ${String(guardrails.timeoutMs)} ms and says why.`,
  },
  {
    id: "strict",
    label: "Strict build",
    call: "reject_backtracking_risks()",
    result: `Err: ${guardrails.strictError}`,
    caption: "Refuse the pattern shapes most likely to run away before any text reaches them.",
  },
  {
    id: "warnings",
    label: "Warnings",
    call: "backtracking_warnings()",
    result: guardrails.warnings.join("\n"),
    caption: "Show the warning to whoever writes the pattern, and still let it compile.",
  },
] as const;
type Guard = (typeof GUARDS)[number]["id"];

export function GuardrailStage() {
  const [selected, setSelected] = useState<Guard>("timeout");
  return (
    <MonoWide className="fr-guard">
      <MonoSubBar
        label="Guardrail"
        options={GUARDS}
        value={selected}
        onChange={setSelected}
        link={{ href: "/guide/untrusted-input", label: "Untrusted input guide →" }}
      />
      {GUARDS.map((guard) => (
        <MonoStagePair
          key={guard.id}
          hidden={guard.id !== selected}
          leftTitle="Your code"
          leftMeta={guard.call}
          leftBody={
            <pre className="fr-code">
              <Highlighted name={guard.id} />
            </pre>
          }
          rightTitle="What Ferroni returns"
          rightMeta="Result"
          rightBody={
            <pre className="fr-code fr-guard-result" data-output="">
              {guard.result}
            </pre>
          }
          caption={guard.caption}
        />
      ))}
    </MonoWide>
  );
}
