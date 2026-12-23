// Runs your function with one example from task9.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:interview:9   Example 2: npm run try:interview:9 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { bill } from "./task9";

await tryExample(1, {
  1: () => bill([
  { id: "u1", name: "Ana", freeTokens: 0 },
  { id: "u2", name: "Boris", freeTokens: 0 },
  { id: "u3", name: "Vera", freeTokens: 0 },
], [
  { id: "small", price: 1 },
  { id: "big", price: 10 },
], [
  { id: "r1", userId: "u1", modelId: "small", tokens: 3 },
  { id: "r2", userId: "u1", modelId: "big", tokens: 4 },
  { id: "r3", userId: "u2", modelId: "small", tokens: 7 },
]),
  2: () => bill([
  { id: "u1", name: "Ana", freeTokens: 0 },
  { id: "u2", name: "Boris", freeTokens: 0 },
], [
  { id: "small", price: 1 },
  { id: "big", price: 10 },
], [
  { id: "r1", userId: "u1", modelId: "big", tokens: 2 },
  { id: "r2", userId: "u2", modelId: "small", tokens: 9 },
  { id: "r1", userId: "u1", modelId: "big", tokens: 2 },
  { id: "r3", userId: "u1", modelId: "big", tokens: 2 },
]),
  3: () => bill([
  { id: "u1", name: "Ana", freeTokens: 5 },
  { id: "u2", name: "Boris", freeTokens: 2 },
], [
  { id: "small", price: 1 },
  { id: "big", price: 10 },
], [
  { id: "r1", userId: "u1", modelId: "small", tokens: 3 },
  { id: "r2", userId: "u1", modelId: "big", tokens: 4 },
  { id: "r3", userId: "u2", modelId: "small", tokens: 8 },
]),
  4: () => bill([
  { id: "u1", name: "Ana", freeTokens: 6 },
  { id: "u2", name: "Boris", freeTokens: 100 },
], [
  { id: "small", price: 1 },
  { id: "big", price: 10 },
], [
  { id: "r1", userId: "u1", modelId: "small", tokens: 4 },
  { id: "r1", userId: "u1", modelId: "small", tokens: 4 },
  { id: "r2", userId: "u2", modelId: "big", tokens: 5 },
  { id: "r3", userId: "u1", modelId: "big", tokens: 3 },
]),
});
