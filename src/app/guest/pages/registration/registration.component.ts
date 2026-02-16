import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css'] 
})
export class RegistrationComponent {

  userData = {
    name: '',
    email: '',
    password: ''
  };

  constructor(private http: HttpClient) {}

  register() {
  console.log('Sending data:', this.userData);

  this.http.post(
    'http://localhost:5000/api/users/registration',
    this.userData
  ).subscribe({
    next: (res) => {
      console.log('SUCCESS:', res);
      alert('Registration successful ✅');
    },
    error: (err) => {
      console.error('FULL ERROR:', err);

      // 👇 THIS LINE IS THE KEY
      alert(
        err.error?.message ||
        err.message ||
        'Registration failed ❌'
      );
    }
  });
}


}
