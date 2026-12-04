import { describe, expect, it } from "vitest";
import { documentsByUser } from "../../src/ai-basics/task10/task10";

const users = [{ id: "u1" }, { id: "u2" }, { id: "u3" }];
const documents = [
  { id: "d1", title: "Prices" },
  { id: "d2", title: "Salaries" },
];

describe("BASIC-010", () => {
  it("groups the titles by user", () => {
    const access = [
      { userId: "u1", documentId: "d1" },
      { userId: "u2", documentId: "d1" },
      { userId: "u1", documentId: "d2" },
    ];
    expect(documentsByUser(users, documents, access)).toEqual({ u1: ["Prices", "Salaries"], u2: ["Prices"], u3: [] });
  });

  it("keeps the order of the access rows", () => {
    const access = [
      { userId: "u1", documentId: "d2" },
      { userId: "u1", documentId: "d1" },
    ];
    expect(documentsByUser(users, documents, access).u1).toEqual(["Salaries", "Prices"]);
  });

  it("gives every user [] when there is no access", () => {
    expect(documentsByUser(users, documents, [])).toEqual({ u1: [], u2: [], u3: [] });
  });

  it.each([
    ["one document for everybody", [["u1", "d1"], ["u2", "d1"], ["u3", "d1"]], { u1: ["Prices"], u2: ["Prices"], u3: ["Prices"] }],
    ["only the last user", [["u3", "d2"]], { u1: [], u2: [], u3: ["Salaries"] }],
    ["everything for one user", [["u2", "d1"], ["u2", "d2"]], { u1: [], u2: ["Prices", "Salaries"], u3: [] }],
  ] as Array<[string, string[][], Record<string, string[]>]>)("%s", (_name, rows, expected) => {
    expect(documentsByUser(users, documents, rows.map(([userId, documentId]) => ({ userId: userId!, documentId: documentId! })))).toEqual(expected);
  });

  it("returns {} when there are no users", () => {
    expect(documentsByUser([], documents, [])).toEqual({});
  });
});
