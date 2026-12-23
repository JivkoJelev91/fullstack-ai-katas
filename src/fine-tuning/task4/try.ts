// Runs your function with one example from task4.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:ft:4   Example 2: npm run try:ft:4 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { waitWith } from "./training";

await tryExample(1, {
  1: () => waitWith([{ status: "running", model: "" }, { status: "running", model: "" }, { status: "done", model: "my-model" }]),
  2: () => waitWith([{ status: "running", model: "" }, { status: "failed", model: "" }]),
  3: () => waitWith([{ status: "done", model: "shop-bot-7" }]),
  4: () => waitWith([{ status: "running", model: "" }, { status: "running", model: "" }, { status: "running", model: "" }, { status: "running", model: "" }, { status: "running", model: "" }, { status: "done", model: "shop-bot-8" }]),
});
