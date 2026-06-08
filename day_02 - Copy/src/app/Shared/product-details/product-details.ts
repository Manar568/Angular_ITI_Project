import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { IProduct } from '../../Products/Models/iproduct';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../core/Services/product-service';

@Component({
  selector: 'app-product-details',
  imports: [CommonModule,RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})

export class ProductDetails {

  // @Input() product!: IProduct;       
  // @Output() closeDetail = new EventEmitter<void>();

  // onClose() {
  //   this.closeDetail.emit();
  // }


  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);

  product: IProduct | undefined;

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id')); 
    this.product = this.productService.getProductById(id);     
  }


}
