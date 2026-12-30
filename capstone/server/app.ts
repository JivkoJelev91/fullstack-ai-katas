import express, { type ErrorRequestHandler, type Express } from "express";
import fs from "node:fs";
import path from "node:path";
import { conversationRoutes } from "./conversations";
import type { PrismaClient } from "./generated/prisma/client";

export function createApp(db: PrismaClient): Express {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  // One file with routes for every part of the app. The next ones go here.
  app.use("/api/conversations", conversationRoutes(db));

  app.use("/api", (_req, res) => {
    res.status(404).json({ error: "Not found" });
  });

  // Online the same server also gives the screen ("npm run build" makes dist/). On your computer Vite does it.
  const screen = path.resolve("dist");
  if (fs.existsSync(screen)) {
    app.use(express.static(screen));
    app.use((_req, res) => res.sendFile(path.join(screen, "index.html")));
  }

  app.use(onError);
  return app;
}

// Every error has the same shape: { error }. The details stay in the log of the server.
const onError: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.status >= 400 && error.status < 500) {
    res.status(error.status).json({ error: "Bad request" });
    return;
  }
  console.error(error);
  res.status(500).json({ error: "Something went wrong" });
};
