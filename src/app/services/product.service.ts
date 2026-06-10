import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private products: Product[] = [
    {
      id: 1,
      name: 'HP Gaming Laptop',
      description: '16GB RAM | RTX Graphics',
      price: 65000,
      stock: 5,
      imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600',
      category: 'Electronics'
    },
    {
      id: 2,
      name: 'iPhone 15',
      description: '128GB Storage',
      price: 79000,
      stock: 8,
      imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600',
      category: 'Electronics'
    }
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {

    return this.products.find(
      product => product.id === id
    );
  }

  addProduct(product: Product): void {

    product.id = Date.now();

    this.products.push({
      ...product
    });
  }

  updateProduct(updatedProduct: Product): void {

    const index = this.products.findIndex(
      p => p.id === updatedProduct.id
    );

    if (index !== -1) {

      this.products[index] =
        updatedProduct;

    }
  }

  deleteProduct(id: number): void {

    this.products =
      this.products.filter(
        product => product.id !== id
      );
  }
}