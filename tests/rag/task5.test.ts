import { describe, expect, it } from "vitest";
import { wrongQuotes } from "../../src/rag/task5/task5";

describe("RAG-005", () => {
  it.each([
    [[{ source: 1, text: "5 days" }], []],
    [[{ source: 1, text: "9 days" }, { source: 2, text: "free" }], ["9 days"]],
    [[{ source: 1, text: "free" }], ["free"]],
  ])("%j → %j", (quotes, expected) => {
    expect(wrongQuotes(quotes, ["Refunds take 5 days.", "Delivery is free."])).toEqual(expected);
  });

  it.each([
    [[], []],
    [[{ source: 2, text: "Delivery is free." }], []],
    [[{ source: 1, text: "7 days" }, { source: 2, text: "10 euro" }], ["7 days", "10 euro"]],
    [[{ source: 1, text: "refunds" }], ["refunds"]],
  ] as Array<[Array<{ source: number; text: string }>, string[]]>)("%j → %j", (quotes, expected) => {
    expect(wrongQuotes(quotes, ["Refunds take 5 days.", "Delivery is free."])).toEqual(expected);
  });
});
