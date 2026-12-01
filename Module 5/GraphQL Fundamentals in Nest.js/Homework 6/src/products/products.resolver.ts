import {
  Resolver,
  Query,
  Args,
  Int,
  Mutation,
  Subscription,
} from '@nestjs/graphql';
import { Product } from './product.model.js';
import { ProductsService } from './products.service.js';
import { CreateProductInput } from './create-product.input.js';
import { PubSub } from 'graphql-subscriptions';

const pubsub = new PubSub();
@Resolver(() => Product)
export class ProductsResolver {
  constructor(private readonly productService: ProductsService) {}

  @Query(() => [Product])
  getProducts(): Product[] {
    return this.productService.findAll();
  }
  @Query(() => Product, { nullable: true })
  getProduct(@Args('id', { type: () => Int }) id: number): Product | null {
    return this.productService.findOne(id);
  }
  @Mutation(() => Product)
  async createProduct(
    @Args('input') input: CreateProductInput,
  ): Promise<Product> {
    const product = this.productService.create(input);

    await pubsub.publish('productCreated', {
      productCreated: product,
    });

    return product;
  }

  @Subscription(() => Product)
  productCreated() {
    return pubsub.asyncIterableIterator('productCreated');
  }
}
