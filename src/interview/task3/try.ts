// Runs your function with one example from task3.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:interview:3   Example 2: npm run try:interview:3 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { topQuestions } from "./task3";

await tryExample(1, {
  1: () => topQuestions(["Price?", "Delivery?", "price?", "Returns?"], 2),
  2: () => topQuestions(["Open today?", "Size?", "size?", "Colour?", "COLOUR?", "colour?"], 3),
  3: () => topQuestions(["Size?", "Refund?", "refund?", "SIZE?"], 1),
  4: () => topQuestions(["Gift card?", "Parking?", "PARKING?"], 5),
});
