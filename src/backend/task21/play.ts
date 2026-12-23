// Sends the requests of an example to an app with your logger and returns everything log got (used by try.ts, server.ts and the tests).
// You don't change this file.
import express from "express";
import request from "supertest";
import { requestLogger, type LogEntry } from "./task21";

/** The routes of the examples: GET /hello → 200, POST /notes → 201, DELETE /notes → 403. Any other route → 404 (Express). */
export function exampleApp(log: (entry: LogEntry) => void) {
  const app = express();
  app.use(requestLogger(log));
  app.get("/hello", (_req, res) => void res.json({ hello: "world" }));
  app.post("/notes", (_req, res) => void res.status(201).json({ saved: true }));
  app.delete("/notes", (_req, res) => void res.status(403).json({ error: "not allowed" }));
  return app;
}

export async function logsOf(requests: Array<[method: "GET" | "POST" | "DELETE", path: string]>): Promise<LogEntry[]> {
  const logs: LogEntry[] = [];
  const app = exampleApp((entry) => logs.push(entry));
  for (const [method, path] of requests) {
    const sending = method === "GET" ? request(app).get(path) : method === "POST" ? request(app).post(path) : request(app).delete(path);
    await sending.timeout(2000).catch(() => logs.push({ method, path, status: -1, note: "no response in 2 seconds: did you call next()?" } as LogEntry));
  }
  await new Promise((resolve) => setImmediate(resolve));
  return logs;
}
