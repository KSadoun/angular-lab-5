import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Course } from '../../models/course';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class CoursesApi {
  private httpClient = inject(HttpClient);
  private apiUrl = `${environment.baseUrl}/products`

  // To send with headers and params

  // getAllCourses(): Observable<Course[]> {
  //   return this.httpClient.get<Course[]>(this.apiUrl, {
  //     headers: {
        
  //     },
  //     params: {

  //     }
  //   });
  // }


  getAllCourses(): Observable<Course[]> {
    return this.httpClient.get<Course[]>(this.apiUrl);
  }

  getCourseById(id:string): Observable<Course> {
    return this.httpClient.get<Course>(`${this.apiUrl}/${id}`);
  }

  getCoursesByCategoryId(categoryId: number): Observable<Course[]> {
    return this.httpClient.get<Course[]>(`${this.apiUrl}?categoryId=${categoryId}`)
  }

  addNewCourse(course: Course): Observable<Course> {
    return this.httpClient.post<Course>(this.apiUrl, JSON.stringify(course))
  }

  updateCourse(id: string, course: Course): Observable<Course> {
    return this.httpClient.put<Course>(`${this.apiUrl}/${id}`, JSON.stringify(course));
  }

  deleteCourse(id: string): Observable<Course> {
    return this.httpClient.delete<Course>(`${this.apiUrl}/${id}`)
  }

}
