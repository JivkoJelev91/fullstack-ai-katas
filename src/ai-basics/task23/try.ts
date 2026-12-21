// Runs your function with one example from task23.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:23   Example 2: npm run try:basics:23 2   (for F5, change the number after tryExample)
import { tryExample } from "../try-helpers";
import { fillTemplate } from "./task23";

await tryExample(1, {
  1: () => fillTemplate("Hello {name}, your order {order} is {status}.", { name: "Ana", order: "A1", status: "shipped" }),
  2: () => fillTemplate("{name}, {name}!", { name: "Ivo" }),
  3: () => fillTemplate("Hi {name}", { name: "Ana", city: "Sofia" }),
  4: () => fillTemplate("Hi {name} from {city}", { name: "Ana" }),
  5: () => fillTemplate("[{note}]", { note: "" }),
});
