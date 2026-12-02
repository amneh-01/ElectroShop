import { Injectable } from "@angular/core";
import { Product } from '../models/product.model';
import { Observable, of } from 'rxjs';
@Injectable({
    providedIn:'root'
})
export class ProductService {
    private products:Product[]=[ {
    id: 1,
    name: 'Laptop',
    description: 'High-performance laptop',
    price: 750,
    category: 'Computers',
    image: "https://i.pinimg.com/736x/d1/58/19/d15819f3493707a883a4bafdb3243181.jpg",
    isAvailable: true,
    discount: 10
  },
  {
    id: 2,
    name: 'Smartphone',
    description: 'Modern smartphone',
    price: 450,
    category: 'Phones',
    image: "https://i.pinimg.com/736x/d1/58/19/d15819f3493707a883a4bafdb3243181.jpg",
    isAvailable: true,
    discount: 5
  },
  {
    id: 3,
    name: 'Headphones',
    description: 'Wireless headphones',
    price: 80,
    category: 'Accessories',
    image: "https://i.pinimg.com/736x/d1/58/19/d15819f3493707a883a4bafdb3243181.jpg",
    isAvailable: false,
    discount: 0
  },
  {
    id: 4,
    name: 'Smart Watch',
    description: 'Digital smart watch',
    price: 120,
    category: 'Wearables',
     image: "https://i.pinimg.com/736x/d1/58/19/d15819f3493707a883a4bafdb3243181.jpg",
    isAvailable: true,
    discount: 15
  },
  {
    id: 5,
    name: 'Keyboard',
    description: 'Mechanical keyboard',
    price: 45,
    category: 'Accessories',
        image: "https://i.pinimg.com/736x/d1/58/19/d15819f3493707a883a4bafdb3243181.jpg",
    isAvailable: true,
    discount: 0
  },
  {
    id: 6,
    name: 'Mouse',
    description: 'Wireless mouse',
    price: 25,
    category: 'Accessories',
    image: 'https://i.pinimg.com/736x/d1/58/19/d15819f3493707a883a4bafdb3243181.jpg',
    isAvailable: false,
    discount: 0
  },
  {
    id: 7,
    name: 'Tablet',
    description: 'Portable tablet',
    price: 300,
    category: 'Tablets',
    image: 'https://i.pinimg.com/736x/d1/58/19/d15819f3493707a883a4bafdb3243181.jpg',
    isAvailable: true,
    discount: 10
  },
  {
    id: 8,
    name: 'Monitor',
    description: 'Full HD monitor',
    price: 200,
    category: 'Computers',
    image: "https://i.pinimg.com/736x/d1/58/19/d15819f3493707a883a4bafdb3243181.jpg",
    isAvailable: false,
    discount: 0
  }];

  getProducts():Product[]{
    return this.products;
  }
  getProductById(id: number):Product|undefined{
    return this.products.find(p=>p.id===id);

  }
  addProduct(product: Product):void{
    this.products.push(product);

  }
  updateProduct(id: number, updatedProduct: Product):void{
      let index = this.products.findIndex(p => p.id === id);

    if (index !== -1) {
    this.products[index] = updatedProduct;
    }
  }
  deleteProduct(id: number):void{
    this.products=this.products.filter(p=>p.id!==id);
  }
  getProductsObservable():Observable<Product[]> {
    return of(this.products);
  }
  getProductCount():Observable<number>{
    return of(this.products.length);
  }
  getAvailableProductCount():Observable<number>{
    return of(this.products.filter(p => p.isAvailable).length);
  }
}
