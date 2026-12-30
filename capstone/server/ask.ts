// npm run ask -- "Where should I go in May?"   Checks that the model answers, without the app.
import { streamText } from "ai";
import { model, modelName } from "./ai/model";

const question = process.argv.slice(2).join(" ") || "Say hello in one sentence.";
console.log(`MODEL: ${modelName}`);
const result = streamText({ model, prompt: question, maxOutputTokens: 500, onError: ({ error }) => console.error(error) });
for await (const piece of result.textStream) process.stdout.write(piece);
console.log();
