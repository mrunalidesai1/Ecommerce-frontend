import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-admin-products',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './admin-products.html',
  styleUrl: './admin-products.css'
})
export class AdminProductsComponent implements OnInit {

  products: Product[] = [];

  product: Product = {
    id: 0,
    name: '',
    description: '',
    price: 0,
    stock: 0,
    imageUrl: '',
    category: ''
  };

  isEdit = false;

  constructor(
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.products =
      this.productService.getProducts();
  }

  saveProduct(): void {

    if (this.isEdit) {

      this.productService
        .updateProduct(this.product);

      this.isEdit = false;

    } else {

      this.productService
        .addProduct(this.product);

    }

    this.loadProducts();
    this.resetForm();
  }

  editProduct(product: Product): void {

    this.product = { ...product };

    this.isEdit = true;
  }

  deleteProduct(id: number): void {

    this.productService
      .deleteProduct(id);

    this.loadProducts();
  }

  resetForm(): void {

    this.product = {
      id: 0,
      name: '',
      description: '',
      price: 0,
      stock: 0,
      imageUrl: '',
      category: ''
    };
  }

}