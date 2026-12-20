# Products from an Async Catalog

**Task ID:** EXPRESS-009 · **File:** `src/express/task9/task9.ts` · **Tests:** `npm run test:express:9` · **Server:** `npm run dev:express:9`

## REQUIREMENT

Write `GET /products` (`200` `{ "data": [...all] }`) and `GET /products/:id` (`200` the product, or `404` `{ "error": "<any message>" }`). Both call `await deps.catalog.getAll()` on every request (don't keep the result). If it throws → `500` `{ "error": "Something went wrong" }`, never the original message (it can hold secrets). Catch it with `try/catch` in each handler, or with an error middleware (4 parameters, after the routes).

## Example 1

```text
INPUT:  GET /products
OUTPUT: 200 { "data": [ { "id": "p1", … }, { "id": "p2", … }, … ] }
```

## Example 2

```text
INPUT:  GET /products/p5
OUTPUT: 200 { "id": "p5", "name": "Headlamp", "category": "gear", "priceCents": 3999, "rating": 4.5,
              "inStock": true, "tags": ["camping", "night"] }
```

## Example 3

```text
INPUT:  GET /products/p99
OUTPUT: 404 { "error": "Product not found" }
```

## Example 4

```text
INPUT:  GET /products   (or GET /products/p5) when getAll() throws
OUTPUT: 500 { "error": "Something went wrong" }
```

## Try it by hand

Not part of the task. Run `npm run dev:express:9` (restarts on save) and send the requests in `requests.http` (VS Code extension **REST Client**: click **Send Request**). Errors your code throws are printed in the server's terminal.
