import { InputType, Field, Float } from '@nestjs/graphql';
import { ProductStatus } from './product-status.enum.js';
@InputType()
export class CreateProductInput {
  @Field()
  name: string;

  @Field(() => Float)
  price: number;

  @Field({ nullable: true })
  description?: string;

  @Field(() => ProductStatus)
  status: ProductStatus;
}
