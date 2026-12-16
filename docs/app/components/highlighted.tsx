import syntax from "../data/syntax.json";

type Example = { name: Exclude<keyof typeof syntax, "patterns"> } | { pattern: string };

export function Highlighted(example: Example) {
  const patterns: Record<string, string> = syntax.patterns;
  const html = "pattern" in example ? patterns[example.pattern] : syntax[example.name];
  if (typeof html !== "string") throw new TypeError("Missing highlighted example");
  return (
    // oxlint-disable-next-line react/no-danger -- Only escaped Ferriki output from fixed build inputs.
    <span dangerouslySetInnerHTML={{ __html: html }} />
  );
}
