/**
 * BACKEND-021: Log Every Request
 * Specification: ./task21.md (in this folder)
 * Run the tests: npm run test:backend:21
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { RequestHandler } from "express";

export interface LogEntry {
  method: string;
  path: string;
  status: number;
}

// ============================================================================
// YOUR CODE: only inside the returned function.
// req.method, req.path and res.statusCode have what you need.
// res.on("finish", () => { ... }) runs the function after the response is sent. next() lets the request go on.
// ============================================================================
export function requestLogger(log: (entry: LogEntry) => void): RequestHandler {
  return (req, res, next) => {
    throw new Error("Not implemented: requestLogger");
  };
}
