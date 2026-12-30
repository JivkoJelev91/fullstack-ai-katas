// Sends the request of one example from task33.md to your app, without the tests. It shows your console.log and OUTPUT, the response of your route.
// Example 1: F5 or npm run try:backend:33   Example 2: npm run try:backend:33 2   (for F5, change the number after tryRequest)
import { createPrismaAccountsDb } from "../../../tests/support/prisma-accounts-db";
import { send } from "../../../tests/support/send";
import { tryRequest } from "../../ai-basics/try-helpers";
import { createApp } from "./task33";

await tryRequest(1, {
  1: async () => {
    const db = await createPrismaAccountsDb({ accounts: { card: 100, holiday: 40, savings: 50 }, locked: "holiday" });
    return send(createApp(db), ["POST", "/transfers", { body: { fromAccount: "card", toAccount: "savings", amount: 30 } }]);
  },
  2: async () => {
    const db = await createPrismaAccountsDb({ accounts: { card: 100, holiday: 40, savings: 50 }, locked: "holiday" });
    return send(createApp(db), ["POST", "/transfers", { body: { fromAccount: "card", toAccount: "holiday", amount: 60 } }]);
  },
  3: async () => {
    const db = await createPrismaAccountsDb({ accounts: { card: 100, holiday: 40, savings: 50 }, locked: "holiday" });
    return send(createApp(db), ["POST", "/transfers", { body: { fromAccount: "holiday", toAccount: "card", amount: 25 } }]);
  },
  4: async () => {
    const db = await createPrismaAccountsDb({ accounts: { card: 100, holiday: 40, savings: 50 }, locked: "holiday" });
    return send(createApp(db), ["POST", "/transfers", { body: { fromAccount: "card", toAccount: "savings", amount: 500 } }]);
  },
});
