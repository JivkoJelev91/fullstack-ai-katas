// Runs your function with one example from task17.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:backend:17   Example 2: npm run try:backend:17 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { searchMine } from "./task17";

const chunks = [
  { userId: "u1", text: "Dogs bark.", vector: [0, 1] },
  { userId: "u1", text: "Cats and dogs.", vector: [1, 1] },
  { userId: "u1", text: "Cats purr.", vector: [1, 0] },
  { userId: "u2", text: "Bob's cat.", vector: [1, 0] },
];

await tryExample(1, {
  1: () => searchMine(chunks, "u1", [1, 0], 2),
  2: () => searchMine(chunks, "u2", [1, 0], 2),
  3: () => searchMine(chunks, "u1", [0, 1], 2),
  4: () => searchMine(chunks, "nobody", [1, 0], 5),
});
