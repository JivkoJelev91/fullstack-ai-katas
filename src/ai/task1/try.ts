// Runs your function with Example 1 from task1.md, without the tests. Only your console.log is shown.
// Run it: npm run try:ai:1   (change the data below to try other cases)
import { fakeLLM, tryIt } from "../../ai-basics/try-helpers";
import { triage } from "./task1";

await tryIt(() => triage("The site is down!", "free", fakeLLM('{"priority":"urgent"}')));
