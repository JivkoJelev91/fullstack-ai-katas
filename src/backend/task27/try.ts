// Runs your function with one example from task27.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:backend:27   Example 2: npm run try:backend:27 2   (for F5, change the number after tryExample)
import { createChatDb, insertConversation } from "../../../tests/support/chat-db";
import { tryExample } from "../../ai-basics/try-helpers";
import { silentUsers } from "./task27";

const db = await createChatDb(); // the users u1 and u2

await tryExample(1, {
  1: async () => {
    await insertConversation(db, "c1", "u1");
    return silentUsers(db);
  },
  2: async () => {
    await insertConversation(db, "c1", "u2");
    await insertConversation(db, "c2", "u2");
    await insertConversation(db, "c3", "u2");
    return silentUsers(db);
  },
  3: async () => {
    await db.query("INSERT INTO users (id, email) VALUES ('u0', 'eve@example.com')");
    await insertConversation(db, "c1", "u1");
    return silentUsers(db);
  },
  4: async () => {
    await insertConversation(db, "c1", "u1");
    await insertConversation(db, "c2", "u2");
    return silentUsers(db);
  },
});
