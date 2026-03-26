

import { Component, inject } from '@angular/core';
import { CategoriesService } from '../../services/categories/categories-api';
import { AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CoursesApi } from '../../services/courses/courses-api';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-course',
  imports: [AsyncPipe, FormsModule],
  templateUrl: './add-course.html',
  styleUrl: './add-course.css',
})
export class AddCourse {
  private categoriesApi = inject(CategoriesService);
  categories = this.categoriesApi.getAllCategories();
  coursesApi = inject(CoursesApi);
  router = inject(Router);

  courseName: string = '';
  seatsAvailable: number | null = null;
  price: number | null = null;
  instructor: string = '';
  selectedCategoryId: number | null = null;
  image: File | null = null;


  onSubmit() {
    // Map form values to Course interface
    const newCourse = {
      id: 0, // or undefined if backend auto-generates
      title: this.courseName,
      instructor: this.instructor,
      price: this.price ?? 0,
      seats: this.seatsAvailable ?? 0,
      image: this.image ? this.image.name : '', // or handle file upload separately
      categoryId: this.selectedCategoryId ?? 0
    };
    console.log(newCourse);
    this.coursesApi.addNewCourse(newCourse).subscribe((res) => {
      this.router.navigate(['/order']);
    });
  }
}
