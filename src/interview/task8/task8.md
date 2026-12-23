# Fix the Search

**Task ID:** INT-008 · **File:** `src/interview/task8/task8.ts` · **Tests:** `npm run test:interview:8` · **Try:** F5 or `npm run try:interview:8`

## REQUIREMENT

In some interviews you get broken code: read it, run the tests, and fix one bug at a time. `search(docs, query)` is already written, but it has 3 bugs. It must return the docs that match the query:

- A doc matches when its `text` contains **every** word of `query`. The words of `query` are separated by one space.
- Upper and lower case don't matter.
- The docs are sorted by `title`, from A to Z.

## Example 1

```text
INPUT:  docs  = [
                  { title: "Cars", text: "a red car" },
                  { title: "Bikes", text: "My red bike, not a CAR" },
                  { title: "Apples", text: "a red apple" },
                ]
        query = "Red car"
OUTPUT: [
          { title: "Bikes", text: "My red bike, not a CAR" },
          { title: "Cars", text: "a red car" },
        ]
```

**Explanation:** both have "red" and "car". Apples has no "car". Bikes comes before Cars.

## Example 2

```text
INPUT:  docs  = [
                  { title: "Notes", text: "call Ann" },
                  { title: "Bill", text: "TRAIN TICKET, 30 euros" },
                ]
        query = "train ticket"
OUTPUT: [
          { title: "Bill", text: "TRAIN TICKET, 30 euros" },
        ]
```

**Explanation:** upper and lower case don't matter.

## Example 3

```text
INPUT:  docs  = [
                  { title: "Zoo", text: "cheap tickets" },
                  { title: "Museum", text: "cheap tickets on Sunday" },
                ]
        query = "cheap Sunday"
OUTPUT: [
          { title: "Museum", text: "cheap tickets on Sunday" },
        ]
```

**Explanation:** Zoo has "cheap" but not "Sunday", so it doesn't match.

## Example 4

```text
INPUT:  docs  = [
                  { title: "Lunch", text: "soup and bread" },
                  { title: "Dinner", text: "soup and fish" },
                  { title: "Snack", text: "soup in a cup" },
                ]
        query = "soup"
OUTPUT: [
          { title: "Dinner", text: "soup and fish" },
          { title: "Lunch", text: "soup and bread" },
          { title: "Snack", text: "soup in a cup" },
        ]
```

**Explanation:** all three match; they are sorted by title.

## See your logs

Put `console.log` anywhere in `task8.ts`, then run `npm run try:interview:8` (or open `task8.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:interview:8 2`.
