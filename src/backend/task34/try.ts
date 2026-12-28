// Sends the requests of one example from task34.md to your app, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:backend:34   Example 2: npm run try:backend:34 2   (for F5, change the number after tryExample)
import { createPrismaChatDb } from "../../../tests/support/prisma-chat-db";
import { sendAll } from "../../../tests/support/send";
import { tryExample } from "../../ai-basics/try-helpers";
import { createApp } from "./task34";

const trip = [
  { title: "Bank", userId: "u2", messages: ["Hi", "Hello!"] },
  { title: "Trip", userId: "u1", messages: ["Where to?", "Rome", "When?", "In May", "How long?", "A week", "Nice"] },
];
const lunch = [
  { title: "Lunch", userId: "u1", messages: ["Pizza?", "Yes", "At one"] },
  { title: "Work", userId: "u1", messages: ["Ready?", "Almost"] },
];

await tryExample(1, {
  1: async () => sendAll(createApp(await createPrismaChatDb(trip)), [["GET", "/conversations/2/messages", { user: "u1" }]]),
  2: async () => sendAll(createApp(await createPrismaChatDb(trip)), [["GET", "/conversations/2/messages?after=5", { user: "u1" }]]),
  3: async () => sendAll(createApp(await createPrismaChatDb(trip)), [["GET", "/conversations/2/messages?after=8", { user: "u1" }]]),
  4: async () => sendAll(createApp(await createPrismaChatDb(lunch)), [["GET", "/conversations/1/messages", { user: "u1" }]]),
  5: async () => sendAll(createApp(await createPrismaChatDb(lunch)), [
    ["GET", "/conversations/1/messages?after=abc", { user: "u1" }],
    ["GET", "/conversations/1/messages?after=1.5", { user: "u1" }],
    ["GET", "/conversations/1/messages?after=-1", { user: "u1" }],
  ]),
});
