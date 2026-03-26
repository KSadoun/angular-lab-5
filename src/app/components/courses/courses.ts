import { Component, OnChanges, SimpleChanges } from '@angular/core';
import { Course } from '../../models/course';
import { Category } from '../../models/category'
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';
import { Disable } from '../../directives/appDisableAfterClick';
import { DiscountPipe } from '../../pipes/discount-pipe';
import { Input, Output } from '@angular/core';
import { EventEmitter } from '@angular/core';
import { CoursesApi } from '../../services/courses/courses-api';
import { CategoriesService } from '../../services/categories/categories';
import { Router } from '@angular/router';
import { inject } from '@angular/core';

@Component({
  selector: 'app-courses',
  imports: [FormsModule, NgClass, Disable, DiscountPipe],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class Courses implements OnChanges{
  courses: Course[] = [];
  categories: Category[] = [];

  filteredCourses: Course[];

  private router = inject(Router)
  @Output() onPriceChange: EventEmitter<number>;
  
  @Input('selectedCategoryId') selectedOption: number = 0;

  constructor(private CoursesApi: CoursesApi, private categoriesService: CategoriesService) {
    this.onPriceChange = new EventEmitter<number>();
    this.filteredCourses = [];
    // this.CoursesApi = CoursesApi;
  }

  ngOnInit(): void {
    this.CoursesApi.getAllCourses().subscribe((res) => {
      this.courses = this.filteredCourses = res;
      console.log(res)
    })
  }

  ngOnChanges(): void {
    this.filterCourses();
  }

  filterCourses() {
    if (this.selectedOption === 0) {
      this.filteredCourses = this.courses;
      return;
    }
    this.filteredCourses = this.courses.filter(course => course.categoryId === this.selectedOption);
    console.log(this.filteredCourses);
  }

  enroll(courseId: string) {
    const course = this.CoursesApi.getCourseById(courseId);
    if (!course) return;

    // if (this.CoursesApi.enrollCourse(courseId)) {
    //   this.onPriceChange.emit(course.price);
    // }
  }

  navigateToDetails(courseId: number) {
    this.router.navigate(['/details', courseId]);
  }

}
