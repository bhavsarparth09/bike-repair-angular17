import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ToastService } from '../../../guest/pages/services/toast.service';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faPenToSquare, faTrash } from '@fortawesome/free-solid-svg-icons';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-user-history',
  standalone: true,
  imports: [CommonModule, FormsModule, FontAwesomeModule, RouterModule],
  templateUrl: './user-history.component.html',
  styleUrl: './user-history.component.css'
})
export class UserHistoryComponent implements OnInit {

  bookings: any[] = [];
  editingBookingId: string | null = null;
  editData: any = {};

  faEdit = faPenToSquare;
  faTrash = faTrash;

  serviceMap: any = {
    1: 'General Service',
    2: 'On Road Service',
    3: 'All-Over Service'
  };
  minDate!: string;
  constructor(
    private http: HttpClient,
    private toast: ToastService
  ) { }

  ngOnInit() {
    this.fetchBookings();
    const today = new Date();
    this.minDate = today.toISOString().split('T')[0];
  }

  fetchBookings() {
    this.http.get<any[]>(
      'http://localhost:5000/api/bookings/my-bookings',
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      }
    ).subscribe({
      next: (res) => {
        this.bookings = res;
      },
      error: () => {
        this.toast.error('Failed to load booking history');
      }
    });
  }

  handleEdit(b: any) {


    if (b.booking_status === 'Completed') {
      this.toast.error('Completed bookings cannot be edited');
      return;
    }

    this.editingBookingId = b._id;
    this.editData = { ...b };


    this.editingBookingId = b._id;

    this.editData = { ...b };

    // 🔑 Convert service string to numeric value
    if (b.service_type === 'General Service') {
      this.editData.service_type = 1;
    } else if (b.service_type === 'On Road Service') {
      this.editData.service_type = 2;
    } else if (b.service_type === 'All-Over Service') {
      this.editData.service_type = 3;
    }
  }

  saveEdit() {
    const updatedData = { ...this.editData };

    updatedData.service_type =
      this.editData.service_type == 1
        ? 'General Service'
        : this.editData.service_type == 2
          ? 'On Road Service'
          : 'All-Over Service';

    this.http.put(
      `http://localhost:5000/api/bookings/edit/${this.editingBookingId}`,
      this.editData,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      }
    ).subscribe({
      next: () => {
        this.toast.success('Booking updated successfully!');
        this.editingBookingId = null;
        this.fetchBookings();
      },
      error: (err) => {
        this.toast.error(err.error?.message || 'Failed to update booking');
      }
    });
  }

  handleDelete(id: string) {
    if (!confirm('Are you sure you want to delete this booking?')) return;

    this.http.delete(
      `http://localhost:5000/api/bookings/delete/${id}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      }
    ).subscribe({
      next: () => {
        this.toast.success('Booking deleted successfully!');
        this.bookings = this.bookings.filter(b => b._id !== id);
      },
      error: (err) => {
        this.toast.error(err.error?.message || 'Failed to delete booking');
      }
    });
  }
}
