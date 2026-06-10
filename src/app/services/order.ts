import { Injectable } from '@angular/core';
import { Order } from '../models/order';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  orders: Order[] = [];

  createOrder(
    items: Product[],
    total: number
  ): void {

    const order: Order = {
      id: Date.now(),
      items: [...items],
      total: total,
      status: 'Confirmed',
      date: new Date().toLocaleString()
    };

    this.orders.push(order);
  }

  getOrders(): Order[] {
    return this.orders;
  }
}