import { describe, expect, it } from "vitest";
import { verifyToken } from "../../src/backend/task37/task37";

// Tests 1-7 are the examples in task37.md, with the same data. Every test checks only what verifyToken returns.
// npm run test:backend:37 1 runs only test 1; npm run try:backend:37 1 runs the same call without the tests.

describe("BACKEND-037", () => {
  it("1. Example 1: a good token", () => {
    expect(verifyToken("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1MSIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.YGRw0_g4RwwhHHTpgRL2uVH1g2WdAIPnkxIqbysE3F0", "s3cret", 1767225600000)).toEqual({ sub: "u1", email: "ana@example.com", iat: 1767225600, exp: 1767229200 });
  });

  it("2. Example 2: another secret", () => {
    expect(verifyToken("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1MSIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.YGRw0_g4RwwhHHTpgRL2uVH1g2WdAIPnkxIqbysE3F0", "another-secret", 1767225600000)).toEqual(null);
  });

  it("3. Example 3: a changed payload", () => {
    expect(verifyToken("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhZG1pbiIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.YGRw0_g4RwwhHHTpgRL2uVH1g2WdAIPnkxIqbysE3F0", "s3cret", 1767225600000)).toEqual(null);
  });

  it("4. Example 4: one second before exp", () => {
    expect(verifyToken("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1MSIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.YGRw0_g4RwwhHHTpgRL2uVH1g2WdAIPnkxIqbysE3F0", "s3cret", 1767229199000)).toEqual({ sub: "u1", email: "ana@example.com", iat: 1767225600, exp: 1767229200 });
  });

  it("5. Example 5: exactly at exp", () => {
    expect(verifyToken("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1MSIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.YGRw0_g4RwwhHHTpgRL2uVH1g2WdAIPnkxIqbysE3F0", "s3cret", 1767229200000)).toEqual(null);
  });

  it("6. Example 6: a cut signature", () => {
    expect(verifyToken("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1MSIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.YGRw", "s3cret", 1767225600000)).toEqual(null);
  });

  it("7. Example 7: not a token", () => {
    expect(verifyToken("abc", "s3cret", 1767225600000)).toEqual(null);
  });
});
