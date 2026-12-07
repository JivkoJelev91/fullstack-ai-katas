/**
 * EXPRESS-016: Delete a Note
 * Specification: ./task16.md (in this folder)
 * Run the tests: npm run test:express:16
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

/** You wrote this in EXPRESS-015. */
export function editStatus(user: AuthUser, note: Note): 200 | 403 | 404 {
  if (note.ownerId === user.id || user.role === "admin") return 200;
  return note.visibility === "team" ? 403 : 404;
}

export function createApp(initialNotes: Note[] = []): Express {
  const app = express();
  app.use(express.json()); // parses a JSON request body into req.body

  // Storage (no database), filled with initialNotes, in the order they were added.
  // initialNotes comes from the caller: sampleNotes in ./server.ts (npm run dev:express:16),
  // or the notes each test makes in tests/express/task16.test.ts.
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

  app.delete("/notes/:id", (req, res) => {
    const note = notes.find(note => note.id ===  req.params.id);
    if(!note) return res.status(404).send({'error': 'Note not found'});
    const status = editStatus(res.locals.user as AuthUser, note);
    if (status !== 200) {
      res
        .status(status)
        .json({ error: status === 403 ? "Not your note" : "Note not found" });
      return;
    }

    const index = notes.findIndex(n => n.id === note.id);
    notes.splice(index, 1);
    
    return res.status(204).send();

  });

  return app;
}
