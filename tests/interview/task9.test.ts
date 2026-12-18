import { describe, expect, it } from "vitest";
import { bill } from "../../src/interview/task9/task9";

const models = [
  { id: "claude-haiku-5-5", price: 1 },
  { id: "claude-opus-5-5", price: 10 },
];
const ana = { id: "u1", name: "Ana", freeTokens: 0 };
const boris = { id: "u2", name: "Boris", freeTokens: 0 };
const request = (id: string, userId: string, modelId: string, tokens: number) => ({ id, userId, modelId, tokens });

describe("INT-009", () => {
  it("part 1: adds the cost of every request", () => {
    const requests = [request("r1", "u1", "claude-haiku-5-5", 3), request("r2", "u1", "claude-opus-5-5", 4), request("r3", "u2", "claude-haiku-5-5", 7)];
    expect(bill([ana, boris], models, requests)).toEqual([{ name: "Ana", total: 43 }, { name: "Boris", total: 7 }]);
  });

  it("part 1: a user without requests pays 0", () => {
    expect(bill([ana], models, [])).toEqual([{ name: "Ana", total: 0 }]);
  });

  it("part 2: counts the same request once", () => {
    const requests = [request("r1", "u1", "claude-opus-5-5", 4), request("r1", "u1", "claude-opus-5-5", 4), request("r2", "u1", "claude-opus-5-5", 4)];
    expect(bill([ana], models, requests)).toEqual([{ name: "Ana", total: 80 }]);
  });

  it("part 3: the first tokens are free", () => {
    const requests = [request("r1", "u1", "claude-haiku-5-5", 3), request("r2", "u1", "claude-opus-5-5", 4), request("r2", "u1", "claude-opus-5-5", 4), request("r3", "u2", "claude-haiku-5-5", 7)];
    expect(bill([{ ...ana, freeTokens: 5 }, boris], models, requests)).toEqual([{ name: "Ana", total: 20 }, { name: "Boris", total: 7 }]);
  });

  it("part 3: never pays less than 0", () => {
    expect(bill([{ ...ana, freeTokens: 100 }], models, [request("r1", "u1", "claude-opus-5-5", 4)])).toEqual([{ name: "Ana", total: 0 }]);
  });

  it("part 2: the same id of two users' requests in a row counts once for each id", () => {
    const requests = [request("r1", "u1", "claude-haiku-5-5", 1), request("r2", "u2", "claude-haiku-5-5", 2), request("r1", "u1", "claude-haiku-5-5", 1), request("r2", "u2", "claude-haiku-5-5", 2)];
    expect(bill([ana, boris], models, requests)).toEqual([{ name: "Ana", total: 1 }, { name: "Boris", total: 2 }]);
  });

  it("part 3: free tokens are for every user separately", () => {
    const requests = [request("r1", "u1", "claude-haiku-5-5", 5), request("r2", "u2", "claude-haiku-5-5", 5)];
    expect(bill([{ ...ana, freeTokens: 2 }, { ...boris, freeTokens: 4 }], models, requests)).toEqual([{ name: "Ana", total: 3 }, { name: "Boris", total: 1 }]);
  });
});
