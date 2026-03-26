import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Courses } from './components/courses/courses';
import { Login } from './components/login/login';
import { AboutUs } from './components/about-us/about-us';
import { NotFound } from './components/not-found/not-found';
import { Reviews } from './components/reviews/reviews';
import { Info } from './components/info/info';
import { Details } from './components/details/details';
import { Order } from './components/order/order';
import { authGuard } from './guards/auth-guard';
import { AddCourse } from './components/add-course/add-course';

export const routes: Routes = [ // first match wins
    {path: '', redirectTo: 'home', pathMatch: 'full'},
    {path: 'home', component: Home, title: 'Home'},
    {path: 'courses', component: Courses, title: 'Courses'},
    {path: 'order', component: Order, title: 'order', canActivate: [authGuard]},
    {path:'login', component: Login, title: 'Login'},
    {path:'details/:id', component: Details, title: 'Details'},
    {path:'add-course', component: AddCourse, title: 'Add Course'},
    {path:'about-us', 
        loadComponent: () => import('./components/about-us/about-us').then(m => m.AboutUs), 
        title: 'About Us', 
        children: [
            {path: '', redirectTo: 'reviews', pathMatch: 'full'},
            {path: 'reviews', component: Reviews},
            {path: 'info', component: Info}
        ]
    },
    {path: '**', component: NotFound, title: 'Not Found'}
];
