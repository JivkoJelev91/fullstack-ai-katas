# Search Products

**Task ID:** EXPRESS-006 · **File:** `src/express/task6/task6.ts` · **Tests:** `npm run test:express:6` · **Server:** `npm run dev:express:6`

## REQUIREMENT

Write `GET /products`: return `200` `{ "data": [...] }` in the order added. Optional: `?q=camp` keeps products whose `name` or one of whose `tags` contains the text (case ignored, `q` trimmed first); `?minPrice=4000` keeps `priceCents >= 4000`; `?maxPrice=9000` keeps `priceCents <= 9000`. All given must match. `minPrice`/`maxPrice` not a whole number `>= 0`, or `minPrice > maxPrice` → `400` `{ "error": "<any message>" }`.

The app in every example: p1 Trail Shoes 12999 (running, outdoor), p2 Road Shoes 10999 (running), p3 Rain Jacket 8999 (outdoor, waterproof), p4 Wool Socks 1499 (winter), p5 Headlamp 3999 (camping, night), p6 Camping Stove 8999 (camping, cooking), p7 water bottle 1999 (hydration), p8 Sleeping Bag 15999 (camping, winter).

## Example 1

```text
INPUT:  GET /products?q=camp
OUTPUT: 200 { "data": [ p5, p6, p8 ] }
```

**Explanation:** p5 and p8 by the tag `camping`, p6 by its name.

## Example 2

```text
INPUT:  GET /products?minPrice=4000&maxPrice=9000
OUTPUT: 200 { "data": [ p3, p6 ] }
```

## Example 3

```text
INPUT:  GET /products?q=camp&maxPrice=9000
OUTPUT: 200 { "data": [ p5, p6 ] }
```

**Explanation:** p8 matches `camp` but costs too much.

## Example 4

```text
INPUT:  GET /products?minPrice=-1   (or ?maxPrice=abc, ?minPrice=9.5)
OUTPUT: 400 { "error": "minPrice must be a whole number >= 0" }
```

**Explanation:** `Number("abc")` is `NaN`, and `Number.isInteger(NaN)` is `false`.

## Example 5

```text
INPUT:  GET /products?minPrice=5000&maxPrice=1000
OUTPUT: 400 { "error": "minPrice must not be bigger than maxPrice" }
```

## Try it by hand

Not part of the task. Run `npm run dev:express:6` (restarts on save) and send the requests in `requests.http` (VS Code extension **REST Client**: click **Send Request**). Errors your code throws are printed in the server's terminal.
