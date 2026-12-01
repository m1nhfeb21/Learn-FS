import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class OrderItem {
  @Field(() => Int)
  productId: number;

  @Field(() => Int)
  quantity: number;
}
