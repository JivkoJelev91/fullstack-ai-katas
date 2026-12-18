// Runs the graph with the example from task9.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:langchain:9   (change the data below to try other cases)
import { tryIt } from "../../ai-basics/try-helpers";
import { buildGraph, runs } from "./task9";

const start = Date.now();
await tryIt(() => (buildGraph() as any).invoke({ city: "Varna" }), {
  city: "Varna",
  weather: "Sunny in Varna",
  news: "Concert in Varna",
  summary: "Sunny in Varna. Concert in Varna.",
});
console.log(`It took ${Date.now() - start} ms, summary ran ${runs.summary} time(s). Expected: about 50 ms, 1 time.`);
