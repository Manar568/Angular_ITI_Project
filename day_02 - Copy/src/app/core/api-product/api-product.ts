import { Component, inject, OnInit } from '@angular/core';
import { ProductService } from '../Services/product-service';
import { Router } from '@angular/router';
import { IProductt } from '../../Products/Models/iproductt';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-api-product',
  imports: [CommonModule,FormsModule],
  templateUrl: './api-product.html',
  styleUrl: './api-product.css',
})
export class ApiProduct implements OnInit {
  
  private productService = inject(ProductService);
  private router = inject(Router);

  products: IProductt[] = [];
  isLoading: boolean = true;
    searchTerm: string = '';


 ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.isLoading = true;
    this.productService.getallProductsFromApi().subscribe({
      next: (data) => {
        this.products = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading products', err);
        this.isLoading = false;
      }
    });
  }
    onSearch() {
    if (!this.searchTerm.trim()) {
      this.loadProducts(); 
      return;
    }
    this.isLoading = true;
    this.productService.filterProductsFromApi(this.searchTerm).subscribe({
      next: (data: any) => {
        this.products = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
      }
    });
  }

  

}
