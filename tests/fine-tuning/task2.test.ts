import { describe, expect, it } from "vitest";
import { cleanExamples } from "../../src/fine-tuning/task2/task2";

// Tests 1-4 are the examples in task2.md, with the same data. Every test checks only what cleanExamples returns.
// npm run test:ft:2 1 runs only test 1; npm run try:ft:2 1 runs the same call without the tests.

describe("FT-002", () => {
  it("1. Example 1: one broken line, one repeated question", () => {
    expect(cleanExamples([
      '{"question":"Hi","answer":"Hello"}',
      '{not json',
      '{"question":"Hi","answer":"Hey"}',
      '{"question":"Bye","answer":"See you"}',
    ].join("\n"))).toEqual([ { question: "Hi", answer: "Hello" }, { question: "Bye", answer: "See you" } ]);
  });

  it("2. Example 2: two good lines", () => {
    expect(cleanExamples([
      '{"question":"Open on Sunday?","answer":"No"}',
      '{"question":"Do you ship?","answer":"Yes"}',
    ].join("\n"))).toEqual([ { question: "Open on Sunday?", answer: "No" }, { question: "Do you ship?", answer: "Yes" } ]);
  });

  it("3. Example 3: only broken lines", () => {
    expect(cleanExamples([
      '{',
      'hello',
      '{"question"',
    ].join("\n"))).toEqual([]);
  });

  it("4. Example 4: the same question three times, broken lines at both ends", () => {
    expect(cleanExamples([
      'oops',
      '{"question":"Price?","answer":"5 euros"}',
      '{"question":"Price?","answer":"6 euros"}',
      '{"question":"Price?","answer":"7 euros"}',
      '{',
    ].join("\n"))).toEqual([ { question: "Price?", answer: "5 euros" } ]);
  });
});
