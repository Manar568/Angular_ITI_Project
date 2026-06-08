import { Component, inject, Input, OnChanges, SimpleChanges } from '@angular/core';
import { ProductService } from '../../core/Services/product-service';
import { IProduct } from '../Models/iproduct';
import { ProductCard } from "../../Shared/product-card/product-card";
import { Product } from '../product/product';

@Component({
  selector: 'app-product-list',
  imports: [ProductCard],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnChanges {

  @Input() searchTerm: string = '';

  private productService = inject(ProductService);
  
  filteredProducts: IProduct[] = [];

  ngOnChanges(changes: SimpleChanges) {
    if (changes['searchTerm']) {
      this.filteredProducts = this.productService.filterProducts(this.searchTerm);
      console.log('searchTerm changed:', this.searchTerm);
    }
  }

decrease(p: IProduct) {
  this.productService.decrease(p);
}
}