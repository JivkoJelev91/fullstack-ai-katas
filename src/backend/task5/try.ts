// Runs your function with one example from task5.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:backend:5   Example 2: npm run try:backend:5 2   (for F5, change the number after tryExample)
import { createChatDb, insertConversation, insertMessages } from "../../../tests/support/chat-db";
import { tryExample } from "../../ai-basics/try-helpers";
import { messagesAfter } from "./task5";

// The table of every example: seq 1-3 in c1 ("one", "two", "three"), seq 4 in c2 ("other").
const db = await createChatDb();
await insertConversation(db, "c1", "u1");
await insertConversation(db, "c2", "u1");
await insertMessages(db, "c1", ["one", "two", "three"]);
await insertMessages(db, "c2", ["other"]);

await tryExample(1, {
  1: () => messagesAfter(db, "c1", 0, 2),
  2: () => messagesAfter(db, "c1", 2, 2),
  3: () => messagesAfter(db, "c2", 0, 5),
  4: () => messagesAfter(db, "c1", 3, 5),
});
