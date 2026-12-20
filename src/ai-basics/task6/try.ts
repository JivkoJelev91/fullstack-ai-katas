// Runs your function with the example from task6.md, without the tests. Only your console.log is shown.
// Run it: npm run try:basics:6   (change the data below to try other cases)
import { tryIt } from "../try-helpers";
import { collectStream } from "./task6";

async function* pieces() {
  yield "Hel";
  yield "lo";
  yield "!";
}

await tryIt(() => collectStream(pieces(), (text) => console.log(`onText(${JSON.stringify(text)})`)), "Hello!");
