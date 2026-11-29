# Homework 2 — Advanced Query Parameter (Pagination & Sort)

- PaginationDto: page, limit, sortBy, sortOrder.
- @Type(() => Number) converts page and limit to numbers; class-validator checks the input.
- Controller logs values and typeof; Service sorts before slicing the requested page.

## Run

```bash
npm ci
npm run start:dev
```

GET http://localhost:3000/products?page=2&limit=5&sortBy=price&sortOrder=desc

Expected terminal output:

```text
PaginationDto { page: 2, limit: 5, sortBy: 'price', sortOrder: 'desc' }
Page: 2
Page type: number
Limit: 5
Limit type: number
```

Products are stored in memory. Create sample products via POST /products before testing pagination. An empty list or a page beyond the last page is valid.

Build, TypeScript type-check and nine HTTP query tests passed with five sample products: ascending/descending price, second page, defaults and invalid page/limit/sort parameters.
