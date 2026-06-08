import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IProductt } from '../../Products/Models/iproductt';
import { IProduct } from '../../Products/Models/iproduct';

@Injectable({
  providedIn: 'root',
})
export class ProductService {

private http=inject(HttpClient);

private apiUrl = 'https://api.escuelajs.co/api/v1/products';



getallProductsFromApi():Observable<IProductt[]>{
  return this.http.get<IProductt[]>(this.apiUrl);
}

getProductByIdFromApi(id:number):Observable<IProductt>{
  return this.http.get<IProductt>(`${this.apiUrl}/${id}`);
}

filterProductsFromApi(searchTerm: string): Observable<IProduct[]> {
    return this.http.get<IProduct[]>(`${this.apiUrl}?title=${searchTerm}`);
  }
















  
  private products:IProduct[]=[
  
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

  getAllProducts(){
    return [...this.products];

  }
  getProductById(id:number):IProduct|undefined{
 return this.products.find((p)=>p.id===id);
  }

  decrease(prd:IProduct){
    const found =this.products.find((p)=>p.id===prd.id);
   if(found){
    found.quantity--;
   }
  }


  filterProducts(searchTerm: string): IProduct[]{

     let filteredProducts:IProduct[] = [];
       if(!searchTerm.trim()){
    filteredProducts=this.products;
  }
  else{

    filteredProducts=this.products.filter(
      (p)=>p.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );

  }



    return filteredProducts;


  }


  
}
