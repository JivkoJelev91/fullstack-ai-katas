// Runs your function with one example from task5.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:sdk:5   Example 2: npm run try:sdk:5 2   (for F5, change the number after tryExample)
import { sdkModel, text, whenPrompt } from "../../../tests/support/mock-ai-sdk";
import { tryExample } from "../../ai-basics/try-helpers";
import { realSdkOr } from "../real-model";
import { INSTRUCTIONS, chat } from "./task5";

// The fake model answers only when it gets exactly these messages; otherwise it answers "the model got: [...]".
const answersFor = (messages: Array<[role: string, content: string]>, answer: string) =>
  realSdkOr(sdkModel(whenPrompt([{ role: "system", content: INSTRUCTIONS }, ...messages.map(([role, content]) => ({ role, content }))], text(answer))));

await tryExample(1, {
  1: () =>
    chat(
      answersFor([["user", "Do you sell bikes?"], ["assistant", "Yes, city and mountain bikes."], ["user", "How much is a city bike?"]], "A city bike is 400 euros."),
      [
        { from: "me", text: "Do you sell bikes?" },
        { from: "bot", text: "Yes, city and mountain bikes." },
      ],
      "How much is a city bike?",
    ),
  2: () => chat(answersFor([["user", "Hi"]], "Hello!"), [], "Hi"),
  3: () => chat(answersFor([["assistant", "Welcome to the shop!"], ["user", "Thanks"]], "You're welcome."), [{ from: "bot", text: "Welcome to the shop!" }], "Thanks"),
});
