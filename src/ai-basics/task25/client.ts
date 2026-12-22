// Plays the browser for "Try it by hand" in task25.md: sends POST /chat?example=N to the server of npm run dev:basics:25,
// prints every event it gets, and closes the connection where Example N says.
// Run: npm run client:basics:25 1   (or 2, 3)
import http from "node:http";
import { EXAMPLES } from "./examples";

const example = Number(process.argv[2] ?? 1);
const { leaveAfter } = EXAMPLES[example] ?? EXAMPLES[1]!;
const port = Number(process.env.PORT ?? 3000);

console.log(`POST http://localhost:${port}/chat?example=${example}`);
const req = http.request({ port, method: "POST", path: `/chat?example=${example}` }, (res) => {
  console.log(`status ${res.statusCode}`);
  let count = 0;
  res.setEncoding("utf8");
  res.on("data", (chunk: string) => {
    for (const event of chunk.split("\n\n").filter(Boolean)) {
      console.log(event);
      if (++count === leaveAfter) {
        console.log("(the browser closes the connection)");
        req.destroy();
      }
    }
  });
  res.on("end", () => console.log("(the response is done)"));
});
req.on("error", (err: NodeJS.ErrnoException) => {
  if (err.code === "ECONNREFUSED") console.log(`No server on port ${port}. Start it first: npm run dev:basics:25`);
});
req.end();
