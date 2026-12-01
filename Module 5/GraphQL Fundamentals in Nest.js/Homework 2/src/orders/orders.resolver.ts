import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { Order } from './order.model.js';
import { OrdersService } from './orders.service.js';
import { CreateOrderInput } from './create-order.input.js';
@Resolver()
export class OrdersResolver {
  constructor(private readonly ordersService: OrdersService) {}

  @Query(() => [Order])
  getOrders(): Order[] {
    return this.ordersService.findAll();
  }

  @Mutation(() => Order)
  createOrder(@Args('input') input: CreateOrderInput): Order {
    return this.ordersService.create(input);
  }
}
