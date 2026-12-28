/**
 * SDK-004: Stream to the Browser
 * Specification: ./task4.md (in this folder)
 * Run the tests: npm run test:sdk:4
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { streamText, type LanguageModel } from "ai";
import express, { type Express } from "express";

// ============================================================================
// YOUR CODE: only inside the POST /chat route, in the two marked places.
// model comes from the caller: ./server.ts (npm run dev:sdk:4) or the tests in tests/ai-sdk/task4.test.ts.
// How a stream is read, with another job (it prints in the terminal, not in the browser):
//   const story = streamText({ model, prompt: "Start a story" });
//   for await (const piece of story.textStream) {
//     console.log(piece);          // "Once ", then "upon ", then "a time."
//   }
// res.write(text)  sends some text and keeps the response open
// res.end()        closes the response
// ============================================================================

export function createApp(model: LanguageModel): Express {
  const app = express();
  app.use(express.json());

  app.post("/chat", async (req, res) => {
    const { prompt } = req.body;
    if(prompt === '' || prompt === undefined || prompt === null){
      return res.status(400).send({ "error": "prompt is required" })
    } 

    const result = streamText({ model, prompt });
    res.type("text/plain");

    for await(const piece of result.textStream){
      res.write(piece)
    }

    res.end()
  });

  return app;
}
