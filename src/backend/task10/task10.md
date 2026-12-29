# API Keys

**Task ID:** BACKEND-010 · **File:** `src/backend/task10/task10.ts` · **Tests:** `npm run test:backend:10` · **Try:** F5 or `npm run try:backend:10`

## REQUIREMENT

An API key is never saved, only its hash (the same text always gives the same hash, and you can't go back from the hash to the key). Write `findUser(key, users)`: `users` is a `Map` hash → user id.

- Hash `key` with `createHash("sha256").update(key).digest("hex")` (it is in the starter).
- Return the user of that hash, or `null` if there is none. Use the key as it is: no `trim()`, no lower case.

In the examples `users` is written as `{ hash: user }`.

## Example 1

```text
INPUT:  key = "sk_ann", users = { "568c2c0da50f52d63916961af0df1a36620744920d9e1bc907fa844bac54d946": "ann" }
OUTPUT: "ann"
```

**Explanation:** the hash of `sk_ann` is `568c2c...`, and it belongs to `ann`.

## Example 2

```text
INPUT:  key = "sk_wrong", users = { "568c2c0da50f52d63916961af0df1a36620744920d9e1bc907fa844bac54d946": "ann" }
OUTPUT: null
```

**Explanation:** the hash of `sk_wrong` is not in `users`, so nobody has this key.

## Example 3

```text
INPUT:  key = "sk_ANN", users = { "568c2c0da50f52d63916961af0df1a36620744920d9e1bc907fa844bac54d946": "ann" }
OUTPUT: null
```

**Explanation:** a different text gives a completely different hash.

## Example 4

```text
INPUT:  key   = "568c2c0da50f52d63916961af0df1a36620744920d9e1bc907fa844bac54d946"
        users = { "568c2c0da50f52d63916961af0df1a36620744920d9e1bc907fa844bac54d946": "ann" }
OUTPUT: null
```

**Explanation:** the hash itself is not a key: its hash is something else. Someone who stole the saved hashes can't log in with them.

## Example 5

```text
INPUT:  key   = "sk_bob"
        users = { "568c2c0da50f52d63916961af0df1a36620744920d9e1bc907fa844bac54d946": "ann",
                  "8597a84c80bde3dbfd4a5b33f3cfaf2b67a536874ff647f02d760e88d4f409cf": "bob" }
OUTPUT: "bob"
```

**Explanation:** there are two users, and the hash of `sk_bob` is `8597a8...`.

## Example 6

```text
INPUT:  key   = " sk_ann"
        users = { "568c2c0da50f52d63916961af0df1a36620744920d9e1bc907fa844bac54d946": "ann",
                  "8597a84c80bde3dbfd4a5b33f3cfaf2b67a536874ff647f02d760e88d4f409cf": "bob" }
OUTPUT: null
```

**Explanation:** the space is part of the key.

## See your logs

Put `console.log` anywhere in `task10.ts`, then run `npm run try:backend:10` (or open `task10.ts` and press **F5**). It runs Example 1 once and shows only your `console.log` (and the error, if one is thrown). For another example, add its number: `npm run try:backend:10 2`.
