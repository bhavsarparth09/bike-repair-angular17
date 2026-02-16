import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GuestNavbarComponent } from '../guest-navbar/guest-navbar.component';

@Component({
  selector: 'app-guest-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    GuestNavbarComponent
  ],
  templateUrl: './guest-layout.component.html',
  styleUrls: ['./guest-layout.component.css']
})
export class GuestLayoutComponent {}
