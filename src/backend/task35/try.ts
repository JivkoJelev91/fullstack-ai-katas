// Sends the requests of one example from task35.md to your app, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:backend:35   Example 2: npm run try:backend:35 2   (for F5, change the number after tryExample)
import { createPrismaChatDb } from "../../../tests/support/prisma-chat-db";
import { sendAll } from "../../../tests/support/send";
import { tryExample } from "../../ai-basics/try-helpers";
import { createApp } from "./task35";

await tryExample(1, {
  1: async () => {
    const db = await createPrismaChatDb([
      { title: "Recipes", userId: "u1", messages: 3 },
      { title: "Travel", userId: "u1", messages: 2 },
    ]);
    return sendAll(createApp(db), [
      ["DELETE", "/conversations/1", { user: "u1" }],
      ["GET", "/conversations", { user: "u1" }],
    ]);
  },
  2: async () => {
    const db = await createPrismaChatDb([
      { title: "Music", userId: "u1", messages: 1 },
      { title: "Bank", userId: "u2", messages: 4 },
    ]);
    return sendAll(createApp(db), [
      ["DELETE", "/conversations/2", { user: "u1" }],
      ["GET", "/conversations", { user: "u2" }],
    ]);
  },
  3: async () => {
    const db = await createPrismaChatDb([
      { title: "Garden", userId: "u1", messages: 2 },
      { title: "Books", userId: "u1", messages: 1 },
    ]);
    return sendAll(createApp(db), [
      ["DELETE", "/conversations/2", { user: "u1" }],
      ["DELETE", "/conversations/2", { user: "u1" }],
      ["GET", "/conversations", { user: "u1" }],
    ]);
  },
  4: async () => {
    const db = await createPrismaChatDb([
      { title: "Chess", userId: "u1", messages: 1 },
    ]);
    return sendAll(createApp(db), [
      ["DELETE", "/conversations/abc", { user: "u1" }],
      ["DELETE", "/conversations/1.5", { user: "u1" }],
      ["GET", "/conversations", { user: "u1" }],
    ]);
  },
});
