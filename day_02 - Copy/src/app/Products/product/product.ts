import { Component, inject } from '@angular/core';
import { Store } from '../Models/Store';
import { IProduct } from '../Models/iproduct';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AddBorderShadow } from '../../core/directives/add-border-shadow';
import { ProductCard } from "../../Shared/product-card/product-card";
import { ProductService } from '../../core/Services/product-service';
import { ProductList } from "../product-list/product-list";

@Component({
  selector: 'app-product',
  imports: [CommonModule, FormsModule,  ProductList],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {

  public store = new Store(
    "Manar's BookStore",
    ["Cairo", "Alex", "Giza"],
    "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=120&q=80");

  public storeOwn: string = "Manar";

  // private productService = inject(ProductService);

  // constructor(private productService:ProductService) {
  //   this.filterProducts();
  // }

  public products: IProduct[] = [];

  filteredProducts: IProduct[] = [];
  searchTerm: string = '';

  // decrease(p: IProduct) {
  //   this.productService.decrease(p);
  // }


  // filterProducts() {

  //   this.filteredProducts = this.productService.filterProducts(this.searchTerm);
  // }

  showDetails(p: IProduct): void {
    alert(
      ` Product Details\n
    ID       : ${p.id}\n
    Name     : ${p.name}\n
    Price    : $${p.price}\n
    Quantity : ${p.quantity}\n
    Category : ${p.categoryId}`
    );
  }


}


