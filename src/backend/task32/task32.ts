/**
 * BACKEND-032: Sign Up
 * Specification: ./task32.md (in this folder)
 * Run the tests: npm run test:backend:32
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { randomBytes, scryptSync } from "node:crypto";
import express, { type Express } from "express";
import { Prisma, type PrismaClient } from "../../generated/prisma/client";

// ============================================================================
// EXAMPLE with another table: the shop already has a product with the sku "A1", and sku is @unique.
//
//   const pen = await db.product.create({ data: { sku: "B2", name: "Pen", priceCents: 150, stock: 10 } });
//   console.log(pen.name); // → "Pen"
//
//   try {
//     await db.product.create({ data: { sku: "A1", name: "Book", priceCents: 900, stock: 4 } });
//   } catch (error) {
//     if (error instanceof Prisma.PrismaClientKnownRequestError) console.log(error.code); // → "P2002"
//   }
//
// create saves one row and gives it back. PrismaClientKnownRequestError is the error when the database refuses something.
// ============================================================================

// ============================================================================
// SCHEMA of the table for this task (from prisma/schema.prisma). In the code it is db.user.
//
//   model User {
//     id            String         @id @default(uuid())   // created by itself, you don't pass it
//     email         String         @unique                // a taken email is refused
//     passwordHash  String
//     conversations Conversation[]                        // a link to another table, you don't pass it
//   }
// ============================================================================

// ==================== HELPER: ready, don't change it. You don't write code here. ====================
function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  return `${salt}:${scryptSync(password, salt, 32).toString("hex")}`;
}

// true only for a text that is not empty and not just spaces.
function isFilled(value: unknown): value is string {
  return typeof value === "string" && value.trim() !== "";
}

// db comes from the caller: ./server.ts (npm run dev:backend:32) or the tests in tests/backend/task32.test.ts.
export function createApp(db: PrismaClient): Express {
  const app = express();
  app.use(express.json());

  app.post("/users", async (req, res) => {
    const { email, password } = req.body ?? {};

    if (!isFilled(email) || !isFilled(password)) {
      return res.status(400).send({ error: "email and password are required" });
    }

    try {
      const user = await db.user.create({
        data: { email, passwordHash: hashPassword(password) },
      });
      return res.status(201).send({ email: user.email });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        console.log(error.code); // → P2002
        if (error.code === "P2002") {
          return res.status(409).send({ error: "This email is taken" });
        }
      }
      throw error;
    }
  });

  return app;
}
