// Runs your function with the example from task7.md, without the tests. Only your console.log is shown.
// Run it: npm run try:sdk:7   (change the data below to try other cases)
import { sdkModel, text } from "../../../tests/support/mock-ai-sdk";
import { tryIt } from "../../ai-basics/try-helpers";
import { answer, createModels } from "./task7";

const models = () => createModels(sdkModel(text("In 2 days.")), sdkModel(text("Here is a full answer.")));

await tryIt(() => answer(models(), "Where is my order?"), { model: "fast", text: "In 2 days." });
