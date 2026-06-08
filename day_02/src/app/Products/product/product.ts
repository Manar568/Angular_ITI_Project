import { Component } from '@angular/core';
import { Store } from '../Models/Store';
import { IProduct } from '../Models/iproduct';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product',
  imports: [CommonModule,FormsModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {

public store =new Store(  
  "Manar's BookStore",
  ["Cairo", "Alex", "Giza"],
  "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=120&q=80");
public storeOwn:string="Manar";


constructor(){
  this.filterProducts();
}
public products:IProduct[]=[

 {
    id: 1001,
    name: "Clean Code",
    quantity: 0,
    price: 29.99,
    img: "https://covers.openlibrary.org/b/id/8228691-L.jpg",
    categoryId: 1
  },
  {
    id: 1002,
    name: "The Pragmatic Programmer",
    quantity: 1,
    price: 34.99,
    img: "https://covers.openlibrary.org/b/id/9003187-L.jpg",
    categoryId: 1
  },
  {
    id: 1003,
    name: "Design Patterns",
    quantity: 7,
    price: 39.99,
    img: "https://covers.openlibrary.org/b/id/7003970-L.jpg",
    categoryId: 2
  },
  {
    id: 1004,
    name: "The Clean Coder",
    quantity: 11,
    price: 24.99,
    img: "https://covers.openlibrary.org/b/id/8228692-L.jpg",
    categoryId: 1
  },
  {
    id: 1005,
    name: "Refactoring",
    quantity: 2,
    price: 44.99,
    img: "https://covers.openlibrary.org/b/id/8739161-L.jpg",
    categoryId: 2
  },
  {
    id: 1006,
    name: "Introduction to Algorithms",
    quantity: 3,
    price: 89.99,
    img: "https://covers.openlibrary.org/b/id/8739161-L.jpg",
    categoryId: 3
  }
];

decrease(p:IProduct){
 if (p.quantity > 0) {
      p.quantity--;
    }
}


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

filteredProducts:IProduct[] = [];
  searchTerm: string = '';



filterProducts(){
  if(!this.searchTerm.trim()){
    this.filteredProducts=this.products;
    return;
  }
  else{

    this.filteredProducts=this.products.filter(
      (p)=>p.name.toLowerCase().includes(this.searchTerm.toLowerCase()),
    );
  }




}

}
