/**
 * BASIC-025: Stop When Nobody Listens
 * Specification: ./task25.md (in this folder)
 * Run the tests: npm run test:basics:25
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import express, { type Express } from "express";

// answer comes from the caller: ./server.ts (npm run dev:basics:25), ./try.ts or the tests in tests/ai-basics/task25.test.ts.
export function createApp(answer: AsyncIterable<string>): Express {
  const app = express();
  app.post("/chat", async (req, res) => {
    res.type("text/event-stream"); // tells the browser that events are coming

    const user = new AbortController();
    res.on("close", () => user.abort()); // the browser closed the connection: from now on user.signal.aborted is true

    // sends one piece to the browser as an SSE event, as in BACKEND-013
    const send = (piece: string) =>
      res.write("data: " + JSON.stringify({ text: piece }) + "\n\n");

    for await (const piece of answer) {
      if (user.signal.aborted) break;
      send(piece);
    }
    res.end(); // closes the response
  });

  return app;
}
