// Runs your function with one example from task25.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:25   Example 2: npm run try:basics:25 2   (for F5, change the number after tryExample)
import { tryExample } from "../try-helpers";
import { relay } from "./task25";

// A fake model stream: prints every piece it gives and when it is closed.
async function* model(...pieces: string[]) {
  try {
    for (const piece of pieces) {
      console.log(`(the model writes ${JSON.stringify(piece)})`);
      yield piece;
    }
  } finally {
    console.log("(the stream is closed)");
  }
}

const user = new AbortController();
const send = (piece: string) => console.log(`(sent ${JSON.stringify(piece)})`);
const sendAndLeave = (piece: string) => {
  send(piece);
  if (piece === "lo") user.abort(); // the user leaves while "lo" is being sent
};

await tryExample(1, {
  1: () => relay(model("Hel", "lo", " wor", "ld"), sendAndLeave, user.signal),
  2: () => relay(model("Hel", "lo", " wor", "ld"), send, user.signal),
  3: () => relay(model("a", "b"), send, AbortSignal.abort()),
  4: () => relay(model(), send, user.signal),
});
