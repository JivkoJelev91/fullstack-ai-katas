// Runs one example from task5.md, without the tests. Shows your console.log and OUTPUT.
// Example 1: F5 or npm run try:interview:5   Example 2: npm run try:interview:5 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { play } from "./play";

const show = async (result: unknown) => console.log("OUTPUT:", await result);

await tryExample(1, {
  1: () => show(play(2, [["set", "a", "1"], ["set", "b", "2"], ["get", "a"], ["set", "c", "3"], ["get", "a"], ["get", "b"], ["get", "c"]])),
  2: () => show(play(2, [["set", "a", "1"], ["set", "b", "2"], ["set", "a", "new"], ["set", "c", "3"], ["get", "a"], ["get", "b"], ["get", "c"]])),
  3: () => show(play(3, [["set", "a", "1"], ["set", "b", "2"], ["set", "c", "3"], ["set", "b", "two"], ["get", "a"], ["set", "d", "4"], ["get", "a"], ["get", "b"], ["get", "c"], ["get", "d"]])),
  4: () => show(play(1, [["set", "a", "1"], ["get", "a"], ["set", "b", "2"], ["get", "a"], ["get", "b"]])),
});
