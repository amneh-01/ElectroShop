import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../services/product.service';
import { CustomerOrder } from '../models/product.model';

@Component({ selector: 'app-cart', standalone: false, templateUrl: './cart.html', styleUrl: './cart.css' })
export class Cart {
  readonly service = inject(ProductService);
  private readonly router = inject(Router);
  name = ''; email = ''; phone = ''; address = '';
  submitting = false; error = '';
  get items() { return this.service.cartItems; }
  get total() { return this.service.cartTotal; }
  submit(): void {
    if (!this.items.length || this.submitting) return;
    const order: CustomerOrder = { name: this.name, email: this.email, phone: this.phone, address: this.address, items: this.items, total: this.total };
    this.submitting = true; this.error = '';
    this.service.submitOrder(order).subscribe({
      next: (response: any) => {
        sessionStorage.setItem('lastOrder', JSON.stringify({ ...order, orderId: response.id }));
        this.service.clearCart(); this.router.navigate(['/order-confirmation']);
      },
      error: () => { this.error = 'The order could not be submitted. Please try again.'; this.submitting = false; },
    });
  }
}
