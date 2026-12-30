import { describe, expect, it } from "vitest";
import { signToken } from "../../src/backend/task8/task8";

// Tests 1-3 are the examples in task8.md, with the same data. Every test checks only what signToken returns.
// npm run test:backend:8 1 runs only test 1; npm run try:backend:8 1 runs the same call without the tests.

describe("BACKEND-008", () => {
  it("1. Example 1: Ana, one hour", () => {
    expect(signToken({ sub: "u1", email: "ana@example.com" }, "s3cret", 3600, 1767225600000)).toBe(
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1MSIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.YGRw0_g4RwwhHHTpgRL2uVH1g2WdAIPnkxIqbysE3F0",
    );
  });

  it("2. Example 2: Bob, 15 minutes, now is not a whole second", () => {
    expect(signToken({ sub: "u2", email: "bob@example.com" }, "s3cret", 900, 1767225600999)).toBe(
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1MiIsImVtYWlsIjoiYm9iQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjY1MDB9.7m-6ukY1wV156JjLP_B6H71uNPYsOnsKidVUvsJq_go",
    );
  });

  it("3. Example 3: another secret", () => {
    expect(signToken({ sub: "u1", email: "ana@example.com" }, "another-secret", 3600, 1767225600000)).toBe(
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1MSIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.qKdCNEfRChFvwCeh7edXaxw443KTfYaaELedg1uf6Ak",
    );
  });
});
