import { describe, expect, it, vi } from "vitest";
import { embedChunks } from "../../src/backend/task16/task16";

const embedder = () => ({ dimensions: 2, embed: vi.fn(async () => [[1, 0], [0, 1]]) });

describe("BACKEND-016", () => {
  it("returns every text with its id and vector", async () => {
    expect(await embedChunks("d1", ["Cats purr.", "Dogs bark."], embedder())).toEqual([
      { id: "d1:0", text: "Cats purr.", vector: [1, 0] },
      { id: "d1:1", text: "Dogs bark.", vector: [0, 1] },
    ]);
  });

  it("embeds all texts with one call", async () => {
    const fake = embedder();
    await embedChunks("d1", ["Cats purr.", "Dogs bark."], fake);
    expect(fake.embed).toHaveBeenCalledExactlyOnceWith(["Cats purr.", "Dogs bark."]);
  });

  it.each([
    ["d1", ["one"], ["d1:0"]],
    ["d2", ["one", "two"], ["d2:0", "d2:1"]],
    ["notes", ["a", "b", "c", "d"], ["notes:0", "notes:1", "notes:2", "notes:3"]],
    ["d1", ["same", "same"], ["d1:0", "d1:1"]],
  ])("document %s, texts %j → ids %j", async (documentId, texts, ids) => {
    const embed = async (list: string[]) => list.map((_text, i) => [i]);
    const chunks = await embedChunks(documentId, texts, { dimensions: 1, embed });
    expect(chunks).toEqual(texts.map((text, i) => ({ id: ids[i], text, vector: [i] })));
  });
});
