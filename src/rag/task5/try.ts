// Runs your function with one example from task5.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:rag:5   Example 2: npm run try:rag:5 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { wrongQuotes } from "./task5";

await tryExample(1, {
  1: () => wrongQuotes([{ source: 1, text: "5 days" }], ["Refunds take 5 days.", "Delivery is free."]),
  2: () => wrongQuotes([{ source: 1, text: "9 days" }, { source: 2, text: "free" }], ["Refunds take 5 days.", "Delivery is free."]),
  3: () => wrongQuotes([{ source: 1, text: "free" }], ["Refunds take 5 days.", "Delivery is free."]),
  4: () => wrongQuotes([{ source: 1, text: "refunds" }], ["Refunds take 5 days.", "Delivery is free."]),
  5: () => wrongQuotes([{ source: 1, text: "7 days" }, { source: 2, text: "10 euro" }], ["Refunds take 5 days.", "Delivery is free."]),
});
