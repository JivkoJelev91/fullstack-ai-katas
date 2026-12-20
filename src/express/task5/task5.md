# Filter Products

**Task ID:** EXPRESS-005 · **File:** `src/express/task5/task5.ts` · **Tests:** `npm run test:express:5` · **Server:** `npm run dev:express:5`

## REQUIREMENT

Write `GET /products`: return `200` `{ "data": [...] }` in the order the products were added. Optional `?category=gear` keeps that category, ignoring upper/lower case. Optional `?inStock=true` / `false` keeps that `inStock` value (query values are strings: `"true"`). Both together: both must match. Other parameters are ignored. `inStock` that is not `true`/`false` → `400` `{ "error": "<any message>" }`.

The app in every example starts with: p1 Trail Shoes (footwear, in stock), p2 Road Shoes (footwear, not), p3 Rain Jacket (apparel, in), p4 Wool Socks (apparel, in), p5 Headlamp (gear, in), p6 Camping Stove (gear, not), p7 water bottle (gear, in), p8 Sleeping Bag (Gear, in).

## Example 1

```text
INPUT:  GET /products?category=gear
OUTPUT: 200 { "data": [ p5, p6, p7, p8 ] }
```

**Explanation:** p8's category is `"Gear"`, and case is ignored.

## Example 2

```text
INPUT:  GET /products?category=gear&inStock=true
OUTPUT: 200 { "data": [ p5, p7, p8 ] }
```

**Explanation:** p6 is gear but not in stock.

## Example 3

```text
INPUT:  GET /products?category=toys
OUTPUT: 200 { "data": [] }
```

**Explanation:** no matches is not an error.

## Example 4

```text
INPUT:  GET /products?inStock=yes   (or ?inStock=1)
OUTPUT: 400 { "error": "inStock must be true or false" }
```

## Try it by hand

Not part of the task. Run `npm run dev:express:5` (restarts on save) and send the requests in `requests.http` (VS Code extension **REST Client**: click **Send Request**). Errors your code throws are printed in the server's terminal.
