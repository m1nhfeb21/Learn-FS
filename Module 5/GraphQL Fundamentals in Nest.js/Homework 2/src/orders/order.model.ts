import { ObjectType, Field, Int } from '@nestjs/graphql';
import { OrderItem } from './order-item.model.js';

@ObjectType()
export class Order {
  @Field(() => Int)
  id: number;

  @Field()
  customerName: string;

  @Field(() => [OrderItem])
  items: OrderItem[];
}
