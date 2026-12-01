import { Component } from '@angular/core';
export const products: {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  isAvailable: boolean;
  category: string;
  discount?: number;
}[] = [
  {
    id: 1,
    name: "Laptop",
    description: "High-performance laptop",
    price: 750,
    image: "https://static.vecteezy.com/system/resources/thumbnails/035/546/654/small_2x/ai-generated-vibrant-display-high-performance-gaming-ai-generated-laptop-template-photo.jpg",
    isAvailable: true,
    category: "Computers",
    discount: 10
  },
  {
    id: 2,
    name: "Smartphone",
    description: "Latest smartphone",
    price: 450,
    image: "https://static.vecteezy.com/system/resources/thumbnails/035/546/654/small_2x/ai-generated-vibrant-display-high-performance-gaming-ai-generated-laptop-template-photo.jpg",
    isAvailable: true,
    category: "Electronics",
    discount: 10
  },
  {
    id: 3,
    name: "Headphones",
    description: "Wireless headphones",
    price: 80,
    image: "https://static.vecteezy.com/system/resources/thumbnails/035/546/654/small_2x/ai-generated-vibrant-display-high-performance-gaming-ai-generated-laptop-template-photo.jpg",
    isAvailable: true,
    category: "Accessories",
    discount: 10
  },
  {
    id: 4,
    name: "Smart Watch",
    description: "Smart fitness watch",
    price: 180,
    image: "https://static.vecteezy.com/system/resources/thumbnails/035/546/654/small_2x/ai-generated-vibrant-display-high-performance-gaming-ai-generated-laptop-template-photo.jpg",
    isAvailable: true,
    category: "Accessories",
    discount: 20
  },
  {
    id: 5,
    name: "Tablet",
    description: "Portable touchscreen tablet",
    price: 300,
    image: "https://static.vecteezy.com/system/resources/thumbnails/035/546/654/small_2x/ai-generated-vibrant-display-high-performance-gaming-ai-generated-laptop-template-photo.jpg",
    isAvailable: false,
    category: "Electronics",
    discount: 5
  },
  {
    id: 6,
    name: "Keyboard",
    description: "Computer keyboard",
    price: 65,
    image: "https://static.vecteezy.com/system/resources/thumbnails/035/546/654/small_2x/ai-generated-vibrant-display-high-performance-gaming-ai-generated-laptop-template-photo.jpg",
    isAvailable: true,
    category: "Accessories"
  }
];
@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {

   products = products;
}
