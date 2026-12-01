import { InputType, Field } from '@nestjs/graphql';
import { CreateOrderItemInput } from './create-order-item.input.js';

@InputType()
export class CreateOrderInput {
  @Field()
  customerName: string;

  @Field(() => [CreateOrderItemInput])
  items: CreateOrderItemInput[];
}
