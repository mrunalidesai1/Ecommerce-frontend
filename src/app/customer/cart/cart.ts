import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Product } from '../../models/product';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class CartComponent implements OnInit {

  cartItems: Product[] = [];
  total = 0;

  constructor(
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {

    this.cartItems =
      this.cartService.getCartItems();

    this.total = this.cartItems.reduce(
      (sum, item) => sum + item.price,
      0
    );
  }

  remove(id: number): void {
    this.cartService.removeFromCart(id);
    this.loadCart();
  }
}