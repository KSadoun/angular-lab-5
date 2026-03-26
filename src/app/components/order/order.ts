import { Component } from '@angular/core';
import { Courses } from '../courses/courses';
import { FormsModule } from '@angular/forms';
import { Category } from '../../models/category';

@Component({
  selector: 'app-order',
  imports: [Courses, FormsModule],
  templateUrl: './order.html',
  styleUrl: './order.css',
})
export class Order {
  categories: Category[];
  receivedPrice: number = 0;

  constructor() {
    this.categories = [
      { id: 1, name: 'Frontend' },
      { id: 2, name: 'Backend' },
      { id: 3, name: 'Mobile' },
      { id: 4, name: 'DevOps' }
    ];
  }

  selectedCategoryId:number = 0;

  setOrderPrice(price: number) {
      console.log('Order price updated:', price);
      this.receivedPrice = price;
  }

}
