import { MonoCard, MonoCards, MonoWide } from "ferramenta-family/monografie";

import specimens from "../data/home-specimens.json";
import { Highlighted } from "./highlighted";
import "./guardrail-cards.css";

const { guardrails } = specimens;

/** The real backtracking warning, strict refusal and time limit of the published crate. */
export function GuardrailCards() {
  return (
    <MonoWide>
      <MonoCards className="fr-guard">
        <MonoCard
          title="A risky pattern, flagged"
          api={`Regex::new(r"${guardrails.pattern}").backtracking_warnings()`}
        >
          <pre data-output="">{guardrails.warnings.join("\n")}</pre>
        </MonoCard>
        <MonoCard title="Refused when users supply it" api="reject_backtracking_risks(true)">
          <pre>
            <Highlighted name="strict" />
          </pre>
          <pre data-output="" className="fr-guard-error">
            Err: {guardrails.strictError}
          </pre>
        </MonoCard>
        <MonoCard
          title="A hostile text, stopped"
          api={`SearchOptions::new().timeout(${String(guardrails.timeoutMs)} ms)`}
        >
          <pre>
            <Highlighted name="timeout" />
          </pre>
          <pre data-output="" className="fr-guard-error">
            Err({guardrails.timeoutError}) after {guardrails.timeoutMs} ms
          </pre>
        </MonoCard>
      </MonoCards>
    </MonoWide>
  );
}
