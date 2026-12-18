// Runs your function with the example from task23.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:basics:23   (change the data below to try other cases)
import { tryIt } from "../try-helpers";
import { fillTemplate } from "./task23";

await tryIt(() => fillTemplate("Hello {name}, your order {order} is {status}.", { name: "Ana", order: "A1", status: "shipped" }), "Hello Ana, your order A1 is shipped.");
await tryIt(() => fillTemplate("{name}, {name}!", { name: "Ivo" }), "Ivo, Ivo!");
await tryIt(() => fillTemplate("Hi {name} from {city}", { name: "Ana" }), "throws Error: Missing value: city");
