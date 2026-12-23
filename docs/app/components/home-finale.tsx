// cspell:words mbstring Kosako
import {
  MonoApplications,
  MonoEcosystemFinale,
  MonoPhotograph,
  MonoSpread,
  MonoTerms,
} from "ferramenta-family/monografie";
import { opening } from "ferramenta-family/photography/ferroni";
import { displayName, family, toolHref } from "ferramenta-family/registry";

import { rustVersion, version } from "../data/site.json";
import "./home-finale.css";

const LICENSE = "https://github.com/sebastian-software/ferroni/blob/main/LICENSE";

/** What each engine uses Ferroni for, from its own source. */
const ROLES: Partial<Record<string, string>> = {
  ferriki: "Runs TextMate grammars on Ferroni’s scanner and returns highlighted HTML.",
  ferrigura:
    "Reads YAML settings and label Markdown with Ferroni patterns, then draws Mermaid diagrams as SVG.",
  ferrolink: "Finds the links and anchors of a built site with Ferroni patterns.",
};
const dependents = family
  .filter((tool) => tool.uses?.includes("ferroni"))
  .map((tool) => {
    const { [tool.name]: role } = ROLES;
    if (role === undefined) throw new Error(`Describe how ${tool.name} uses Ferroni.`);
    return { tool, role };
  });

function Provenance() {
  return (
    <>
      <MonoSpread layout="balanced">
        <div>
          <h3 id="project-status">Complete and maintained</h3>
          <p>
            Ferroni’s Oniguruma compatibility scope is complete. Bug fixes, Unicode updates and
            security fixes continue. Ferroni {version} requires Rust {rustVersion} or newer and
            retains Oniguruma’s <a href={LICENSE}>BSD-2-Clause license</a>.
          </p>
          <p>
            It builds on <a href="https://github.com/kkos/oniguruma">K. Kosako’s Oniguruma</a> and
            on the API and tests of Microsoft’s{" "}
            <a href="https://github.com/microsoft/vscode-oniguruma">vscode-oniguruma</a>. Ferroni is
            an independent continuation. Oniguruma’s original author has no affiliation with it and
            has not endorsed it.
          </p>
        </div>
        <MonoPhotograph
          {...opening}
          placement="side"
          alt="The optical reader on its workbench, with four matches marked in orange on the paper roll."
        />
      </MonoSpread>
      <div className="fr-built">
        <h3>Engines built on Ferroni</h3>
        <MonoTerms
          prose
          columns={3}
          items={dependents.map(({ tool, role }) => ({
            term: <a href={toolHref(tool)}>{displayName(tool)}</a>,
            description: role,
          }))}
        />
      </div>
      <div className="fr-built">
        <h3>In this documentation, too</h3>
        <p>
          Ardo builds this site. Its code examples go through Ferriki and its links through
          Ferrolink, so both run on Ferroni.
        </p>
        <MonoApplications engine="ferriki" />
      </div>
    </>
  );
}

/** The light closing band: where Ferroni comes from, who builds on it and who makes it. */
export function Finale() {
  return (
    <MonoEcosystemFinale
      id="fr-origin"
      product="ferroni"
      title="The patterns outlived the C project."
      lead={
        <>
          <p>
            Oniguruma powers PHP’s mbstring, jq and the patterns in TextMate grammars. When the C
            project closed in April 2025, those patterns were still running in editors and
            applications around the world.
          </p>
          <p>
            Ferroni began as the regex engine for Ferriki, a syntax highlighter in Rust, and
            continues that work.
          </p>
        </>
      }
      provenance={<Provenance />}
    />
  );
}
