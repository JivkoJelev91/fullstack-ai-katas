// Makes the calls of an example on a new server and returns { text, isError } of every result (used by try.ts and the tests).
// You don't change this file.
import { connect } from "../../../tests/support/mcp";
import { createServer } from "./task2";

export async function orders(stock: Array<[string, number]>, calls: Array<[product: string, count: number]>) {
  const client = await connect(createServer(new Map(stock)));
  const results: Array<{ text: string; isError: boolean }> = [];
  for (const [product, count] of calls) {
    const result = await client.callTool({ name: "order", arguments: { product, count } });
    results.push({ text: (result.content as Array<{ text: string }>)[0]?.text ?? "", isError: result.isError === true });
  }
  return results;
}
