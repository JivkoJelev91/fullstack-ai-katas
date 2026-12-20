// Runs your function with Example 1 from task4.md, without the tests. Only your console.log is shown.
// Run it: npm run try:ai:4   (change the data below to try other cases)
import { tryIt } from "../../ai-basics/try-helpers";
import { readTexts } from "./task4";

async function* chunks() {
  yield 'data: {"te';
  yield 'xt":"Hel"}\n\ndata: {"text":"lo"}\n\n';
}

await tryIt(() => readTexts(chunks()));
