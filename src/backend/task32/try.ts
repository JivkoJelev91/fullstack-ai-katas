// Sends the requests of one example from task32.md to your app, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:backend:32   Example 2: npm run try:backend:32 2   (for F5, change the number after tryExample)
import { createPrismaChatDb } from "../../../tests/support/prisma-chat-db";
import { sendAll } from "../../../tests/support/send";
import { tryExample } from "../../ai-basics/try-helpers";
import { createApp } from "./task32";

const newApp = async () => createApp(await createPrismaChatDb([], ["ana@example.com"]));

await tryExample(1, {
  1: async () => sendAll(await newApp(), [["POST", "/users", { body: { email: "ivan@example.com", password: "green-apple-7" } }]]),
  2: async () => sendAll(await newApp(), [["POST", "/users", { body: { email: "ana@example.com", password: "blue-river-3" } }]]),
  3: async () => {
    const app = await newApp();
    return Promise.all([
      sendAll(app, [["POST", "/users", { body: { email: "maria@example.com", password: "old-train-5" } }]]),
      sendAll(app, [["POST", "/users", { body: { email: "maria@example.com", password: "red-window-9" } }]]),
    ]);
  },
  4: async () => sendAll(await newApp(), [
    ["POST", "/users", { body: { email: "petar@example.com" } }],
    ["POST", "/users", { body: { email: "", password: "tall-tree-2" } }],
  ]),
});
