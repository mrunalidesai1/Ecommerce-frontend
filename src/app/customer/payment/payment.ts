import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Product } from '../../models/product';
import { CartService } from '../../services/cart';
import { OrderService } from '../../services/order';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './payment.html',
  styleUrl: './payment.css'
})
export class PaymentComponent implements OnInit {

  paymentMethod = '';
  paymentStatus = '';
  total = 0;

  cartItems: Product[] = [];

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.cartItems =
      this.cartService.getCartItems();

    this.total = this.cartItems.reduce(
      (sum, item) => sum + item.price,
      0
    );
  }

  pay(): void {

    if (!this.paymentMethod) {
      alert('Select Payment Method');
      return;
    }

    this.paymentStatus = 'SUCCESS';

    this.orderService.createOrder(
      this.cartItems,
      this.total
    );

    this.cartService.clearCart();

    setTimeout(() => {
      this.router.navigate(['/orders']);
    }, 1000);
  }
}