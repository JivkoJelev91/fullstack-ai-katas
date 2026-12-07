/**
 * EXPRESS-015: Who Can Edit a Note
 * Specification: ./task15.md (in this folder)
 * Run the tests: npm run test:express:15
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import express, { type Express } from "express";

export type Role = "member" | "admin";

export interface AuthUser {
  id: string;
  role: Role;
}

export type Visibility = "private" | "team";

export interface Note {
  id: string;
  ownerId: string;
  title: string;
  body: string;
  visibility: Visibility;
  /** ISO 8601 timestamp */
  createdAt: string;
  /** ISO 8601 timestamp */
  updatedAt: string;
}

/** The logged-in users, by token. */
export const USERS: Record<string, AuthUser> = {
  "token-alice": { id: "u-alice", role: "member" },
  "token-bob": { id: "u-bob", role: "member" },
  "token-root": { id: "u-root", role: "admin" },
};

/** You wrote this in EXPRESS-012. */
export const canSee = (user: AuthUser, note: Note) =>
  note.ownerId === user.id || note.visibility === "team" || user.role === "admin";

export function editStatus(user: AuthUser, note: Note): 200 | 403 | 404 {
  if (!canSee(user, note)) return 404;
  if (note.ownerId !== user.id && user.role !== "admin") return 403;
  return 200;
}

export function createApp(initialNotes: Note[] = []): Express {
  const app = express();
  app.use(express.json()); // parses a JSON request body into req.body

  // Storage (no database), filled with initialNotes, in the order they were added.
  // initialNotes comes from the caller: sampleNotes in ./server.ts (npm run dev:express:15),
  // The tests don't call createApp: they give the notes straight to editStatus.
  const notes: Note[] = [...initialNotes];

  // Login: already done for you (you built it in EXPRESS-010).
  // Every route below needs "Authorization: Bearer <token>".
  // In a handler, the logged-in user is: const user = res.locals.user as AuthUser;
  app.use((req, res, next) => {
    const [scheme, token] = (req.headers.authorization ?? "").split(" ");
    const user = scheme === "Bearer" && token ? USERS[token] : undefined;
    if (!user) {
      res.status(401).json({ error: "Not logged in" });
      return;
    }
    res.locals.user = user;
    next();
  });

  // Already done: it uses your editStatus.
  app.patch("/notes/:id", (req, res) => {
    const note = notes.find((n) => n.id === req.params.id);
    const status = note ? editStatus(res.locals.user as AuthUser, note) : 404;
    if (!note || status !== 200) {
      res.status(status).json({ error: status === 403 ? "Not your note" : "Note not found" });
      return;
    }
    note.title = req.body.title;
    res.json(note);
  });

  return app;
}
