// Runs your function with one example from task6.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:ai:6   Example 2: npm run try:ai:6 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { splitForReview, type Field } from "./task6";

const fields: Record<string, Field> = {
  invoice: { value: "INV-7", confidence: 0.95 },
  total: { value: "120.50", confidence: 0.6 },
  dueDate: { value: null, confidence: 0 },
};

await tryExample(1, {
  1: () => splitForReview(fields, 0.8),
  2: () => splitForReview({ total: { value: "99", confidence: 0.8 } }, 0.8),
  3: () => splitForReview({ name: { value: "  ", confidence: 0.9 } }, 0.8),
  4: () => splitForReview({}, 0.8),
  5: () => splitForReview({ invoice: { value: "INV-7", confidence: 0.95 }, total: { value: "120.50", confidence: 0.9 } }, 0.8),
});
