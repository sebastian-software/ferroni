import { MonoCode, MonoCodePair } from "ferramenta-family/monografie";

import { Highlighted } from "./highlighted";

type PatternExampleProps = {
  example: {
    title: string;
    explanation: string;
    before: string;
    matched: string;
    after: string;
    pattern: string;
  };
};

export function PatternExample({ example }: PatternExampleProps) {
  return (
    <section>
      <h3>{example.title}</h3>
      <p>{example.explanation}</p>
      <MonoCodePair>
        <MonoCode caption="Source">
          <Highlighted pattern={example.pattern} />
        </MonoCode>
        <MonoCode caption="Result">
          <span data-output="">
            {example.before}
            <mark>{example.matched}</mark>
            {example.after}
          </span>
        </MonoCode>
      </MonoCodePair>
      <p>
        Matched text: <code>{example.matched}</code>
      </p>
    </section>
  );
}
