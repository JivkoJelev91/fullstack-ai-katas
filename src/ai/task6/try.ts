// Runs your function with Example 1 from task6.md, without the tests. Only your console.log is shown.
// Run it: npm run try:ai:6   (change the data below to try other cases)
import { tryIt } from "../../ai-basics/try-helpers";
import { splitForReview, type Field } from "./task6";

const fields: Record<string, Field> = {
  invoice: { value: "INV-7", confidence: 0.95 },
  total: { value: "120.50", confidence: 0.6 },
  dueDate: { value: null, confidence: 0 },
};

await tryIt(() => splitForReview(fields, 0.8));
