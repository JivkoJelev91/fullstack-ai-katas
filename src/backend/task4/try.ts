// Runs your function with one example from task4.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:backend:4   Example 2: npm run try:backend:4 2   (for F5, change the number after tryExample)
import { createChatDb, insertConversation, insertMessages } from "../../../tests/support/chat-db";
import { tryExample } from "../../ai-basics/try-helpers";
import { listConversations } from "./task4";

const db = await createChatDb();

await tryExample(1, {
  1: async () => {
    await insertConversation(db, "c1", "u1", "Trip");
    await insertConversation(db, "c2", "u1", "Empty");
    await insertConversation(db, "c3", "u2", "Bob");
    await insertMessages(db, "c1", ["Hi", "Hello"]);
    return listConversations(db, "u1");
  },
  2: async () => {
    await insertConversation(db, "c1", "u1", "Work");
    await insertConversation(db, "c2", "u1", "Art");
    await insertConversation(db, "c3", "u1", "Music");
    await insertMessages(db, "c1", ["Hi"]);
    await insertMessages(db, "c2", ["Hi", "Hello"]);
    return listConversations(db, "u1");
  },
  3: async () => {
    await insertConversation(db, "c1", "u1", "Trip");
    await insertMessages(db, "c1", ["Hi"]);
    return listConversations(db, "u2");
  },
});
