// Runs your function with one example from task1.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:ai:1   Example 2: npm run try:ai:1 2   (for F5, change the number after tryExample)
import { fakeLLM, tryExample } from "../../ai-basics/try-helpers";
import { triage } from "./task1";

await tryExample(1, {
  1: () => triage("The site is down!", "free", fakeLLM('{"priority":"urgent"}')),
  2: () => triage("We lost all our data!", "paid", fakeLLM('{"priority":"urgent"}')),
  3: () => triage("I can't log in", "paid", fakeLLM('{"priority":"high"}')),
  4: () => triage("Do you have a dark mode?", "paid", fakeLLM('{"priority":"low"}')),
  5: () => triage("Can I change my name?", "free", fakeLLM('{"priority":"low"}')),
});
