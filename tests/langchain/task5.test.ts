import { describe, expect, it } from "vitest";
import { buildGraph } from "../../src/langchain/task5/task5";

// Typed loosely, because the empty starter returns nothing yet.
const build = buildGraph as () => any;

describe("LC-005", () => {
  it("cleans the text, then shouts", async () => {
    expect(await build().invoke({ text: "  hello " })).toEqual({ text: "HELLO!" });
  }, 20_000);

  it("has the nodes clean and shout", () => {
    expect(Object.keys(build().nodes)).toEqual(expect.arrayContaining(["clean", "shout"]));
  });

  it.each([
    ["hi", "HI!"],
    ["   Good day   ", "GOOD DAY!"],
    ["", "!"],
    ["OK", "OK!"],
  ])("%j → %j", async (text, expected) => {
    expect(await build().invoke({ text })).toEqual({ text: expected });
  }, 20_000);
});
