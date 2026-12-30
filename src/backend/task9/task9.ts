/**
 * BACKEND-009: User Isolation
 * Specification: ./task9.md (in this folder)
 * Run the tests: npm run test:backend:9
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import express, { type Express } from "express";

export interface Conversation {
  id: string;
  userId: string;
  title: string;
}

export function findMine(conversations: Conversation[], id: string, userId: string): Conversation | undefined {
  return conversations.find(conv => conv.id === id && conv.userId === userId);
}

// Everything below is done.
// initialConversations comes from the caller: ./server.ts (npm run dev:backend:9) or the tests in tests/backend/task9.test.ts.
export function createApp(initialConversations: Conversation[] = []): Express {
  const app = express();
  app.use(express.json());

  // Stand-in for authentication (BACKEND-007): the caller's user id comes from the x-user-id header.
  app.use((req, res, next) => {
    const userId = req.header("x-user-id");
    if (!userId) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }
    res.locals.userId = userId;
    next();
  });

  const conversations = [...initialConversations];

  app.get("/conversations/:id", (req, res) => {
    const conversation = findMine(conversations, req.params.id, res.locals.userId);
    if (!conversation) {
      res.status(404).json({ error: "Conversation not found" });
      return;
    }
    res.json(conversation);
  });

  return app;
}
