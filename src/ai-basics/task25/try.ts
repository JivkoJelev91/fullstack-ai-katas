// Runs your function with the example from task25.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:basics:25   (change the data below to try other cases)
import { tryIt } from "../try-helpers";
import { relay } from "./task25";

// A fake model stream: prints every piece it gives and when it is closed.
async function* model() {
  try {
    for (const piece of ["Hel", "lo", " wor", "ld"]) {
      console.log(`(the model writes ${JSON.stringify(piece)})`);
      yield piece;
    }
  } finally {
    console.log("(the stream is closed)");
  }
}

const user = new AbortController();
const send = (piece: string) => {
  console.log(`(sent ${JSON.stringify(piece)})`);
  if (piece === "lo") user.abort(); // the user leaves while "lo" is being sent
};

await tryIt(() => relay(model(), send, user.signal), "stopped");
