import { describe, expect, it } from "vitest";
import { createApp } from "../../src/backend/task33/task33";
import { accountsDbOfTest } from "../support/prisma-accounts-db";
import { send } from "../support/send";

// Tests 1-4 are the examples in task33.md, with the same data. Every test checks only the response.
// npm run test:backend:33 1 runs only test 1; npm run try:backend:33 1 sends the same request without the tests.

describe("BACKEND-033", () => {
  it("1. Example 1: 30 from the card to the savings → 201, both balances change", async () => {
    const db = await accountsDbOfTest({ accounts: { card: 100, holiday: 40, savings: 50 }, locked: "holiday" });
    const response = await send(createApp(db), ["POST", "/transfers", { body: { fromAccount: "card", toAccount: "savings", amount: 30 } }]);
    expect(response).toEqual({ status: 201, body: { accounts: { card: 70, holiday: 40, savings: 80 } } });
  }, 20_000);

  it("2. Example 2: the account that gets the money is locked → 409, the card keeps its 100", async () => {
    const db = await accountsDbOfTest({ accounts: { card: 100, holiday: 40, savings: 50 }, locked: "holiday" });
    const response = await send(createApp(db), ["POST", "/transfers", { body: { fromAccount: "card", toAccount: "holiday", amount: 60 } }]);
    expect(response).toEqual({ status: 409, body: { error: expect.any(String), accounts: { card: 100, holiday: 40, savings: 50 } } });
  }, 20_000);

  it("3. Example 3: the account that gives the money is locked → 409, the card gets nothing", async () => {
    const db = await accountsDbOfTest({ accounts: { card: 100, holiday: 40, savings: 50 }, locked: "holiday" });
    const response = await send(createApp(db), ["POST", "/transfers", { body: { fromAccount: "holiday", toAccount: "card", amount: 25 } }]);
    expect(response).toEqual({ status: 409, body: { error: expect.any(String), accounts: { card: 100, holiday: 40, savings: 50 } } });
  }, 20_000);

  it("4. Example 4: not enough money in the card → 409, the savings get nothing", async () => {
    const db = await accountsDbOfTest({ accounts: { card: 100, holiday: 40, savings: 50 }, locked: "holiday" });
    const response = await send(createApp(db), ["POST", "/transfers", { body: { fromAccount: "card", toAccount: "savings", amount: 500 } }]);
    expect(response).toEqual({ status: 409, body: { error: expect.any(String), accounts: { card: 100, holiday: 40, savings: 50 } } });
  }, 20_000);
});
