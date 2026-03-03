import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  constructor(private router: Router) { }
  logout() {
    localStorage.clear();     // 🔐 remove all user data
    this.router.navigate(['/login']);  // 🚀 redirect
  }
}
