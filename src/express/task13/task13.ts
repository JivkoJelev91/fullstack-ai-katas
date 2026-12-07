/**
 * EXPRESS-013: Edit a Note
 * Specification: ./task13.md (in this folder)
 * Run the tests:  npm run test:express:13
 * Run the server: npm run dev:express:13
 *
 * Keep the exported names and the createApp signature unchanged; the tests depend on them.
 */
import express, { type Express } from "express";
import z from "zod";

export type Role = "member" | "admin";

export interface AuthUser {
  id: string;
  role: Role;
}

export interface Note {
  id: string;
  ownerId: string;
  title: string;
  body: string;
  visibility: "private" | "team";
  /** ISO 8601 timestamp */
  createdAt: string;
  /** ISO 8601 timestamp */
  updatedAt: string;
}

const NoteSchema = z.object({
  title: z.string().trim().min(1).max(200).optional(),
  body: z.string().max(10000).optional(),
  visibility: z.enum(["private" , "team"]).optional(),
});

/** The logged-in users, by token. */
export const USERS: Record<string, AuthUser> = {
  "token-alice": { id: "u-alice", role: "member" },
  "token-bob": { id: "u-bob", role: "member" },
  "token-root": { id: "u-root", role: "admin" },
};

// initialNotes comes from the caller: ./server.ts (npm run dev:express:13) or the tests in tests/express/task13.test.ts.
export function createApp(initialNotes: Note[] = []): Express {
  const app = express();
  app.use(express.json()); // parses a JSON request body into req.body

  // All notes are here.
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

  app.patch("/notes/:id", (req, res) => {
    const currentNote = notes.find((note) => note.id === req.params.id);
    if (!currentNote) return res.status(404).send({ error: "Note not found" });

    const result = NoteSchema.safeParse(req.body);
    if (!result.success) return res.status(400).send({ error: "Invalid input" });

    // A field that was not sent keeps its old value.
    const { title = currentNote.title, body = currentNote.body, visibility = currentNote.visibility } = result.data;
    currentNote.title = title;
    currentNote.body = body;
    currentNote.visibility = visibility;
    currentNote.updatedAt = new Date().toISOString();
    return res.send(currentNote);
  });

  return app;
}
