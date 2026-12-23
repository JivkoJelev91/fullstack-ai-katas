// Runs your function with one example from task2.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:interview:2   Example 2: npm run try:interview:2 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { amountToPay } from "./task2";

await tryExample(1, {
  1: () => amountToPay([
  { customer: "Ana", total: 100 },
  { customer: "Boris", total: 50 },
], [
  { id: "d1", percent: 10 },
  { id: "d2", percent: 20 },
], [
  { customer: "Ana", discountId: "d1" },
  { customer: "Ana", discountId: "d2" },
]),
  2: () => amountToPay([
  { customer: "Ana", total: 200 },
  { customer: "Boris", total: 60 },
], [
  { id: "d1", percent: 10 },
  { id: "d2", percent: 20 },
], [
  { customer: "Ana", discountId: "d2" },
  { customer: "Boris", discountId: "d1" },
  { customer: "Ana", discountId: "d1" },
]),
  3: () => amountToPay([
  { customer: "Vera", total: 40 },
  { customer: "Ana", total: 300 },
  { customer: "Vera", total: 80 },
], [
  { id: "spring", percent: 25 },
  { id: "club", percent: 5 },
  { id: "vip", percent: 50 },
], [
  { customer: "Vera", discountId: "club" },
  { customer: "Vera", discountId: "spring" },
  { customer: "Ana", discountId: "vip" },
]),
});
