import { Component,signal } from '@angular/core';

@Component({
  selector: 'app-categories',
  standalone: false,
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories {

  categories = signal<string[]>([]);
  isLoading = signal(true);

  ngOnInit(): void {
    setTimeout(() => {
      this.categories.set(["Computers", "Electronics", "Accessories"]);
      this.isLoading.set(false);  }, 1000);
  }
}

