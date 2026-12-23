# User Isolation

**Task ID:** BACKEND-009 · **File:** `src/backend/task9/task9.ts` · **Tests:** `npm run test:backend:9` · **Server:** `npm run dev:backend:9`

## REQUIREMENT

If you look only for the id, `u1` can type the id of `u2`'s conversation and read it. Write `findMine(conversations, id, userId)`: return the conversation with this `id` only if it belongs to `userId`, otherwise `undefined`.

## Example 1

```text
INPUT:  conversations = [ { id: "c1", userId: "u1", title: "Trip" }, { id: "c3", userId: "u2", title: "Bob's notes" } ]
        id            = "c1"
        userId        = "u1"
OUTPUT: { id: "c1", userId: "u1", title: "Trip" }
```

## Example 2

```text
INPUT:  conversations = same as Example 1, id = "c3", userId = "u1"
OUTPUT: undefined
```

**Explanation:** c3 belongs to `u2`. For `u1` it looks the same as a conversation that doesn't exist.

## Example 3

```text
INPUT:  conversations = same as Example 1, id = "xyz", userId = "u1"
OUTPUT: undefined
```

## Try it by hand

Not part of the task. Run `npm run dev:backend:9` and send the requests in `requests.http` (header `x-user-id: u1` or `u2`):

| Request you send | Response you get |
|---|---|
| `GET /conversations/c1`, `x-user-id: u1` | `200 { "id": "c1", "userId": "u1", "title": "Trip" }` |
| `GET /conversations/c3`, `x-user-id: u1` | `404 { "error": "Conversation not found" }` |
