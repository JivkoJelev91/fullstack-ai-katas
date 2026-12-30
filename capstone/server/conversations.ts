// THE EXAMPLE: one finished part, from the screen to the database. The next parts follow the same shape.
//   web/Conversations.tsx → web/api.ts → this file → the table Conversation in prisma/schema.prisma
import { Router } from "express";
import { z } from "zod";
import type { PrismaClient } from "./generated/prisma/client";

const NewConversation = z.object({ title: z.string().trim().min(1).max(100) });

export function conversationRoutes(db: PrismaClient): Router {
  const router = Router();

  router.get("/", async (_req, res) => {
    const data = await db.conversation.findMany({ orderBy: { id: "desc" } });
    res.json({ data });
  });

  router.post("/", async (req, res) => {
    const body = NewConversation.safeParse(req.body);
    if (!body.success) {
      res.status(400).json({ error: "The title must be 1 to 100 characters" });
      return;
    }
    const conversation = await db.conversation.create({ data: body.data });
    res.status(201).json(conversation);
  });

  return router;
}
