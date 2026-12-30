/**
 * BACKEND-033: Move Money Between Two Accounts
 * Specification: ./task33.md (in this folder)
 * Run the tests: npm run test:backend:33
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import express, { type Express } from "express";
import type { PrismaClient } from "../../generated/prisma/client";

// ============================================================================
// EXAMPLE with other tables: a customer buys a pen. One pen less in the shop and one new order, both or neither.
//
//   await db.$transaction([
//     db.product.update({ where: { sku: "PEN" }, data: { stock: { decrement: 1 } } }),
//     db.order.create({ data: { customerId: 1, totalCents: 150 } }),
//   ]);
//
// update changes a row that is already there (the pen). create adds a new row (the order). A transaction can have any of them.
// $transaction gets an array of queries, without await in front of each one, and runs them in order.
// If the database refuses one of them, all are undone and $transaction throws an error.
// { decrement: 1 } takes 1 from the number in the column, { increment: 1 } adds 1.
// ============================================================================

// ============================================================================
// SCHEMA of the table for this task (from prisma/schema.prisma). In the code it is db.account.
//
//   model Account {
//     name    String @id   // "card", "savings"...
//     balance Int          // the database refuses a balance below 0
//   }
// ============================================================================

// db comes from the caller: ./server.ts (npm run dev:backend:33) or the tests in tests/backend/task33.test.ts.
export function createApp(db: PrismaClient): Express {
  const app = express();
  app.use(express.json());

  // HELPER: ready, don't change it. await readAccounts() gives what is in the database now, like { card: 70, savings: 80 }.
  async function readAccounts(): Promise<Record<string, number>> {
    const rows = await db.account.findMany({ orderBy: { name: "asc" } });
    return Object.fromEntries(rows.map((row) => [row.name, row.balance]));
  }

  app.post("/transfers", async (req, res) => {
    // Ready: the names of the two accounts and how much to move.
    const { fromAccount, toAccount, amount } = req.body as { fromAccount: string; toAccount: string; amount: number };
    if (!Number.isInteger(amount) || amount <= 0) {
      res.status(400).json({ error: "amount must be a whole number above 0" });
      return;
    }

    try {
      await db.$transaction([
        db.account.update({ where: { name: fromAccount }, data: { balance: { decrement: amount } } }),
        db.account.update({ where: { name: toAccount }, data: { balance: { increment: amount } } }),
      ]);
      return res.status(201).send({
        accounts: await readAccounts()
      })
    } catch {
      return res.status(409).send({
        "error": "Transfer failed",
        accounts: await readAccounts()
      })
    }
  });

  return app;
}