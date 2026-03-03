import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ToastService } from '../../../guest/pages/services/toast.service';
@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {

  userData: any = null;
  formData: any = {};
  isEditing = false;
  loading = true;

  constructor(
    private http: HttpClient,
    private toast: ToastService
  ) { }

  ngOnInit() {
    this.getUserProfileData();
  }

  getUserProfileData() {
    this.http.get(
      'http://localhost:5000/api/users/profile',
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      }
    ).subscribe({
      next: (res: any) => {
        this.userData = res;
        this.formData = { ...res };
        this.loading = false;
      },
      error: (err) => {
        this.toast.error('Failed to load profile');
        this.loading = false;
      }
    });
  }

  handleSave() {
    this.http.put(
      'http://localhost:5000/api/users/profile',
      this.formData,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      }
    ).subscribe({
      next: () => {
        this.toast.success('Profile updated successfully!');
        this.userData = { ...this.formData };
        this.isEditing = false;
      },
      error: () => {
        this.toast.error('Failed to update profile');
      }
    });
  }
}
