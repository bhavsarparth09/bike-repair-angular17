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
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {

  userData: any = null;
  formData: any = {};
  isEditing = false;
  loading = true;

  // ⭐ BOOKING STATS
  totalBookings = 0;
  completedBookings = 0;
  pendingBookings = 0;

  constructor(
    private http: HttpClient,
    private toast: ToastService
  ) {}

  ngOnInit() {
    this.getUserProfileData();
    this.loadBookingStats();   // ⭐ load booking stats
  }

  /* GET USER PROFILE */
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

      error: () => {
        this.toast.error('Failed to load profile');
        this.loading = false;
      }

    });

  }

  /* ⭐ LOAD BOOKING STATS */
  loadBookingStats() {

    this.http.get<any[]>(
      'http://localhost:5000/api/bookings/my-bookings',
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      }
    ).subscribe({

      next: (bookings) => {

        this.totalBookings = bookings.length;

        this.completedBookings = bookings.filter(
          b => b.booking_status === 'Completed'
        ).length;

        this.pendingBookings = bookings.filter(
          b => b.booking_status === 'Pending'
        ).length;

      },

      error: () => {
        console.error('Failed to load booking stats');
      }

    });

  }

  /* UPDATE PROFILE */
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