// Repro of WORK-005: runs one example from task5.md, without the tests. Shows your console.log and OUTPUT.
// Example 1: F5 or npm run try:work:5   Example 2: npm run try:work:5 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { askProvider, askShopWhen } from "../examples";

const show = async (result: unknown) => console.log("OUTPUT:", await result);

await tryExample(1, {
  1: () => show(askProvider({ "claude-haiku-5-5": [529, 529, 529], "claude-sonnet-5-5": ["You have 30 days."] }, "claude-sonnet-5-5")),
  2: () => show(askProvider({ "claude-haiku-5-5": [529, "You have 30 days."], "claude-sonnet-5-5": ["the backup model was called"] }, "claude-sonnet-5-5")),
  3: () => show(askProvider({ "claude-haiku-5-5": [529] })),
  4: () => show(askProvider({ "claude-haiku-5-5": [529], "claude-sonnet-5-5": [503, "too late"] }, "claude-sonnet-5-5")),
  5: () => show(askProvider({ "claude-haiku-5-5": [529, 400], "claude-sonnet-5-5": ["the backup model was called"] }, "claude-sonnet-5-5")),
  6: () => show(askShopWhen({ "claude-haiku-5-5": [529], "claude-sonnet-5-5": ["You have 30 days."] })),
});
