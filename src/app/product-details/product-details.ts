import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit {
/* Task2
 productName: string = 'Laptop';
  productDescription: string = 'Dell Laptop, Core i7, 16GB RAM';
  productPrice: number = 850;
  discountPercentage: number = 10;
  isAvailable: boolean = true;
  quantity: number = 1;

  decreaseQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  increaseQuantity(): void {
    this.quantity++;
  }

  getFinalPrice(): number {
    return this.productPrice
      (this.productPrice * this.discountPercentage / 100);
  }*/

/*  @Input() productName: string = '';
  @Input() productDescription: string = '';
  @Input() productPrice: number = 0;
  @Input() productAvailability: boolean = false;

  quantity = signal(1);

  increaseQuantity() {
    this.quantity.update(value => value + 1);
  }

  decreaseQuantity() {
    this.quantity.update(value => value > 1 ? value - 1 : 1);
  }

@Output() addToCart = new EventEmitter<{
    productName: string;
    productPrice: number;
    quantity: number;
  }>();

  addProduct() {
    this.addToCart.emit({
      productName: this.productName,
      productPrice: this.productPrice,
      quantity: this.quantity()
    });
  }
*/


/* Task5 */
/* productId: number = 0;
  selectedProduct: any = null;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {

    this.productId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    for (let item of products) {
      if (item.id === this.productId) {
        this.selectedProduct = item;
        break;
      }
    }
  }*/



  productService = inject(ProductService);
  route = inject(ActivatedRoute);//جبت رقم المنتج من الرابط

  productId: number = 0;
  selectedProduct: Product | undefined;

  ngOnInit(): void {

    this.productId = Number(
      this.route.snapshot.paramMap.get('id')//استخرجنا رقم المنتج
    );

    this.selectedProduct =
      this.productService.getProductById(this.productId);//ببعث رقم المنتج للسيرفيس والسيرفيس ببحث عنه وبرجع المنتج المطلوب
  }
}
