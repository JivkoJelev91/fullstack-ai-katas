import { describe, expect, it } from "vitest";
import { chatCost } from "../../src/real-work/examples";
import { buildMessages, trimHistory } from "../../src/real-work/shop-assistant/history";

// Tests 1-3 are the examples in task3.md, with the same data. Every test checks only what the code returns.
// npm run test:work:3 1 runs only test 1; npm run try:work:3 1 runs the same call without the tests.

/** A chat of n messages: m1 from the user, m2 from the assistant, and so on. */
const chat = (n: number) => Array.from({ length: n }, (_, i) => ({ role: i % 2 === 0 ? ("user" as const) : ("assistant" as const), content: `m${i + 1}` }));

describe("WORK-003", () => {
  it("1. Example 1: 6 messages, max = 3", () => {
    expect(trimHistory(chat(6), 3)).toEqual([
  { role: "assistant", content: "m4" },
  { role: "user", content: "m5" },
  { role: "assistant", content: "m6" },
]);
  });

  it("2. Example 2: buildMessages with 12 messages", () => {
    expect(buildMessages("Be short.", chat(12), "new?")).toEqual([
  { role: "system", content: "Be short." },
  { role: "user", content: "m3" },
  { role: "assistant", content: "m4" },
  { role: "user", content: "m5" },
  { role: "assistant", content: "m6" },
  { role: "user", content: "m7" },
  { role: "assistant", content: "m8" },
  { role: "user", content: "m9" },
  { role: "assistant", content: "m10" },
  { role: "user", content: "m11" },
  { role: "assistant", content: "m12" },
  { role: "user", content: "new?" },
]);
  });

  it("3. Example 3: the cost of a chat of 40 messages", () => {
    expect(chatCost()).toEqual({ message1: 46, message10: 174, message20: 175, message40: 175, total: 6605 });
  });
});
