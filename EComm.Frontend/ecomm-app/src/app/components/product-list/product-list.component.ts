import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  loading = false;
  errorMessage = '';

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.loadProducts();
  }

loadProducts(): void {
  this.loading = true;
  this.errorMessage = '';

  this.productService.getAllProducts().subscribe({
    next: (data) => {
      this.products = data.items; // ✅ Extract the actual product list
      this.loading = false;
    },
    error: (error) => {
      this.errorMessage = 'Error loading products. Please try again.';
      this.loading = false;
      console.error('Error loading products:', error);
    }
  });
}


  deleteProduct(id: number): void {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          this.loadProducts(); // Reload the list after deletion
        },
        error: (error) => {
          this.errorMessage = 'Error deleting product. Please try again.';
          console.error('Error deleting product:', error);
        }
      });
    }
  }
}
