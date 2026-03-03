import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-user-navbar',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './user-navbar.component.html',
  styleUrl: './user-navbar.component.css'
})
export class UserNavbarComponent {
  constructor(private router: Router) { }
  logout() {
    localStorage.clear();     // 🔐 remove all user data
    this.router.navigate(['/login']);  // 🚀 redirect
  }
}
