// Runs your function once, with the example from task4.md. Only your console.log is shown.
// Run it: F5 in task4.ts, or npm run try:backend:4
import { createChatDb, insertConversation, insertMessages } from "../../../tests/support/chat-db";
import { tryIt } from "../../ai-basics/try-helpers";
import { listConversations } from "./task4";

const db = await createChatDb();
await insertConversation(db, "c1", "u1", "Trip");
await insertConversation(db, "c2", "u1", "Empty");
await insertConversation(db, "c3", "u2", "Bob");
await insertMessages(db, "c1", ["Hi", "Hello"]);
await tryIt(() => listConversations(db, "u1"));
