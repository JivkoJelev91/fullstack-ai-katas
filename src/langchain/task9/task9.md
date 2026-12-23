# Two Steps at Once

**Task ID:** LC-009 · **File:** `src/langchain/task9/task9.ts` · **Tests:** `npm run test:langchain:9` · **Try:** F5 or `npm run try:langchain:9`

## REQUIREMENT

The weather and the news don't need each other, so there is no reason to wait for one before the other. In LangGraph, when two edges go out of one node, both next nodes run at the same time. When edges from both of them go into one node, that node waits for both and runs once.

The three functions `weather`, `news` and `summary` are ready. Write `buildGraph()`: return a ready graph with these nodes:

- `getWeather` (runs `weather`) and `getNews` (runs `news`): both run at the same time, right at the start.
- `writeSummary` (runs `summary`): runs after both of them, then the graph ends.

Each example calls `buildGraph().invoke(state)`. Every function also writes in which step of the graph it ran (`weatherStep`, `newsStep`, `summaryStep`): nodes that run at the same time have the same number.

## Example 1

```text
INPUT:  state = { city: "Varna" }
OUTPUT: {
          city: "Varna",
          weather: "Sunny in Varna",
          weatherStep: 1,
          news: "Concert in Varna",
          newsStep: 1,
          summary: "Sunny in Varna. Concert in Varna.",
          summaryStep: 2,
        }
```

**Explanation:** the weather and the news are both in step 1, and the summary is in step 2, when it has both texts. One after the other they would be in steps 1, 2 and 3.

## Example 2

```text
INPUT:  state = { city: "Sofia" }
OUTPUT: {
          city: "Sofia",
          weather: "Sunny in Sofia",
          weatherStep: 1,
          news: "Concert in Sofia",
          newsStep: 1,
          summary: "Sunny in Sofia. Concert in Sofia.",
          summaryStep: 2,
        }
```

**Explanation:** the same graph for another city.

## See your logs

Put `console.log` anywhere in `task9.ts`, then run `npm run try:langchain:9` (or open `task9.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:langchain:9 2`.
