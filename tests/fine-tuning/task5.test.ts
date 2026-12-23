import { describe, expect, it } from "vitest";
import { toJsonl } from "../../src/fine-tuning/task5/task5";

// Tests 1-3 are the examples in task5.md, with the same data. Every test checks only what toJsonl returns.
// npm run test:ft:5 1 runs only test 1; npm run try:ft:5 1 runs the same call without the tests.

describe("FT-005", () => {
  it("1. Example 1: two examples → two lines", () => {
    expect(toJsonl("You are a polite support agent.", [
  { question: "Where is my order?", answer: "It arrives tomorrow." },
  { question: "Can I return it?", answer: "Yes, within 30 days." },
])).toEqual([
        `{"messages":[{"role":"system","content":"You are a polite support agent."},{"role":"user","content":"Where is my order?"},{"role":"assistant","content":"It arrives tomorrow."}]}`,
        `{"messages":[{"role":"system","content":"You are a polite support agent."},{"role":"user","content":"Can I return it?"},{"role":"assistant","content":"Yes, within 30 days."}]}`,
      ].join("\n"));
  });

  it("2. Example 2: a new line inside an answer", () => {
    expect(toJsonl("Answer in steps.", [
  { question: "How do I log in?", answer: "1. Open the app\n2. Click Log in" },
  { question: "How do I pay?", answer: "By card." },
])).toEqual([
        `{"messages":[{"role":"system","content":"Answer in steps."},{"role":"user","content":"How do I log in?"},{"role":"assistant","content":"1. Open the app\\n2. Click Log in"}]}`,
        `{"messages":[{"role":"system","content":"Answer in steps."},{"role":"user","content":"How do I pay?"},{"role":"assistant","content":"By card."}]}`,
      ].join("\n"));
  });

  it("3. Example 3: one example, with quotes", () => {
    expect(toJsonl("Say \"hi\" first.", [{ question: "What is \"AI\"?", answer: "hi, it's a model." }])).toEqual([
        `{"messages":[{"role":"system","content":"Say \\"hi\\" first."},{"role":"user","content":"What is \\"AI\\"?"},{"role":"assistant","content":"hi, it's a model."}]}`,
      ].join("\n"));
  });
});
