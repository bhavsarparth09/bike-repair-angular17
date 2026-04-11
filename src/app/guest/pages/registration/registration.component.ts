import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { RouterModule, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, RouterModule],
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent {

  userData = {
    fname: '',
    lname: '',
    mnumber: '',
    email: '',
    gender:'',
    address: '',
    password: ''
  };

  constructor(
    private http: HttpClient,
    private toastr: ToastrService,
    private router: Router
  ) { }
  confirmPasswordValue = '';

  get passwordMismatch(): boolean {
    return (
      !!this.confirmPasswordValue &&
      this.confirmPasswordValue !== this.userData.password
    );
  }
  register(form: any) {

    // 🔴 Stop if form is invalid
    if (form.invalid) {
      this.toastr.error('Please fix the errors in the form', 'Invalid Form');
      return;
    }

    // 🔴 Stop if passwords mismatch
    if (this.passwordMismatch) {
      this.toastr.error('Passwords do not match', 'Invalid');
      return;
    }

    this.http.post(
      'http://localhost:5000/api/users/registration',
      this.userData
    ).subscribe({
      next: () => {
        this.toastr.success('Registration successful 🎉', 'Success');

        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1200);
      },
      error: (err) => {
        this.toastr.error(
          err.error?.message || 'Registration failed ❌',
          'Error'
        );
      }
    });
  }
}