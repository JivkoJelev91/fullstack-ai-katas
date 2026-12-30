// Sends the request of one example from task35.md to your app, without the tests. It shows your console.log and OUTPUT, the response of your route.
// Example 1: F5 or npm run try:backend:35   Example 2: npm run try:backend:35 2   (for F5, change the number after tryRequest)
import { createPrismaChatDb } from "../../../tests/support/prisma-chat-db";
import { send } from "../../../tests/support/send";
import { tryRequest } from "../../ai-basics/try-helpers";
import { createApp } from "./task35";

await tryRequest(1, {
  1: async () => {
    const db = await createPrismaChatDb([
      { title: "Recipes", userId: "u1", messages: 3 },
      { title: "Travel", userId: "u1", messages: 2 },
    ]);
    return send(createApp(db), ["DELETE", "/conversations/1", { user: "u1" }]);
  },
  2: async () => {
    const db = await createPrismaChatDb([
      { title: "Recipes", userId: "u1", messages: 3 },
      { title: "Travel", userId: "u1", messages: 2 },
    ]);
    return send(createApp(db), ["DELETE", "/conversations/2", { user: "u2" }]);
  },
  3: async () => {
    const db = await createPrismaChatDb([
      { title: "Recipes", userId: "u1", messages: 3 },
      { title: "Travel", userId: "u1", messages: 2 },
    ]);
    return send(createApp(db), ["DELETE", "/conversations/9", { user: "u1" }]);
  },
});
