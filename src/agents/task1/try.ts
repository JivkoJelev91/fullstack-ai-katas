// Runs your function with one example from task1.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:agents:1   Example 2: npm run try:agents:1 2   (for F5, change the number after tryExample)
import { z } from "zod";
import { tryExample } from "../../ai-basics/try-helpers";
import { describeTools } from "./task1";

await tryExample(1, {
  1: () => describeTools([{ name: "getWeather", description: "The weather in a city", schema: z.object({ city: z.string() }) }]),
  2: () =>
    describeTools([
      { name: "bookTrip", description: "Books a trip", schema: z.object({ from: z.string(), days: z.number() }) },
      { name: "setUrgent", description: "Marks a ticket urgent", schema: z.object({ urgent: z.boolean() }) },
    ]),
  3: () => describeTools([{ name: "getTime", description: "The time now", schema: z.object({}) }]),
});
