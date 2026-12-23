// Runs your function with one example from task8.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:interview:8   Example 2: npm run try:interview:8 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { search } from "./task8";

await tryExample(1, {
  1: () => search([
  { title: "Cars", text: "a red car" },
  { title: "Bikes", text: "My red bike, not a CAR" },
  { title: "Apples", text: "a red apple" },
], "Red car"),
  2: () => search([
  { title: "Notes", text: "call Ann" },
  { title: "Bill", text: "TRAIN TICKET, 30 euros" },
], "train ticket"),
  3: () => search([
  { title: "Zoo", text: "cheap tickets" },
  { title: "Museum", text: "cheap tickets on Sunday" },
], "cheap Sunday"),
  4: () => search([
  { title: "Lunch", text: "soup and bread" },
  { title: "Dinner", text: "soup and fish" },
  { title: "Snack", text: "soup in a cup" },
], "soup"),
});
