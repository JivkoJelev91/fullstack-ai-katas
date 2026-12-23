import { describe, expect, it } from "vitest";
import { findUser } from "../../src/backend/task10/task10";

// Tests 1-6 are the examples in task10.md, with the same data. Every test checks only what findUser returns.
// npm run test:backend:10 1 runs only test 1; npm run try:backend:10 1 runs the same call without the tests.

const ANN = "568c2c0da50f52d63916961af0df1a36620744920d9e1bc907fa844bac54d946"; // the hash of "sk_ann"
const BOB = "8597a84c80bde3dbfd4a5b33f3cfaf2b67a536874ff647f02d760e88d4f409cf"; // the hash of "sk_bob"
const one = () => new Map([[ANN, "ann"]]);
const two = () => new Map([[ANN, "ann"], [BOB, "bob"]]);

describe("BACKEND-010", () => {
  it("1. Example 1: sk_ann", () => {
    expect(findUser("sk_ann", one())).toBe("ann");
  });

  it("2. Example 2: sk_wrong", () => {
    expect(findUser("sk_wrong", one())).toBeNull();
  });

  it("3. Example 3: sk_ANN", () => {
    expect(findUser("sk_ANN", one())).toBeNull();
  });

  it("4. Example 4: the hash itself as the key", () => {
    expect(findUser(ANN, one())).toBeNull();
  });

  it("5. Example 5: sk_bob of two users", () => {
    expect(findUser("sk_bob", two())).toBe("bob");
  });

  it("6. Example 6: a space before sk_ann", () => {
    expect(findUser(" sk_ann", two())).toBeNull();
  });
});
