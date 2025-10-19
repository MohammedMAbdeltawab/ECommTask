import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { HttpHeaders } from '@angular/common/http';
import { Product, CreateProductDto, UpdateProductDto,PaginatedProducts } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'https://localhost:7056/api/Product'; // Update port to match your backend

  constructor(private http: HttpClient) { }

  
  // Get all products

getAllProducts(): Observable<PaginatedProducts> {
  return this.http.get<PaginatedProducts>(this.apiUrl);
}


  // Get product by ID
  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  // Create new product
createProduct(product: CreateProductDto): Observable<Product> {
  console.log("GaAAAAAAAAAAAAAAAAAAAAAAAd");
  const headers = new HttpHeaders({
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  });

  return this.http.post<Product>(this.apiUrl, product, { headers });
}


  // Update existing product
  updateProduct(id: number, product: UpdateProductDto): Observable<Product> {
    return this.http.put<Product>(`${this.apiUrl}/${id}`, product);
  }

  // Delete product
  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
