import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-status-management',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './status-management.component.html',
  styleUrl: './status-management.component.css'
})
export class StatusManagementComponent implements OnInit {

  bookings: any[] = [];
  loading = true;

  statusList = [
    'Pending',
    'Confirmed',
    'In Progress',
    'Completed',
    'Cancelled'
  ];

  constructor(
    private http: HttpClient,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings() {
    this.http.get<any[]>('http://localhost:5000/api/bookings/all')
      .subscribe({
        next: (data) => {
          this.bookings = data;
          this.loading = false;
        },
        error: () => {
          this.toastr.error('Failed to load bookings');
          this.loading = false;
        }
      });
  }

  updateStatus(bookingId: string, status: string) {
    this.http.put(
      `http://localhost:5000/api/bookings/status/${bookingId}`,
      { status }
    ).subscribe({
      next: () => {
        this.toastr.success('Booking status updated');
        this.loadBookings();
      },
      error: () => {
        this.toastr.error('Failed to update booking status');
      }
    });
  }
}