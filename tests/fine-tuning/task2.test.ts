import { describe, expect, it } from "vitest";
import { cleanExamples } from "../../src/fine-tuning/task2/task2";

describe("FT-002", () => {
  it("skips the bad and the repeated lines", () => {
    const file = ['{"question":"Hi","answer":"Hello"}', "{not json", '{"question":"Hi","answer":"Hey"}', '{"question":"Bye","answer":"See you"}'].join("\n");
    expect(cleanExamples(file)).toEqual([
      { question: "Hi", answer: "Hello" },
      { question: "Bye", answer: "See you" },
    ]);
  });

  const line = (question: string, answer = "ok") => JSON.stringify({ question, answer });

  it.each([
    ["all lines are good", [line("a"), line("b")], ["a", "b"]],
    ["all lines are bad", ["{", "hello", "{question"], []],
    ["the same question three times", [line("a"), line("a"), line("a")], ["a"]],
    ["a bad line at the end", [line("a"), "{"], ["a"]],
  ])("%s", (_name, lines, expected) => {
    expect(cleanExamples(lines.join("\n")).map((example) => example.question)).toEqual(expected);
  });

  it("keeps the first answer of a repeated question", () => {
    expect(cleanExamples([line("a", "first"), line("a", "second")].join("\n"))).toEqual([{ question: "a", answer: "first" }]);
  });
});
