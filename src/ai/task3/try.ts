// Runs your function with Example 1 from task3.md, without the tests. Only your console.log is shown.
// Run it: npm run try:ai:3   (change the data below to try other cases)
import { tryIt } from "../../ai-basics/try-helpers";
import { toOpenAI, type Part } from "./task3";

const parts: Part[] = [{ type: "text", text: "What is this?" }, { type: "image", url: "cat.png" }];

await tryIt(() => toOpenAI(parts));
