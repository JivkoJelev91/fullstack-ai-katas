// Runs your function with one example from task19.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:19   Example 2: npm run try:basics:19 2   Example 4: npm run try:basics:19 4   (for F5, change the number after tryExample)
import { tryExample } from "../try-helpers";
import { retry } from "./task19";

const wait = async (_seconds: number) => {};
// A call that throws this many times, then returns "ok".
const failing = (failures: number) => async () => {
  if (failures-- > 0) throw new Error("busy");
  return "ok";
};

// Throws Error("first"), then Error("second"), then Error("third").
const threeErrors = () => {
  const errors = ["first", "second", "third"];
  let index = 0;
  return async (): Promise<string> => {
    throw new Error(errors[index++]);
  };
};

await tryExample(1, {
  1: () => retry(failing(2), 3, wait),
  2: () => retry(failing(4), 5, wait),
  3: () => retry(failing(Infinity), 3, wait),
  4: () => retry(threeErrors(), 3, wait),
});
