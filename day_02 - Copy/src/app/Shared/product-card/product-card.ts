import { Component, EventEmitter, inject, Input, input, Output } from '@angular/core';
import { IProduct } from '../../Products/Models/iproduct';
import { CommonModule } from '@angular/common';
import { AppHoverCard } from '../../core/directives/app-hover-card';
import { AddBorderShadow } from "../../core/directives/add-border-shadow";
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-card',
  imports: [CommonModule, AppHoverCard, AddBorderShadow, RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {

  @Input() productItem!:IProduct;
  @Output() decreased =new EventEmitter<IProduct>();
  // @Output() detail =new EventEmitter<IProduct>();
 private router = inject(Router);



  decrease(prd:IProduct){
    this.decreased.emit(prd);

  }

   showDetails(prd: IProduct) {
    this.router.navigate(['/products', prd.id]); // ✅ بينقل لـ /products/1001
  }
//  showDetails(prd:IProduct){
//  this.detail.emit(prd);
//   }


  }




