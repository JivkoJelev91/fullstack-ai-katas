import { describe, expect, it } from "vitest";
import { readTexts } from "../../src/ai/task4/task4";

async function* stream(...chunks: string[]) {
  for (const chunk of chunks) yield chunk;
}

describe("AI-004", () => {
  it("reads events that are cut in the middle", async () => {
    expect(await readTexts(stream('data: {"te', 'xt":"Hel"}\n\ndata: {"text":"lo"}\n\n'))).toEqual(["Hel", "lo"]);
  });

  const events = 'data: {"text":"one"}\n\ndata: {"text":"two"}\n\ndata: {"text":"three"}\n\n';

  it.each([1, 2, 7, 22, 1000])("reads three events from chunks of %d letters", async (size) => {
    const chunks = [];
    for (let i = 0; i < events.length; i += size) chunks.push(events.slice(i, i + size));
    expect(await readTexts(stream(...chunks))).toEqual(["one", "two", "three"]);
  });

  it("returns [] when there are no chunks", async () => {
    expect(await readTexts(stream())).toEqual([]);
  });

  it("leaves out an event that is not complete at the end", async () => {
    expect(await readTexts(stream('data: {"text":"Hi"}\n\ndata: {"te'))).toEqual(["Hi"]);
  });

  it("reads several events from one chunk", async () => {
    expect(await readTexts(stream('data: {"text":"a"}\n\ndata: {"text":"b"}\n\ndata: {"text":"c"}\n\n'))).toEqual(["a", "b", "c"]);
  });

  it("keeps spaces and new lines inside a text", async () => {
    expect(await readTexts(stream('data: {"text":" a\\nb "}\n\n'))).toEqual([" a\nb "]);
  });
});
