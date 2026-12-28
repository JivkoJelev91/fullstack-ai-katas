import { PGlite } from "@electric-sql/pglite";
import { PrismaPGlite } from "pglite-prisma-adapter";
import { PrismaClient } from "../../src/generated/prisma/client";

// The tables of the models Conversation and Message in prisma/schema.prisma.
const TABLES = `
  CREATE TABLE "Conversation" ("id" SERIAL PRIMARY KEY, "userId" TEXT NOT NULL, "title" TEXT NOT NULL);
  CREATE TABLE "Message" ("id" SERIAL PRIMARY KEY, "content" TEXT NOT NULL,
    "conversationId" INTEGER NOT NULL REFERENCES "Conversation"("id") ON DELETE CASCADE ON UPDATE CASCADE);
`;

/** A Prisma client on a fresh in-memory PostgreSQL with these conversations. No database to install or start. */
export async function createPrismaChatDb(conversations: Array<{ title: string; userId: string; messages: number }>): Promise<PrismaClient> {
  const pglite = await PGlite.create();
  await pglite.exec(TABLES);
  const db = new PrismaClient({ adapter: new PrismaPGlite(pglite) });
  for (const { title, userId, messages } of conversations) {
    const contents = Array.from({ length: messages }, (_, i) => ({ content: `Message ${i + 1}` }));
    await db.conversation.create({ data: { title, userId, messages: { create: contents } } });
  }
  // The test results show the data of the example as INPUT, not the inside of the client.
  return new Proxy(db, { get: (target, key) => (key === "toJSON" ? () => ({ conversations }) : Reflect.get(target, key, target)) });
}
