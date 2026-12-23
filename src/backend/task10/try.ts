// Runs your function with one example from task10.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:backend:10   Example 2: npm run try:backend:10 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { findUser } from "./task10";

const ANN = "568c2c0da50f52d63916961af0df1a36620744920d9e1bc907fa844bac54d946"; // the hash of "sk_ann"
const BOB = "8597a84c80bde3dbfd4a5b33f3cfaf2b67a536874ff647f02d760e88d4f409cf"; // the hash of "sk_bob"
const one = () => new Map([[ANN, "ann"]]);
const two = () => new Map([[ANN, "ann"], [BOB, "bob"]]);

await tryExample(1, {
  1: () => findUser("sk_ann", one()),
  2: () => findUser("sk_wrong", one()),
  3: () => findUser("sk_ANN", one()),
  4: () => findUser(ANN, one()),
  5: () => findUser("sk_bob", two()),
  6: () => findUser(" sk_ann", two()),
});
