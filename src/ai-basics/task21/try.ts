// Runs your function once, with Example 1 from task21.md. Only your console.log is shown.
// Run it: F5 in task21.ts, or npm run try:basics:21   (change the data below to try other cases)
import { fakeLLM, tryIt } from "../try-helpers";
import { cachedAsk } from "./task21";

await tryIt(() => cachedAsk("How long?", new Map<string, string>(), fakeLLM("5 days")));
