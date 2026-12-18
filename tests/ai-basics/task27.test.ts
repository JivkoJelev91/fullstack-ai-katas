import { describe, expect, it, vi } from "vitest";
import { compare } from "../../src/ai-basics/task27/task27";

const cases = [
  { question: "Capital of France?", expected: "Paris" },
  { question: "Capital of Italy?", expected: "Rome" },
  { question: "Capital of Spain?", expected: "Madrid" },
];
const fromTable = (answers: Record<string, string>) => vi.fn(async (question: string) => answers[question] ?? "");

describe("BASIC-027", () => {
  it("counts the right answers of both", async () => {
    const answerA = fromTable({ "Capital of France?": "Paris", "Capital of Italy?": "It is Rome.", "Capital of Spain?": "Madrid" });
    const answerB = fromTable({ "Capital of France?": " paris ", "Capital of Italy?": "Rome", "Capital of Spain?": "Barcelona" });
    expect(await compare(cases, answerA, answerB)).toEqual({ a: 2, b: 2, winner: "tie" });
  });

  it("asks every question to both, once each", async () => {
    const answerA = fromTable({});
    const answerB = fromTable({});
    await compare(cases, answerA, answerB);
    const questions = cases.map((c) => [c.question]);
    expect(answerA.mock.calls.sort()).toEqual(questions.sort());
    expect(answerB.mock.calls.sort()).toEqual(questions.sort());
  });

  it("A wins", async () => {
    const right = fromTable({ "Capital of France?": "Paris", "Capital of Italy?": "Rome", "Capital of Spain?": "Madrid" });
    const wrong = fromTable({ "Capital of France?": "Lyon" });
    expect(await compare(cases, right, wrong)).toEqual({ a: 3, b: 0, winner: "A" });
  });

  it("B wins", async () => {
    const one = fromTable({ "Capital of Italy?": "ROME" });
    const two = fromTable({ "Capital of Italy?": "rome", "Capital of Spain?": "  Madrid\n" });
    expect(await compare(cases, one, two)).toEqual({ a: 1, b: 2, winner: "B" });
  });

  it("an answer with more words is not right", async () => {
    const answer = fromTable({ "Capital of France?": "Paris, France" });
    expect(await compare([cases[0]!], answer, answer)).toEqual({ a: 0, b: 0, winner: "tie" });
  });

  it("returns a tie without cases", async () => {
    expect(await compare([], fromTable({}), fromTable({}))).toEqual({ a: 0, b: 0, winner: "tie" });
  });
});
