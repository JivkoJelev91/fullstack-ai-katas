import { describe, expect, it } from "vitest";
import { toJsonl } from "../../src/fine-tuning/task5/task5";

const system = "You are a polite support agent.";
const line = (question: string, answer: string, sys = system) =>
  `{"messages":[{"role":"system","content":${JSON.stringify(sys)}},{"role":"user","content":${JSON.stringify(question)}},{"role":"assistant","content":${JSON.stringify(answer)}}]}`;

describe("FT-005", () => {
  it("writes one line for every example", () => {
    const examples = [
      { question: "Where is my order?", answer: "It arrives tomorrow." },
      { question: "Can I return it?", answer: "Yes, within 30 days." },
    ];
    expect(toJsonl(system, examples)).toBe(
      '{"messages":[{"role":"system","content":"You are a polite support agent."},{"role":"user","content":"Where is my order?"},{"role":"assistant","content":"It arrives tomorrow."}]}\n' +
        '{"messages":[{"role":"system","content":"You are a polite support agent."},{"role":"user","content":"Can I return it?"},{"role":"assistant","content":"Yes, within 30 days."}]}',
    );
  });

  it("returns an empty text without examples", () => {
    expect(toJsonl(system, [])).toBe("");
  });

  it("has no new line at the end", () => {
    expect(toJsonl(system, [{ question: "a", answer: "b" }])).toBe(line("a", "b"));
  });

  it("keeps a new line inside an answer on the same line of the file", () => {
    const text = toJsonl(system, [{ question: "Steps?", answer: "1. Open\n2. Click" }, { question: "x", answer: "y" }]);
    expect(text.split("\n")).toHaveLength(2);
    expect(JSON.parse(text.split("\n")[0]!).messages[2].content).toBe("1. Open\n2. Click");
  });

  it("escapes quotes", () => {
    expect(toJsonl("Say \"hi\"", [{ question: 'What is "AI"?', answer: "It's a model." }])).toBe(line('What is "AI"?', "It's a model.", 'Say "hi"'));
  });

  it("keeps the order of the examples", () => {
    const examples = ["1", "2", "3"].map((n) => ({ question: `q${n}`, answer: `a${n}` }));
    expect(toJsonl("s", examples)).toBe([line("q1", "a1", "s"), line("q2", "a2", "s"), line("q3", "a3", "s")].join("\n"));
  });
});
