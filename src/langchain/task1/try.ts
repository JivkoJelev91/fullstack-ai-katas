// Runs your function with one example from task1.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:langchain:1   Example 2: npm run try:langchain:1 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { modelFor } from "./model";
import { makeChain } from "./task1";

await tryExample(1, {
  1: () => makeChain(modelFor("French", "Hello", "Bonjour")).invoke({ language: "French", text: "Hello" }),
  2: () => makeChain(modelFor("German", "Thank you", "Danke")).invoke({ language: "German", text: "Thank you" }),
  3: () => makeChain(modelFor("Italian", "Good night", "Buonanotte")).invoke({ language: "Italian", text: "Good night" }),
});
