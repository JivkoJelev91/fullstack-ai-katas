// Runs your function with the example from task21.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:basics:21   (change the data below to try other cases)
import { fakeLLM, tryIt } from "../try-helpers";
import { cachedAsk } from "./task21";

const cache = new Map<string, string>();
const llm = fakeLLM("5 days");

await tryIt(() => cachedAsk("How long?", cache, llm), "5 days");
await tryIt(() => cachedAsk("How long?", cache, llm), "5 days");
console.log("EXPECTED: the model got only one question (one line '(the model got ...)' above)");
