// Repro of WORK-002: runs one example from task2.md, without the tests. Shows your console.log and OUTPUT.
// Example 1: F5 or npm run try:work:2   Example 2: npm run try:work:2 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { askAgent, callTools } from "../examples";

const show = async (result: unknown) => console.log("OUTPUT:", await result);

await tryExample(1, {
  1: () => show(callTools([["ana", "cancelOrder", "A-1003"], ["ana", "getOrder", "A-1003"]])),
  2: () => show(callTools([["ana", "cancelOrder", "A-1001"], ["boris", "cancelOrder", "A-1002"], ["ana", "getOrder", "A-1001"]])),
  3: () => show(callTools([["ana", "cancelOrder", "A-1004"], ["ana", "cancelOrder", "A-9999"], ["boris", "getOrder", "A-1004"]])),
  4: () => show(askAgent("Please cancel my order A-1003", ["cancelOrder", "getOrder"], "A-1003", "yes")),
  5: () => show(askAgent("Please cancel my order A-1003", ["cancelOrder", "getOrder"], "A-1003", "no")),
});
