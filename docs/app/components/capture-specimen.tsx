import { useState } from "ardo/react";
import { MonoStagePair } from "ferramenta-family/monografie";

import { dateText, dateTokens, type PatternToken, specimens } from "./home-specimen-data";
import "./capture-specimen.css";

const { date } = specimens;

type Highlight = { active?: string; setActive: (group?: string) => void };

const lit = (active: string | undefined, group?: string) =>
  group !== undefined && group === active ? "fr-on" : undefined;
const classes = (...names: Array<string | undefined>) =>
  names.filter(Boolean).join(" ") || undefined;

function Token({ token, active, setActive }: Highlight & { token: PatternToken }) {
  const { group } = token;
  const show = () => {
    setActive(group);
  };
  const hide = () => {
    setActive(undefined);
  };
  const content = (
    <>
      <code>{token.text}</code>
      <small>{token.label}</small>
    </>
  );
  if (group === undefined) return <span className="fr-token fr-literal">{content}</span>;
  return (
    <button
      type="button"
      className={classes("fr-token", lit(active, group))}
      onClick={show}
      onFocus={show}
      onBlur={hide}
      onMouseEnter={show}
      onMouseLeave={hide}
    >
      {content}
    </button>
  );
}

function Found({ active }: { active?: string }) {
  return (
    <>
      <p className="fr-hay">
        {dateText.map((part) =>
          part.group === undefined ? (
            part.text
          ) : (
            <span
              key={part.start}
              className={classes(
                part.look === true ? "fr-look" : "fr-cap",
                lit(active, part.group),
              )}
            >
              {part.text}
            </span>
          ),
        )}
      </p>
      <ul className="fr-out">
        {date.captures.map((capture) => (
          <li key={capture.name} className={lit(active, capture.name)}>
            <span>
              {capture.name} {capture.value}
            </span>
            <span>
              bytes {capture.start}–{capture.end}
            </span>
          </li>
        ))}
      </ul>
      <div className="fr-replaced">
        <p className="fr-sub">replace_all(text, {JSON.stringify(date.replacement)})</p>
        <p className="fr-hay">{date.replaced}</p>
      </div>
    </>
  );
}

/**
 * The date pattern beside what Ferroni found: pointing at a group in the
 * pattern lights the text it captured and its entry in the captures list.
 */
export function CaptureSpecimen() {
  const [active, setActive] = useState<string>();
  return (
    <MonoStagePair
      leftTitle="Pattern"
      leftMeta="Regex::new()"
      leftBody={
        <div className="fr-pattern">
          {dateTokens.map((token) => (
            <Token key={token.start} token={token} active={active} setActive={setActive} />
          ))}
        </div>
      }
      rightTitle="What Ferroni found"
      rightMeta="captures(), replace_all()"
      rightBody={<Found active={active} />}
      caption="Point at a named group to see what it captured. The lookbehind requires the label without making it part of the match."
    />
  );
}
