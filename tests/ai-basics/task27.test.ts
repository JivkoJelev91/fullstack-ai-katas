import { describe, expect, it } from "vitest";
import { answersFrom } from "../../src/ai-basics/task27/answers";
import { compare } from "../../src/ai-basics/task27/task27";

// Tests 1-4 are the examples in task27.md, with the same data. Every test checks only what compare returns.
// npm run test:basics:27 1 runs only test 1; npm run try:basics:27 1 runs the same call without the tests.

const cases = [
  { question: "Capital of France?", expected: "Paris" },
  { question: "Capital of Italy?", expected: "Rome" },
  { question: "Capital of Spain?", expected: "Madrid" },
];

describe("BASIC-027", () => {
  it("1. Example 1: a tie, 2 and 2", async () => {
    const answerA = answersFrom({ "Capital of France?": "Paris", "Capital of Italy?": "It is Rome.", "Capital of Spain?": "Madrid" });
    const answerB = answersFrom({ "Capital of France?": " paris ", "Capital of Italy?": "Rome", "Capital of Spain?": "Barcelona" });
    expect(await compare(cases, answerA, answerB)).toEqual({ a: 2, b: 2, winner: "tie" });
  });

  it("2. Example 2: A wins", async () => {
    const answerA = answersFrom({ "Capital of France?": "Paris", "Capital of Italy?": "Rome", "Capital of Spain?": "Madrid" });
    const answerB = answersFrom({ "Capital of France?": "Lyon" });
    expect(await compare(cases, answerA, answerB)).toEqual({ a: 3, b: 0, winner: "A" });
  });

  it("3. Example 3: B wins, lower case and trim", async () => {
    const answerA = answersFrom({ "Capital of Italy?": "ROME" });
    const answerB = answersFrom({ "Capital of Italy?": "rome", "Capital of Spain?": "  Madrid\n" });
    expect(await compare(cases, answerA, answerB)).toEqual({ a: 1, b: 2, winner: "B" });
  });

  it("4. Example 4: more words is not right", async () => {
    const answerA = answersFrom({ "Capital of France?": "Paris, France" });
    const answerB = answersFrom({ "Capital of France?": "PARIS" });
    expect(await compare([{ question: "Capital of France?", expected: "Paris" }], answerA, answerB)).toEqual({ a: 0, b: 1, winner: "B" });
  });
});
