// Runs one example from task38.md, without the tests: makes the calls on a new queue and prints what each call returned.
// Example 1: F5 or npm run try:backend:38   Example 2: npm run try:backend:38 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { alwaysFails, failsOnceForA, play, works } from "./play";

const show = async (results: Promise<unknown[]>) => console.log("OUTPUT:", await results);

await tryExample(1, {
  1: () => show(play(failsOnceForA(), 3, [["enqueue", "email", "A"], ["runNext"], ["get", "A"], ["runNext"], ["get", "A"]])),
  2: () => show(play(alwaysFails, 3, [["enqueue", "email", "A"], ["runAll"], ["get", "A"]])),
  3: () => show(play(failsOnceForA(), 3, [["enqueue", "email", "A"], ["enqueue", "email", "B"], ["runNext"], ["runNext"], ["get", "A"], ["get", "B"]])),
  4: () => show(play(alwaysFails, 1, [["enqueue", "email", "A"], ["runNext"], ["runNext"], ["get", "A"]])),
  5: () => show(play(works, 3, [["enqueue", "email", "A"], ["runAll"], ["get", "A"]])),
});
