# Homework 2 - Nested Input Types

- Create `CreateOrderInput` containing an array of `CreateOrderItemInput`.
- Define the nested relationship using code-first decorators.
- Verify the mutation using GraphiQL and the generated schema.

## Run

```bash
npx --yes --package=npm@11 npm ci
npm run start:dev
```

Open http://localhost:3000/graphql.

```graphql
mutation {
  createOrder(input: {
    customerName: "Nguyen Van A"
    items: [
      { productId: 1, quantity: 2 }
      { productId: 2, quantity: 3 }
    ]
  }) {
    id
    customerName
    items { productId quantity }
  }
}
```

Use `query { getOrders { id customerName items { productId quantity } } }` to retrieve orders. Data is stored in memory for this lab; stock and business validation are not implemented.
