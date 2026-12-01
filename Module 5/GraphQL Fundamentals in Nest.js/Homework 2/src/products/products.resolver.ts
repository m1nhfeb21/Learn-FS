import { Resolver, Query, Args, Int, Mutation } from '@nestjs/graphql';
import { Product } from './product.model.js';
import { ProductsService } from './products.service.js';
import { CreateProductInput } from './create-product.input.js';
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
  createProduct(@Args('input') input: CreateProductInput): Product {
    return this.productService.create(input);
  }
}
