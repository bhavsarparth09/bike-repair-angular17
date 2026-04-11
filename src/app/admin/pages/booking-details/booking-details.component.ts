import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-booking-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './booking-details.component.html',
  styleUrls: ['./booking-details.component.css']
})
export class BookingDetailsComponent implements OnInit {

  bookings: any[] = [];
  loading = true;

  searchText: string = '';

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.loadAllBookings();
  }

  loadAllBookings() {
    this.http.get<any[]>('http://localhost:5000/api/bookings/all')
      .subscribe({
        next: (data) => {
          this.bookings = data;
          this.loading = false;
        },
        error: (err) => {
          console.error(err);
          this.loading = false;
        }
      });
  }

  // 🔎 SEARCH FILTER
  get filteredBookings() {
  if (!this.searchText) return this.bookings;

  const search = this.searchText.toLowerCase();

  return this.bookings.filter(b =>
    (b.user_id?.fname + ' ' + b.user_id?.lname).toLowerCase().includes(search) ||
    b.bike_brand?.toLowerCase().includes(search) ||
    b.bike_model?.toLowerCase().includes(search) ||
    b.bike_number?.toLowerCase().includes(search) ||
    b.service_type?.toLowerCase().includes(search) ||
    b.booking_status?.toLowerCase().includes(search)
  );
}
}