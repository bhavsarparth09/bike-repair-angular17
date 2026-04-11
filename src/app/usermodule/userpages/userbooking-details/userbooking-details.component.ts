import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-user-bookings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './userbooking-details.component.html',
  styleUrls: ['./userbooking-details.component.css']
})

export class UserbookingDetailComponent implements OnInit {

  bookings:any[] = [];
  loading = true;

  constructor(private http:HttpClient){}

  ngOnInit(){
  console.log("Booking details component loaded");
  this.loadBookings();
}

loadBookings(){

  const token = localStorage.getItem('token');

  console.log("Token:", token);

  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });

  this.http.get<any[]>(
    'http://localhost:5000/api/bookings/my-bookings',
    { headers }
  ).subscribe({

    next:(data)=>{
      console.log("Bookings received:", data);
      this.bookings = data;
      this.loading = false;
    },

    error:(err)=>{
      console.log("API Error:", err);
      this.loading = false;
    }

  });

}

}