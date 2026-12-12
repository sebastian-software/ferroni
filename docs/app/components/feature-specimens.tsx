import { MonoFeatureMatrix } from "ferramenta-family/monografie";

import { FEATURE_ENGINES, specimens } from "./home-specimen-data";
import "./feature-specimens.css";

export function FeatureSpecimens() {
  return (
    <MonoFeatureMatrix
      caption="Selected regex features, Ferroni’s match for each, and which engines support it"
      exampleLabel="Pattern and match"
      columns={FEATURE_ENGINES.map((engine) => ({
        key: engine.id,
        label: engine.label,
        detail: engine.language,
        own: engine.id === "rust",
      }))}
      rows={specimens.features.map((feature) => ({
        id: feature.id,
        label: feature.label.replace(" · ", ", "),
        support: feature.support,
        example: (
          <>
            <code className="fr-feature-pattern">{feature.pattern}</code>
            <span className="fr-feature-input">
              {feature.match.before}
              <mark>{feature.match.matched}</mark>
              {feature.match.after}
            </span>
          </>
        ),
      }))}
    />
  );
}
