# Homework 1 - Using Enum in GraphQL

## Requirements
- Define a TypeScript enum `ProductStatus`: `IN_STOCK`, `OUT_OF_STOCK`, `DISCONTINUED`.
- Register it with `registerEnumType()` from `@nestjs/graphql`.
- Add a `status` field to the Product model using this enum.
- Verify the automatically generated `src/schema.gql`.

## Run

```bash
npx --yes --package=npm@11 npm ci
npm run start:dev
```

Open `http://localhost:3000/graphql`.

```graphql
query {
  getProducts { id name status }
}
```

```graphql
mutation {
  createProduct(input: {name: "Gaming Mouse", price: 500000, status: IN_STOCK}) {
    id name status
  }
}
```

Try replacing `IN_STOCK` with `HELLO`: GraphQL should reject it.
