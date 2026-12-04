import { describe, expect, it } from "vitest";
import { editStatus, USERS, type Note } from "../../src/express/task15/task15";

const time = "2026-03-01T10:00:00.000Z";
const notes = (): Note[] => [
  { id: "n1", ownerId: "u-alice", title: "Alice private", body: "", visibility: "private", createdAt: time, updatedAt: time },
  { id: "n2", ownerId: "u-alice", title: "Alice team", body: "", visibility: "team", createdAt: time, updatedAt: time },
];

describe("EXPRESS-015", () => {
  it.each([
    ["Bob", "n1", 404, "he can't see Alice's private note"],
    ["Bob", "n2", 403, "he sees the team note, but it is Alice's"],
    ["Alice", "n1", 200, "it is her note"],
    ["Root", "n1", 200, "an admin may change everything"],
  ])("%s and %s → %d: %s", (name, id, expected) => {
    expect(editStatus(USERS[`token-${name.toLowerCase()}`]!, notes().find((note) => note.id === id)!)).toBe(expected);
  });

  it.each([
    ["alice", "u-alice", "team", 200],
    ["alice", "u-bob", "private", 404],
    ["alice", "u-bob", "team", 403],
    ["bob", "u-bob", "private", 200],
    ["bob", "u-bob", "team", 200],
    ["root", "u-bob", "team", 200],
  ] as const)("%s, a note of %s, %s → %d", (user, ownerId, visibility, expected) => {
    expect(editStatus(USERS["token-" + user]!, { ...notes()[0]!, ownerId, visibility })).toBe(expected);
  });
});
