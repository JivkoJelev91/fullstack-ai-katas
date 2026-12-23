// Runs your function with one example from task3.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:agents:3   Example 2: npm run try:agents:3 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { alwaysFails, planTable, returns, throws } from "./plans";
import { runPlan } from "./task3";

await tryExample(1, {
  1: () => runPlan(planTable([[null, [returns("found Ann"), throws("no email")]], ["no email", [returns("called Ann")]]])),
  2: () => runPlan(alwaysFails()),
  3: () => runPlan(planTable([[null, [returns("a"), returns("b"), returns("c")]]])),
  4: () => runPlan(planTable([[null, [returns("a"), throws("x")]], ["x", [returns("b"), throws("y")]], ["y", [returns("c")]]])),
  5: () => runPlan(planTable([[null, [throws("no email"), returns("later")]], ["no email", [returns("ok")]]])),
});
