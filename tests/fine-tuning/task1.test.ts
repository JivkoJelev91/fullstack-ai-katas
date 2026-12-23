import { describe, expect, it } from "vitest";
import { recommend } from "../../src/fine-tuning/task1/task1";

// Tests 1-6 are the examples in task1.md, with the same data. Every test checks only what recommend returns.
// npm run test:ft:1 1 runs only test 1; npm run try:ft:1 1 runs the same call without the tests.

describe("FT-001", () => {
  it("1. Example 1: factsChange true, ownStyle true, examples 500 → both", () => {
    expect(recommend({ factsChange: true, ownStyle: true, examples: 500 })).toEqual("both");
  });

  it("2. Example 2: factsChange true, ownStyle false, examples 40 → rag", () => {
    expect(recommend({ factsChange: true, ownStyle: false, examples: 40 })).toEqual("rag");
  });

  it("3. Example 3: factsChange false, ownStyle true, examples 800 → fine-tuning", () => {
    expect(recommend({ factsChange: false, ownStyle: true, examples: 800 })).toEqual("fine-tuning");
  });

  it("4. Example 4: factsChange false, ownStyle true, examples 499 → prompting", () => {
    expect(recommend({ factsChange: false, ownStyle: true, examples: 499 })).toEqual("prompting");
  });

  it("5. Example 5: factsChange false, ownStyle false, examples 5000 → prompting", () => {
    expect(recommend({ factsChange: false, ownStyle: false, examples: 5000 })).toEqual("prompting");
  });

  it("6. Example 6: factsChange true, ownStyle true, examples 120 → rag", () => {
    expect(recommend({ factsChange: true, ownStyle: true, examples: 120 })).toEqual("rag");
  });
});
