// Runs your function once, with the example from task1.md. Only your console.log is shown.
// Run it: F5 in task1.ts, or npm run try:sdk:1   (change the data below to try other cases)
import { sdkModel, text } from "../../../tests/support/mock-ai-sdk";
import { tryIt } from "../../ai-basics/try-helpers";
import { realSdkOr } from "../real-model";
import { ask } from "./task1";

await tryIt(() => ask("What is RAG?", realSdkOr(sdkModel(text("Search, then answer.")))));
