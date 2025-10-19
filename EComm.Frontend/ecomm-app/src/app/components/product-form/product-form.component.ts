import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CreateProductDto, UpdateProductDto } from '../../models/product.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.css'
})
export class ProductFormComponent implements OnInit {
  productForm: FormGroup;
  isEditMode = false;
  productId: number | null = null;
  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      description: ['', [Validators.required]],
      price: [0, [Validators.required, Validators.min(0)]],
      stockQuantity: [0, [Validators.required, Validators.min(0)]],
      categoryId: [1, [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.productId = +params['id'];
        this.loadProduct(this.productId);
      }
    });
  }

  loadProduct(id: number): void {
    this.loading = true;
    this.productService.getProductById(id).subscribe({
      next: (product) => {
        this.productForm.patchValue({
          name: product.name,
          description: product.description,
          price: product.price,
          stockQuantity: product.stockQuantity,
          categoryId: product.categoryId
        });
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = 'Error loading product. Please try again.';
        this.loading = false;
        console.error('Error loading product:', error);
      }
    });
  }

  onSubmit(): void {
    if (this.productForm.invalid) {
      this.errorMessage = 'Please fill in all required fields correctly.';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    if (this.isEditMode && this.productId) {
      const updateDto: UpdateProductDto = {
        id: this.productId,
        ...this.productForm.value
      };

      this.productService.updateProduct(this.productId, updateDto).subscribe({
        next: () => {
          this.successMessage = 'Product updated successfully!';
          setTimeout(() => this.router.navigate(['/products']), 1500);
        },
        error: (error) => {
          this.errorMessage = 'Error updating product. Please try again.';
          this.loading = false;
          console.error('Error updating product:', error);
        }
      });
    } else {
      const createDto: CreateProductDto = this.productForm.value;

      this.productService.createProduct(createDto).subscribe({
        next: () => {
          this.successMessage = 'Product created successfully!';
          setTimeout(() => this.router.navigate(['/products']), 1500);
        },
        error: (error) => {
          this.errorMessage = 'Error creating product. Please try again.';
          this.loading = false;
          console.error('Error creating product:', error);
        }
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/products']);
  }
}
