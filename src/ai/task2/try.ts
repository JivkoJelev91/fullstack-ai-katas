// Runs your function with Example 1 from task2.md, without the tests. Only your console.log is shown.
// Run it: npm run try:ai:2   (change the data below to try other cases)
import { tryIt } from "../../ai-basics/try-helpers";
import { withTimeout } from "./task2";

const answer = new Promise<string>((resolve) => setTimeout(() => resolve("Hi"), 1));

await tryIt(() => withTimeout(answer, 50));
