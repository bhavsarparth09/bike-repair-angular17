import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-mechanic-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './mechanic-register.component.html'
})
export class MechanicRegisterComponent {

  mechanic = {
    name: '',
    email: '',
    phone: '',
    experience: '',
    specialization: '',
    garage: '',
    address: '',
    password: '',
    confirmPassword: ''
  };

  constructor(private http: HttpClient) {}

  registerMechanic(form: NgForm) {

    if (form.invalid) {
      return;
    }

    if (this.mechanic.password !== this.mechanic.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    this.http.post('http://localhost:5000/api/mechanics', this.mechanic)
      .subscribe({
        next: () => {

          alert("Mechanic Registered Successfully");

          form.resetForm();

        },
        error: (err) => {
          console.log(err);
          alert("Registration Failed");
        }
      });

  }

}