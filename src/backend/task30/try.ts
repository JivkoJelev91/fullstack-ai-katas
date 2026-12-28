// Runs your function with one example from task30.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:backend:30   Example 2: npm run try:backend:30 2   (for F5, change the number after tryExample)
import { createPrismaChatDb } from "../../../tests/support/prisma-chat-db";
import { tryExample } from "../../ai-basics/try-helpers";
import { listConversations } from "./task30";

await tryExample(1, {
  1: async () => {
    const db = await createPrismaChatDb([
      { title: "Recipes", userId: "u1", messages: 3 },
      { title: "Homework", userId: "u1", messages: 1 },
      { title: "Party", userId: "u2", messages: 2 },
    ]);
    return listConversations(db, "u1");
  },
  2: async () => {
    const db = await createPrismaChatDb([
      { title: "Travel", userId: "u1", messages: 2 },
      { title: "Books", userId: "u1", messages: 0 },
      { title: "Music", userId: "u1", messages: 4 },
    ]);
    return listConversations(db, "u1");
  },
  3: async () => {
    const db = await createPrismaChatDb([{ title: "Garden", userId: "u1", messages: 1 }]);
    return listConversations(db, "u3");
  },
});
