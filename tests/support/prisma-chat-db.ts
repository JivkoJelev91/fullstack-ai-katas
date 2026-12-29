import { PGlite } from "@electric-sql/pglite";
import { PrismaPGlite } from "pglite-prisma-adapter";
import { PrismaClient } from "../../src/generated/prisma/client";

// The tables of the models User, Conversation and Message in prisma/schema.prisma.
const TABLES = `
  CREATE TABLE "User" ("id" TEXT PRIMARY KEY, "email" TEXT NOT NULL, "passwordHash" TEXT NOT NULL);
  CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
  CREATE TABLE "Conversation" ("id" SERIAL PRIMARY KEY, "title" TEXT NOT NULL,
    "userId" TEXT NOT NULL REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE);
  CREATE TABLE "Message" ("id" SERIAL PRIMARY KEY, "role" TEXT NOT NULL, "text" VARCHAR(50) NOT NULL,
    "conversationId" INTEGER NOT NULL REFERENCES "Conversation"("id") ON DELETE CASCADE ON UPDATE CASCADE);
`;

/** `messages` is how many there are, or their texts: the first is from the user, the second from the assistant, and so on. Without it there are none. */
export interface SampleConversation {
  title: string;
  userId: string;
  messages?: number | string[];
}

/**
 * A Prisma client on a fresh in-memory PostgreSQL with these conversations. No database to install or start.
 * The ids start from 1, in the given order. The user u1 has the email u1@example.com; `emails` are more users.
 * `users` are the ids of all the users, when some of them have no conversations.
 */
export async function createPrismaChatDb(conversations: SampleConversation[], emails: string[] = [], users: string[] = []): Promise<PrismaClient> {
  const pglite = await PGlite.create();
  await pglite.exec(TABLES);
  // Looking for a user takes 50 ms, like with a database on another computer. So two requests at the same moment really overlap.
  const db = new PrismaClient({ adapter: new PrismaPGlite(pglite) }).$extends({
    query: {
      user: {
        async $allOperations({ operation, args, query }) {
          const result = await query(args);
          if (/^(find|count|aggregate|groupBy)/.test(operation)) await new Promise((resolve) => setTimeout(resolve, 50));
          return result;
        },
      },
    },
  }) as unknown as PrismaClient;
  for (const id of new Set([...users, ...conversations.map((conversation) => conversation.userId)])) {
    await db.user.create({ data: { id, email: `${id}@example.com`, passwordHash: "-" } });
  }
  for (const email of emails) await db.user.create({ data: { email, passwordHash: "-" } });
  for (const { title, userId, messages = 0 } of conversations) {
    const texts = Array.isArray(messages) ? messages : Array.from({ length: messages }, (_, i) => `Message ${i + 1}`);
    const { id } = await db.conversation.create({ data: { title, userId } });
    for (const [i, text] of texts.entries()) {
      await db.message.create({ data: { conversationId: id, role: i % 2 === 0 ? "user" : "assistant", text } });
    }
  }
  // The test results show the data of the example, not the inside of the client.
  const data = { ...(users.length ? { users } : {}), ...(conversations.length ? { conversations } : {}), ...(emails.length ? { emails } : {}) };
  return new Proxy(db, { get: (target, key) => (key === "toJSON" ? () => data : Reflect.get(target, key, target)) });
}

/** The same, for a test that sends requests: the data is the first line of the test, above INPUT. */
export async function chatDbOfTest(conversations: SampleConversation[], emails: string[] = [], users: string[] = []): Promise<PrismaClient> {
  const db = await createPrismaChatDb(conversations, emails, users);
  (globalThis as { testLog?: string[] }).testLog?.push(`DATABASE before the request: ${JSON.stringify(db)}`);
  return db;
}
