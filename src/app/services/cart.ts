import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartItems: Product[] = [];

  addToCart(product: Product): void {
    this.cartItems.push(product);
  }

  getCartItems(): Product[] {
    return this.cartItems;
  }

  removeFromCart(id: number): void {
    this.cartItems = this.cartItems.filter(
      item => item.id !== id
    );
  }

  clearCart(): void {
    this.cartItems = [];
  }
}