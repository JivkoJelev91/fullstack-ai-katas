# Two Steps at Once

**Task ID:** LC-009 · **Level:** 1 · **File:** `src/langchain/task9/task9.ts` · **Tests:** `npm run test:langchain:9`

A travel assistant needs the weather and the news for a city. The two don't depend on each other, so there is no reason to wait for the weather before you ask for the news: run them **at the same time**, and write the summary when **both** are ready. If each takes 1 second, the answer comes after 1 second instead of 2.

## Explanation

In LangGraph you get this only with edges:

- **Two edges from one node** (`START` → `getWeather` and `START` → `getNews`): both nodes run at the same time, in one step.
- **Two edges into one node** (`getWeather` → `writeSummary` and `getNews` → `writeSummary`): `writeSummary` runs once, after both are done, and sees what both wrote.

The two nodes write **different** fields of the state (`weather` and `news`), so they don't overwrite each other and no reducer is needed.

The node functions are already written in the starter: `weather`, `news` and `summary`. `weather` and `news` each wait 50 ms, like a real request.

A node can't have the same name as a field of the state, so the nodes have other names: `getWeather` runs `weather`, `getNews` runs `news`, `writeSummary` runs `summary`.

## buildGraph()

**REQUIREMENT:** Return the compiled graph with the nodes `getWeather` (the function `weather`), `getNews` (`news`) and `writeSummary` (`summary`) and these edges:

| From | To |
| --- | --- |
| `START` | `getWeather` and `getNews` |
| `getWeather` and `getNews` | `writeSummary` |
| `writeSummary` | `END` |

**INPUT:** `buildGraph().invoke({ city: "Varna" })`

**OUTPUT:**

```
{ city: "Varna", weather: "Sunny in Varna", news: "Concert in Varna",
  summary: "Sunny in Varna. Concert in Varna." }
```

`writeSummary` ran once, and the whole graph took about 50 ms, not 100 ms.

## See your logs

Put `console.log(...)` anywhere in your code and run `npm run try:langchain:9`. It runs the graph with the example above, without the tests, and prints your logs, `OUTPUT` (what it returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:langchain:9`, your logs are under every test, in the lines that start with `LOG:`.
