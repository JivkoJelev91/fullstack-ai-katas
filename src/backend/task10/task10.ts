/**
 * BACKEND-010: API Keys
 * Specification: ./task10.md (in this folder)
 * Run the tests: npm run test:backend:10
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { createHash } from "node:crypto";

export function findUser(key: string, users: Map<string, string>): string | null {
  throw new Error("Not implemented: findUser");
}
