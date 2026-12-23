import { describe, expect, it } from "vitest";
import { signToken, verifyToken } from "../../src/backend/task8/task8";

// Tests 1-9 are the examples in task8.md, with the same data. Every test checks only what the function returns.
// npm run test:backend:8 1 runs only test 1; npm run try:backend:8 1 runs the same call without the tests.

const T1 = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1MSIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.YGRw0_g4RwwhHHTpgRL2uVH1g2WdAIPnkxIqbysE3F0";
const FORGED = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhZG1pbiIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.YGRw0_g4RwwhHHTpgRL2uVH1g2WdAIPnkxIqbysE3F0";
const NONE = "eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJzdWIiOiJhZG1pbiIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.CprpeHnmgKmjJyDNs0f1wWauAoihY7tOg-93XdVQ2Ms";

describe("BACKEND-008", () => {
  it("1. Example 1: signToken", () => {
    expect(signToken({ sub: "u1", email: "ana@example.com" }, "s3cret", { expiresInSeconds: 3600, now: 1767225600000 })).toBe(T1);
  });

  it("2. Example 2: the right secret", () => {
    expect(verifyToken(T1, "s3cret", 1767225600000)).toEqual({ sub: "u1", email: "ana@example.com", iat: 1767225600, exp: 1767229200 });
  });

  it("3. Example 3: another secret", () => {
    expect(verifyToken(T1, "another-secret", 1767225600000)).toBeNull();
  });

  it("4. Example 4: exactly at exp", () => {
    expect(verifyToken(T1, "s3cret", 1767229200000)).toBeNull();
  });

  it("5. Example 5: one second before exp", () => {
    expect(verifyToken(T1, "s3cret", 1767229199000)).toEqual({ sub: "u1", email: "ana@example.com", iat: 1767225600, exp: 1767229200 });
  });

  it("6. Example 6: a changed payload", () => {
    expect(verifyToken(FORGED, "s3cret", 1767225600000)).toBeNull();
  });

  it("7. Example 7: alg \"none\"", () => {
    expect(verifyToken(NONE, "s3cret", 1767225600000)).toBeNull();
  });

  it("8. Example 8: \"a.b.c\"", () => {
    expect(verifyToken("a.b.c", "s3cret", 1767225600000)).toBeNull();
  });

  it("9. Example 9: \"abc\"", () => {
    expect(verifyToken("abc", "s3cret", 1767225600000)).toBeNull();
  });
});
