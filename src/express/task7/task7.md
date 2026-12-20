# Sort Products

**Task ID:** EXPRESS-007 · **File:** `src/express/task7/task7.ts` · **Tests:** `npm run test:express:7` · **Server:** `npm run dev:express:7`

## REQUIREMENT

Write `GET /products?sort=...`: return `200` `{ "data": [...] }`. Without `sort`, the order added. `sort` is one of: `price` (cheapest first), `-price`, `rating` (lowest first), `-rating`, `name` (A → Z, case ignored), `-name`. Same value → the smaller `id` first (also for the `-` sorts). Any other value → `400` `{ "error": "<any message>" }`. Don't change the stored order: sort a copy `[...products].sort(...)`.

The app in every example: p1 Trail Shoes 12999 / 4.6, p2 Road Shoes 10999 / 4.2, p3 Rain Jacket 8999 / 4.1, p4 Wool Socks 1499 / 4.6, p5 Headlamp 3999 / 4.5, p6 Camping Stove 8999 / 4.3, p7 water bottle 1999 / 4.0, p8 Sleeping Bag 15999 / 4.9 (priceCents / rating).

## Example 1

```text
INPUT:  GET /products?sort=price
OUTPUT: 200 { "data": [ p4, p7, p5, p3, p6, p2, p1, p8 ] }
```

**Explanation:** p3 and p6 both cost 8999, so p3 (smaller id) first.

## Example 2

```text
INPUT:  GET /products?sort=-rating
OUTPUT: 200 { "data": [ p8, p1, p4, p5, p6, p2, p3, p7 ] }
```

**Explanation:** p1 and p4 both have 4.6, so p1 first.

## Example 3

```text
INPUT:  GET /products?sort=name
OUTPUT: 200 { "data": [ p6, p5, p3, p2, p8, p1, p7, p4 ] }
```

**Explanation:** "water bottle" sorts as if it were "Water bottle".

## Example 4

```text
INPUT:  GET /products?sort=popularity   (or ?sort=, ?sort=Price)
OUTPUT: 400 { "error": "Invalid sort" }
```

## Try it by hand

Not part of the task. Run `npm run dev:express:7` (restarts on save) and send the requests in `requests.http` (VS Code extension **REST Client**: click **Send Request**). Errors your code throws are printed in the server's terminal.
