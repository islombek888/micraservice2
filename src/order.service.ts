import { Injectable } from '@nestjs/common';

@Injectable()
export class OrderService {
  private orders: any[] = [];

  createOrder(data: any) {
    const newOrder = {
      id: this.orders.length + 1,
      ...data,
    };
    this.orders.push(newOrder);
    return {
      message: 'Order created successfully',
      order: newOrder,
    };
  }
}