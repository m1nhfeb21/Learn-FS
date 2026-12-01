import { ObjectType, Field, Int, Float } from '@nestjs/graphql';
import { ProductStatus } from './product-status.enum.js';
@ObjectType()
export class Product {
  @Field(() => Int)
  id: number;

  @Field()
  name: string;

  @Field(() => Float)
  price: number;

  @Field({ nullable: true })
  description?: string;

  @Field(() => ProductStatus)
  status: ProductStatus;
}
