import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  email = '';
  password = '';

  constructor(private http: HttpClient, private router: Router) { }

  login() {
    this.http.post<any>('http://localhost:5000/api/users/login', {
      email: this.email,
      password: this.password
    }).subscribe({
      next: (res) => {
        console.log('Login success:', res);

        localStorage.setItem('token', res.token);
        localStorage.setItem('role', res.role);
        localStorage.setItem('userName', res.user.fname);
        if (res.role === 'admin') {
          this.router.navigate(['/dashboard']);
        } else {
          this.router.navigate(['/user/userhomepage']);
        }
      },
      error: (err) => {
        console.error('Login error:', err);

        // Show backend message if available
        if (err.error?.message) {
          alert(err.error.message);
        } else {
          alert('Something went wrong. Check console.');
        }
      }
    });
  }

}
