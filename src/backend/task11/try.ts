// Runs your limiter with one example from task11.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:backend:11   Example 2: npm run try:backend:11 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { play } from "./play";

await tryExample(1, {
  1: () => play(2, [["ann", 0], ["ann", 10], ["ann", 20], ["bob", 20], ["ann", 60]]),
  2: () => play(1, [["ann", 0], ["ann", 59], ["ann", 60]]),
  3: () => play(1, [["ann", 30], ["ann", 80], ["ann", 90]]),
  4: () => play(2, [["ann", 0], ["ann", 1], ["ann", 2], ["ann", 60], ["ann", 61], ["ann", 62]]),
  5: () => play(1, [["ann", 0], ["ann", 0], ["bob", 0], ["eve", 0]]),
  6: () => play(3, [["ann", 0], ["ann", 1], ["ann", 2], ["ann", 3]]),
});
