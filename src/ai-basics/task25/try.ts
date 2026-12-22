// Runs your route with one example from task25.md, without the tests. Only your console.log is shown,
// plus what the fake model writes, what the browser gets and when it leaves.
// Example 1: F5 or npm run try:basics:25   Example 2: npm run try:basics:25 2   (for F5, change the number after tryExample)
import { once } from "node:events";
import http from "node:http";
import type { AddressInfo } from "node:net";
import type { NextFunction, Request, Response } from "express";
import { tryExample } from "../try-helpers";
import { EXAMPLES } from "./examples";
import { createApp } from "./task25";

// A fake model stream: prints every piece it writes and when it is closed.
async function* model(pieces: string[]) {
  try {
    for (const piece of pieces) {
      await new Promise((resolve) => setTimeout(resolve, 100));
      console.log(`(the model writes ${JSON.stringify(piece)})`);
      yield piece;
    }
  } finally {
    console.log("(the stream is closed)");
  }
}

// Sends POST /chat to your route like a browser. With leaveAfter, the browser closes the connection after that many events.
async function chat(example: number) {
  const { pieces, leaveAfter } = EXAMPLES[example]!;
  const app = createApp(model(pieces));
  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    console.error(`ERROR: ${err instanceof Error ? err.message : String(err)}`);
    res.status(500).end();
  });
  const server = app.listen(0);
  await once(server, "listening");
  const { port } = server.address() as AddressInfo;
  await new Promise<void>((resolve) => {
    const req = http.request({ port, method: "POST", path: "/chat" }, (res) => {
      let count = 0;
      res.setEncoding("utf8");
      res.on("data", (chunk: string) => {
        for (const event of chunk.split("\n\n").filter(Boolean)) {
          console.log(`(the browser gets ${event})`);
          if (++count === leaveAfter) {
            console.log("(the browser closes the connection)");
            req.destroy();
          }
        }
      });
      res.on("close", resolve);
    });
    req.on("error", () => resolve());
    req.end();
  });
  await new Promise((resolve) => setTimeout(resolve, 500)); // time for the model to show if it keeps writing
  server.closeAllConnections();
  server.close();
}

await tryExample(1, {
  1: () => chat(1),
  2: () => chat(2),
  3: () => chat(3),
});
