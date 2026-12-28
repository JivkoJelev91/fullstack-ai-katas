// Sends the requests of one example from task31.md to your app, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:backend:31   Example 2: npm run try:backend:31 2   (for F5, change the number after tryExample)
import { createPrismaChatDb } from "../../../tests/support/prisma-chat-db";
import { sendAll } from "../../../tests/support/send";
import { tryExample } from "../../ai-basics/try-helpers";
import { createApp } from "./task31";

await tryExample(1, {
  1: async () => {
    const db = await createPrismaChatDb([
      { title: "Recipes", userId: "u1" },
      { title: "Party", userId: "u2" },
      { title: "Homework", userId: "u1" },
    ], [], ["u1", "u2"]);
    return sendAll(createApp(db), [
      ["GET", "/conversations", { user: "u1" }],
    ]);
  },
  2: async () => {
    const db = await createPrismaChatDb([
      { title: "Garden", userId: "u1" },
    ], [], ["u1", "u3"]);
    return sendAll(createApp(db), [
      ["GET", "/conversations", { user: "u3" }],
    ]);
  },
  3: async () => {
    const db = await createPrismaChatDb([
      { title: "Travel", userId: "u1" },
      { title: "Books", userId: "u2" },
    ], [], ["u1", "u2"]);
    return sendAll(createApp(db), [
      ["GET", "/conversations", { user: "u9" }],
    ]);
  },
  4: async () => {
    const db = await createPrismaChatDb([
      { title: "Music", userId: "u1" },
    ], [], ["u1"]);
    return sendAll(createApp(db), [
      ["GET", "/conversation", { user: "u1" }],
      ["POST", "/conversations", { user: "u1" }],
    ]);
  },
});
