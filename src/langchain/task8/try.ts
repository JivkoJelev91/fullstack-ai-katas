// Runs the graph with the example from task8.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:langchain:8   (change the data below to try other cases)
import { tryIt } from "../../ai-basics/try-helpers";
import { graph } from "./task8";

await tryIt(() => graph.invoke({ question: "Hi" }), { question: "Hi", log: ["checked: Hi", "answered: Hi"] });
await tryIt(() => graph.invoke({ question: "Hi", log: ["started"] }), { question: "Hi", log: ["started", "checked: Hi", "answered: Hi"] });
