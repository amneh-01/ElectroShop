import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({ selector: 'app-order-confirmation', standalone: false, templateUrl: './order-confirmation.html', styleUrl: './order-confirmation.css' })
export class OrderConfirmation implements OnInit {
  order: any;
  constructor(@Inject(PLATFORM_ID) private readonly platformId: object) {}
  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    try { this.order = JSON.parse(sessionStorage.getItem('lastOrder') ?? 'null'); } catch { this.order = null; }
  }
}
