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
  mechanics: any[] = [];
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
  ) {}

  ngOnInit(): void {
    this.loadBookings();
    this.loadMechanics();
  }

  /* LOAD BOOKINGS */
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

  /* LOAD MECHANICS */
  loadMechanics() {

    this.http.get<any[]>('http://localhost:5000/api/mechanics')
      .subscribe({

        next: (data) => {
          this.mechanics = data;
        },

        error: () => {
          this.toastr.error('Failed to load mechanics');
        }

      });

  }

  /* UPDATE BOOKING STATUS */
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

  /* ASSIGN MECHANIC */
  assignMechanic(bookingId: string, event: any) {

    const mechanicId = event.target.value;

    this.http.put(
      `http://localhost:5000/api/bookings/assign-mechanic/${bookingId}`,
      { mechanicId }
    ).subscribe({

      next: () => {
        this.toastr.success('Mechanic assigned successfully');
      },

      error: () => {
        this.toastr.error('Failed to assign mechanic');
      }

    });

  }

}