import { describe, expect, it } from "vitest";
import { documentsByUser } from "../../src/ai-basics/task10/task10";

// Tests 1-4 are the examples in task10.md, with the same data. Every test checks only what documentsByUser returns.
// npm run test:basics:10 1 runs only test 1; npm run try:basics:10 1 runs the same call without the tests.

const users = [{ id: "u1" }, { id: "u2" }, { id: "u3" }];
const documents = [
  { id: "d1", title: "Prices" },
  { id: "d2", title: "Salaries" },
];

describe("BASIC-010", () => {
  it("1. Example 1: u1 → d1, u2 → d1, u1 → d2", () => {
    const access = [
      { userId: "u1", documentId: "d1" },
      { userId: "u2", documentId: "d1" },
      { userId: "u1", documentId: "d2" },
    ];
    expect(documentsByUser(users, documents, access)).toEqual({ u1: ["Prices", "Salaries"], u2: ["Prices"], u3: [] });
  });

  it("2. Example 2: u1 → d2, u1 → d1", () => {
    const access = [
      { userId: "u1", documentId: "d2" },
      { userId: "u1", documentId: "d1" },
    ];
    expect(documentsByUser(users, documents, access)).toEqual({ u1: ["Salaries", "Prices"], u2: [], u3: [] });
  });

  it("3. Example 3: access = [] → every user has []", () => {
    expect(documentsByUser(users, documents, [])).toEqual({ u1: [], u2: [], u3: [] });
  });

  it("4. Example 4: users = [] → {}", () => {
    expect(documentsByUser([], documents, [])).toEqual({});
  });
});
