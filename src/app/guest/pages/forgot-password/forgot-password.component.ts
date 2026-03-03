import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, RouterModule],
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent {

  email = '';

  constructor(
    private http: HttpClient,
    private router: Router,
    private toastr: ToastrService
  ) { }

  sendOtp() {
    if (!this.email) {
      this.toastr.error('Please enter email');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.email)) {
      this.toastr.error('Please enter a valid email address');
      return;
    }

    this.http.post('http://localhost:5000/api/users/forgotpassword', {
      email: this.email
    }).subscribe({
      next: (res: any) => {
        this.toastr.success(res.message || 'OTP sent successfully');

        // ✅ SAVE EMAIL SAFELY
        sessionStorage.setItem('resetEmail', this.email);

        this.router.navigate(['/reset-password']);
      },
      error: (err) => {
        this.toastr.error(err.error?.message || 'Server error');
      }
    });
  }
}