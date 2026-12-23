import { describe, expect, it } from "vitest";
import { modelFor } from "../../src/langchain/task1/model";
import { makeChain } from "../../src/langchain/task1/task1";

// Tests 1-3 are the examples in task1.md, with the same data. Every test checks only what the chain returns.
// npm run test:langchain:1 1 runs only test 1; npm run try:langchain:1 1 runs the same call without the tests.

describe("LC-001", () => {
  it("1. Example 1: French, Hello → Bonjour", async () => {
    expect(await makeChain(modelFor("French", "Hello", "Bonjour")).invoke({ language: "French", text: "Hello" })).toEqual("Bonjour");
  }, 20_000);

  it("2. Example 2: German, Thank you → Danke", async () => {
    expect(await makeChain(modelFor("German", "Thank you", "Danke")).invoke({ language: "German", text: "Thank you" })).toEqual("Danke");
  }, 20_000);

  it("3. Example 3: Italian, Good night → Buonanotte", async () => {
    expect(await makeChain(modelFor("Italian", "Good night", "Buonanotte")).invoke({ language: "Italian", text: "Good night" })).toEqual("Buonanotte");
  }, 20_000);
});
