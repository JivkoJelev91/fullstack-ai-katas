// Runs one example from task19.md, without the tests: makes the calls on a new queue and prints what each call returned.
// Example 1: F5 or npm run try:backend:19   Example 2: npm run try:backend:19 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { play, savesStatus } from "./play";

const show = async (results: Promise<unknown[]>) => console.log("OUTPUT:", await results);

await tryExample(1, {
  1: () => show(play([["enqueue", "email", "A"], ["get", "A"], ["runNext"], ["get", "A"]])),
  2: () => show(play([["enqueue", "email", "A"], ["enqueue", "report", "B"], ["runNext"], ["get", "A"], ["get", "B"]])),
  3: () => show(play([["enqueue", "email", "A"], ["runNext"], ["runNext"]])),
  4: () => show(play([["enqueue", "email", "A"], ["runNext"], ["get", "A"]], savesStatus)),
});
