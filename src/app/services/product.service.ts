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
    },
     {
    id: 3,
    name: 'Matte Lipstick Set',
    description: 'Long-lasting waterproof lipstick set',
    price: 999,
    stock: 20,
    imageUrl: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600',
    category: 'Makeup'
  },
  {
    id: 4,
    name: 'Makeup Brush Kit',
    description: 'Professional 12-piece brush set',
    price: 1499,
    stock: 15,
    imageUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600',
    category: 'Makeup'
  },
  {
    id: 5,
    name: 'Skin Care Combo',
    description: 'Face wash, serum and moisturizer',
    price: 1899,
    stock: 12,
    imageUrl: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600',
    category: 'Beauty'
  },
  {
    id: 6,
    name: 'Decorative Flower Vase',
    description: 'Modern ceramic vase for home decoration',
    price: 1299,
    stock: 10,
    imageUrl: 'https://images.unsplash.com/photo-1517705008128-361805f42e86?w=600',
    category: 'Home Decor'
  },
  {
    id: 7,
    name: 'Wall Art Frame',
    description: 'Elegant canvas wall painting',
    price: 2499,
    stock: 8,
    imageUrl: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600',
    category: 'Home Decor'
  },
  {
    id: 8,
    name: 'Scented Candle Set',
    description: 'Relaxing aromatic candles pack',
    price: 799,
    stock: 25,
    imageUrl: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600',
    category: 'Home Decor'
  },
  {
    id: 9,
    name: 'Women Handbag',
    description: 'Stylish premium leather handbag',
    price: 2199,
    stock: 18,
    imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600',
    category: 'Fashion'
  },
  {
    id: 10,
    name: 'Women Sneakers',
    description: 'Comfortable casual sneakers',
    price: 2999,
    stock: 14,
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
    category: 'Footwear'
  },
  {
    id: 11,
    name: 'Luxury Perfume',
    description: 'Premium floral fragrance',
    price: 3499,
    stock: 10,
    imageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600',
    category: 'Beauty'
  },
  {
    id: 12,
    name: 'Indoor Plant Pot',
    description: 'Decorative indoor plant with pot',
    price: 899,
    stock: 22,
    imageUrl: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600',
    category: 'Home Decor'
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