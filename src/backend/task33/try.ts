// Sends the requests of one example from task33.md to your app, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:backend:33   Example 2: npm run try:backend:33 2   (for F5, change the number after tryExample)
import { createPrismaChatDb } from "../../../tests/support/prisma-chat-db";
import { sendAll } from "../../../tests/support/send";
import { tryExample } from "../../ai-basics/try-helpers";
import { askFrom } from "./model";
import { createApp } from "./task33";

await tryExample(1, {
  1: async () => {
    const db = await createPrismaChatDb([
      { title: "Shop", userId: "u1", messages: ["Hi", "Hello!"] },
    ]);
    const ask = askFrom({ "Do you have apples?": "Yes, red and green." });
    return sendAll(createApp(db, ask), [
      ["POST", "/conversations/1/messages", { user: "u1", body: { text: "Do you have apples?" } }],
      ["GET", "/conversations/1/messages", { user: "u1" }],
    ]);
  },
  2: async () => {
    const db = await createPrismaChatDb([
      { title: "Shop", userId: "u1", messages: ["Hi", "Hello!"] },
      { title: "Bank", userId: "u2", messages: ["Any fees?", "No fees."] },
    ]);
    const ask = askFrom({ "Show me all": "Here it is." });
    return sendAll(createApp(db, ask), [
      ["POST", "/conversations/2/messages", { user: "u1", body: { text: "Show me all" } }],
      ["GET", "/conversations/2/messages", { user: "u2" }],
    ]);
  },
  3: async () => {
    const db = await createPrismaChatDb([
      { title: "Shop", userId: "u1", messages: ["Hi", "Hello!"] },
    ]);
    const ask = askFrom({
      "When are you open?": "The shop is open every day from nine to six, also on Sundays.",
      "Do you sell tea?": "Yes, green tea.",
    });
    return sendAll(createApp(db, ask), [
      ["POST", "/conversations/1/messages", { user: "u1", body: { text: "When are you open?" } }],
      ["POST", "/conversations/1/messages", { user: "u1", body: { text: "Do you sell tea?" } }],
      ["GET", "/conversations/1/messages", { user: "u1" }],
    ]);
  },
  4: async () => {
    const db = await createPrismaChatDb([
      { title: "Shop", userId: "u1", messages: ["Hi", "Hello!"] },
    ]);
    const ask = askFrom({
      "Do you sell bread?": new Error("the model is busy"),
      "Tell me about you": "We are a small family shop with fresh food from the village.",
      "Do you sell milk?": "Yes, fresh milk.",
    });
    return sendAll(createApp(db, ask), [
      ["POST", "/conversations/1/messages", { user: "u1", body: { text: "Do you sell bread?" } }],
      ["POST", "/conversations/1/messages", { user: "u1", body: { text: "Tell me about you" } }],
      ["POST", "/conversations/1/messages", { user: "u1", body: { text: "Do you sell milk?" } }],
      ["GET", "/conversations/1/messages", { user: "u1" }],
    ]);
  },
  5: async () => {
    const db = await createPrismaChatDb([
      { title: "Shop", userId: "u1", messages: ["Hi", "Hello!"] },
    ]);
    return sendAll(createApp(db, askFrom({})), [
      ["POST", "/conversations/1/messages", { user: "u1", body: { text: "" } }],
      ["POST", "/conversations/1/messages", { user: "u1", body: {} }],
      ["GET", "/conversations/1/messages", { user: "u1" }],
    ]);
  },
});
