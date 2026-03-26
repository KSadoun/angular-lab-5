import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
// import { RouterLinkActive } from '@angular/router/directives';

@Component({
  selector: 'app-about-us',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './about-us.html',
  styleUrl: './about-us.css',
})
export class AboutUs {}
