import syntax from "../data/syntax.json";

/**
 * Highlighted at build time by scripts/highlight-examples.mjs: `name` and
 * `specimen` are the homepage's examples in the Foundry colors, `pattern` a
 * guide example in the light reading colors.
 */
type Example =
  | { name: Exclude<keyof typeof syntax, "patterns" | "specimens"> }
  | { pattern: string }
  | { specimen: string };

function markup(example: Example) {
  if ("name" in example) return syntax[example.name];
  const patterns: Record<string, string> = syntax.patterns;
  const specimens: Record<string, string> = syntax.specimens;
  return "pattern" in example ? patterns[example.pattern] : specimens[example.specimen];
}

export function Highlighted(example: Example) {
  const html = markup(example);
  if (typeof html !== "string") throw new TypeError("Missing highlighted example");
  return (
    // oxlint-disable-next-line react/no-danger -- Only escaped Ferriki output from fixed build inputs.
    <span dangerouslySetInnerHTML={{ __html: html }} />
  );
}
