import { describe, expect, it } from "vitest";
import { buildGraph, runs } from "../../src/langchain/task9/task9";

// Typed loosely, because the empty starter returns nothing yet.
const build = buildGraph as () => any;

describe("LC-009", () => {
  it("writes the summary from both", async () => {
    expect(await build().invoke({ city: "Varna" })).toEqual({
      city: "Varna",
      weather: "Sunny in Varna",
      news: "Concert in Varna",
      summary: "Sunny in Varna. Concert in Varna.",
    });
  }, 20_000);

  it("runs writeSummary once", async () => {
    const graph = build();
    runs.summary = 0;
    await graph.invoke({ city: "Sofia" });
    expect(runs.summary).toBe(1);
  }, 20_000);

  it("runs weather and news at the same time", async () => {
    const graph = build();
    await graph.invoke({ city: "warm up" });
    const start = Date.now();
    await graph.invoke({ city: "Ruse" });
    expect(Date.now() - start, "ms for the whole graph: one after the other would be 100 or more").toBeLessThan(95);
  }, 20_000);

  it("has the three nodes", () => {
    expect(Object.keys(build().nodes)).toEqual(expect.arrayContaining(["getWeather", "getNews", "writeSummary"]));
  });

  it.each(["Sofia", "Burgas"])("city %s", async (city) => {
    expect((await build().invoke({ city })).summary).toBe(`Sunny in ${city}. Concert in ${city}.`);
  }, 20_000);
});
