import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CoursesApi } from '../../services/courses/courses-api';
import { Course } from '../../models/course';

@Component({
  selector: 'app-details',
  imports: [RouterLink],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {

  @Input() courseId: number | null = null;
  private activatedRoute = inject(ActivatedRoute);
  private CoursesApi = inject(CoursesApi);
  private cdr = inject(ChangeDetectorRef);
  
  id: string | null = null;
  
  course: Course | undefined;


  ngOnInit() {
    this.activatedRoute.paramMap.subscribe((newParam) => {
      console.log(newParam.get('id'));
      this.id = newParam.get('id');
      this.CoursesApi.getCourseById(String(this.id)).subscribe((res) => {
        this.course = res;
      })
      this.cdr.detectChanges();
    });
  }

}
