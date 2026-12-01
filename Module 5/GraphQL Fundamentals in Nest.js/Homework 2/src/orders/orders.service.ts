import { Injectable } from '@nestjs/common';
import { Order } from './order.model.js';
import { CreateOrderInput } from './create-order.input.js';
@Injectable()
export class OrdersService {
  private orders: Order[] = [];
  private idCounter = 1;

  findAll(): Order[] {
    return this.orders;
  }

  create(input: CreateOrderInput): Order {
    const order: Order = {
      id: this.idCounter++,
      ...input,
    };
    this.orders.push(order);

    return order;
  }
}
