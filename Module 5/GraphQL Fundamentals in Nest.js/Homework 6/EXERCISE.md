# Homework 6 - GraphQL Subscriptions (Real-time)

- Enable subscriptions using `subscriptions: { 'graphql-ws': true }` (the modern equivalent of the old `installSubscriptionHandlers` setting).
- Use `PubSub` from `graphql-subscriptions`.
- Publish `productCreated` after creating a product in the mutation.
- Expose `@Subscription(() => Product)` using `asyncIterableIterator()`.

## Run

```bash
npx --yes --package=npm@11 npm ci
npm run start:dev
```

Open http://localhost:3000/graphql in two browser tabs.

Tab 1: start the subscription and leave it running.

```graphql
subscription {
  productCreated { id name price status }
}
```

Tab 2: create a product.

```graphql
mutation {
  createProduct(input: {name: "Gaming Monitor", price: 3500000, status: IN_STOCK}) {
    id name price status
  }
}
```

Tab 1 should receive the newly created product without refreshing. The generated schema contains `type Subscription { productCreated: Product! }`.

The in-memory PubSub is intended for a single-process lab; distributed deployments require a shared event transport.
