// Repro of WORK-006: runs one example from task6.md, without the tests. Shows your console.log and OUTPUT.
// Example 1: F5 or npm run try:work:6   Example 2: npm run try:work:6 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { askAgent, callTools } from "../examples";

const show = async (result: unknown) => console.log("OUTPUT:", await result);

await tryExample(1, {
  1: () => show(askAgent("What is the status of order A-1002?", ["getOrder"], "A-1002", "no")),
  2: () => show(callTools([["ana", "getOrder", "A-1002"], ["ana", "getOrder", "A-9999"], ["ana", "getOrder", "A-1001"]])),
  3: () => show(callTools([["boris", "getOrder", "A-1002"], ["boris", "refundOrder", "A-1001"], ["boris", "getOrder", "A-1001"]])),
});
