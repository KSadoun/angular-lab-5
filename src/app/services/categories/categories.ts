import { inject, Injectable } from '@angular/core';
import { Category } from '../../models/category';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CategoriesService {

  private httpClient = inject(HttpClient);
  private apiUrl = 'https://69ba8cf1b3dcf7e0b4bd565a.mockapi.io/categories';

  getAllCategories(): Observable<Category[]> {
    return this.httpClient.get<Category[]>(`${this.apiUrl}`);
  }
}
