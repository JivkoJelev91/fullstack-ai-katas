/**
 * EXPRESS-001: Create a Task
 * Specification: ./task1.md (in this folder)
 * Run the tests:  npm run test:express:1
 * Run the server: npm run dev:express:1
 *
 * Keep the exported names and the createApp signature unchanged; the tests depend on them.
 */
import express, { type Express } from "express";

export type TaskPriority = "low" | "medium" | "high";
export type TaskStatus = "todo" | "in_progress" | "done";

export interface Task {
  id: string;
  title: string;
  priority: TaskPriority;
  status: TaskStatus;
  /** ISO 8601 timestamp */
  createdAt: string;
  /** ISO 8601 timestamp */
  updatedAt: string;
}

export function createApp(): Express {
  const app = express();

  app.use(express.json());

  // Storage (no database): key = task id, value = the task.
  //   save: tasks.set(task.id, task)
  const tasks = new Map<string, Task>();

  app.post("/tasks", (_req, _res) => {
    // Use these when you create a task:
    //   id:  randomUUID() from "node:crypto"
    //   now: new Date().toISOString()
    throw new Error("Not implemented: POST /tasks");
  });

  return app;
}
