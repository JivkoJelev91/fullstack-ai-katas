// Runs your function once, with Example 1 from task2.md. Only your console.log is shown.
// Run it: F5 in task2.ts, or npm run try:sdk:2   (change the data below to try other cases)
import { sdkModel, text } from "../../../tests/support/mock-ai-sdk";
import { tryIt } from "../../ai-basics/try-helpers";
import { readContact } from "./task2";

await tryIt(() => readContact("Hi, I am Ana from Acme.", sdkModel(text('{"name":"Ana","company":"Acme"}'))));
