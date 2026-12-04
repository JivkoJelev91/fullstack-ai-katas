import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { findUser } from "../../src/backend/task10/task10";

const users = new Map([[createHash("sha256").update("sk_ann").digest("hex"), "ann"]]);

describe("BACKEND-010", () => {
  it.each([
    ["sk_ann", "ann"],
    ["sk_wrong", null],
  ])("%s → %s", (key, expected) => {
    expect(findUser(key, users)).toBe(expected);
  });

  it.each([
    ["sk_ANN", null],
    ["", null],
    [" sk_ann", null],
    [[...users.keys()][0]!, null],
  ])("the key %j → %s", (key, expected) => {
    expect(findUser(key, users)).toBe(expected);
  });

  it("finds the right one of two users", () => {
    const two = new Map([...users, [createHash("sha256").update("sk_bob").digest("hex"), "bob"]]);
    expect([findUser("sk_bob", two), findUser("sk_ann", two)]).toEqual(["bob", "ann"]);
  });
});
