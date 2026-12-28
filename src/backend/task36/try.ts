// Sends the requests of one example from task36.md to your app, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:backend:36   Example 2: npm run try:backend:36 2   (for F5, change the number after tryExample)
import { createPrismaChatDb } from "../../../tests/support/prisma-chat-db";
import { sendAll } from "../../../tests/support/send";
import { tryExample } from "../../ai-basics/try-helpers";
import { createApp } from "./task36";

await tryExample(1, {
  1: async () => {
    const db = await createPrismaChatDb([
      { title: "Guitar", userId: "u1", messages: 3 },
      { title: "Cooking", userId: "u2", messages: 2 },
      { title: "Chess", userId: "u1", messages: 1 },
    ]);
    return sendAll(createApp(db), [
      ["GET", "/conversations", { user: "u1" }],
    ]);
  },
  2: async () => {
    const db = await createPrismaChatDb([
      { title: "Travel", userId: "u1", messages: 2 },
      { title: "Books", userId: "u1", messages: 0 },
      { title: "Music", userId: "u2", messages: 4 },
    ]);
    return sendAll(createApp(db), [
      ["GET", "/conversations", { user: "u1" }],
    ]);
  },
  3: async () => {
    const db = await createPrismaChatDb([
      { title: "Running", userId: "u1", messages: 2 },
      { title: "Yoga", userId: "u2", messages: 5 },
    ], [], ["u1", "u2"]);
    return sendAll(createApp(db), [
      ["GET", "/conversations", { user: "u9" }],
    ]);
  },
  4: async () => {
    const db = await createPrismaChatDb([
      { title: "Painting", userId: "u1", messages: 3 },
    ], [], ["u1", "u3"]);
    return sendAll(createApp(db), [
      ["GET", "/conversations", { user: "u3" }],
    ]);
  },
});
