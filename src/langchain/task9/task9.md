# Two Steps at Once

**Task ID:** LC-009 · **File:** `src/langchain/task9/task9.ts` · **Tests:** `npm run test:langchain:9` · **Try:** F5 or `npm run try:langchain:9`

## REQUIREMENT

The weather and the news don't depend on each other, so run them at the same time. Two edges from one node run both nodes in one step; two edges into one node run it once, after both. Write `buildGraph()`: nodes `getWeather` (function `weather`), `getNews` (`news`), `writeSummary` (`summary`), all in the starter; edges `START` → `getWeather` and `getNews`, both → `writeSummary`, `writeSummary` → `END`; return it compiled.

## Example 1

```text
INPUT:  buildGraph().invoke({ city: "Varna" })
OUTPUT: { city: "Varna", weather: "Sunny in Varna", news: "Concert in Varna",
          summary: "Sunny in Varna. Concert in Varna." }
```

**Explanation:** `writeSummary` ran once; the graph took about 50 ms, not 100 ms.

## See your logs

Put `console.log` anywhere in `task9.ts`, then run `npm run try:langchain:9` (or open `task9.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`.
