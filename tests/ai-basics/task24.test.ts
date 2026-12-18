import { describe, expect, it } from "vitest";
import { buildMessages } from "../../src/ai-basics/task24/task24";

const instructions = "Answer with one word: positive or negative.";

describe("BASIC-024", () => {
  it("puts every example before the question", () => {
    const examples = [
      { input: "I love it", output: "positive" },
      { input: "It broke after a day", output: "negative" },
    ];
    expect(buildMessages(instructions, examples, "Best purchase this year")).toEqual([
      { role: "system", content: instructions },
      { role: "user", content: "I love it" },
      { role: "assistant", content: "positive" },
      { role: "user", content: "It broke after a day" },
      { role: "assistant", content: "negative" },
      { role: "user", content: "Best purchase this year" },
    ]);
  });

  it("has only the system message and the question without examples", () => {
    expect(buildMessages("Be short.", [], "Hi")).toEqual([
      { role: "system", content: "Be short." },
      { role: "user", content: "Hi" },
    ]);
  });

  it("keeps the order of the examples", () => {
    const examples = [
      { input: "1", output: "one" },
      { input: "2", output: "two" },
      { input: "3", output: "three" },
    ];
    const messages = buildMessages("Write the number as a word.", examples, "4");
    expect(messages.map((message) => message.content)).toEqual(["Write the number as a word.", "1", "one", "2", "two", "3", "three", "4"]);
  });

  it.each([1, 2, 5])("has 2 + 2 × %d messages", (count) => {
    const examples = Array.from({ length: count }, (_, i) => ({ input: `q${i}`, output: `a${i}` }));
    const messages = buildMessages("x", examples, "last");
    expect(messages).toHaveLength(2 + 2 * count);
    expect(messages.at(-1)).toEqual({ role: "user", content: "last" });
  });

  it("doesn't change the examples", () => {
    const examples = [{ input: "I love it", output: "positive" }];
    buildMessages(instructions, examples, "q");
    expect(examples).toEqual([{ input: "I love it", output: "positive" }]);
  });
});
