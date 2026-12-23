// Runs one example from task19.md, without the tests: makes the calls on a new queue and prints what each call returned.
// Example 1: F5 or npm run try:backend:19   Example 2: npm run try:backend:19 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { checksRunning, failsOnceForA, play } from "./play";

const show = async (results: Promise<unknown[]>) => console.log("OUTPUT:", await results);

await tryExample(1, {
  1: () => show(play(failsOnceForA(), { maxAttempts: 3 }, [["enqueue", "ingest", "A"], ["enqueue", "ingest", "B"], ["runNext"], ["get", "A"], ["runNext"], ["get", "A"], ["runAll"], ["get", "A"]])),
  2: () =>
    show(
      play(
        async () => {
          throw new Error("always broken");
        },
        { maxAttempts: 3 },
        [["enqueue", "email", "A"], ["runAll"], ["get", "A"]],
      ),
    ),
  3: () => show(play(async () => {}, {}, [["enqueue", "ingest", "A"], ["runNext"], ["runNext"], ["get", "nope"]])),
  4: () => show(play(checksRunning, { maxAttempts: 1 }, [["enqueue", "ingest", "A"], ["runNext"], ["get", "A"]])),
});
