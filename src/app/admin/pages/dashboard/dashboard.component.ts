import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { DashboardService } from '../../services/dashboard.service'; // adjust path

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  totalUsers = 0;
  totalBookings = 0;
  totalMechanics = 0;
  totalRevenue = 0;
  recentBookings: any[] = [];

  constructor(
    private http: HttpClient,
    private dashboardService: DashboardService
  ) { }

  ngOnInit(): void {
    this.loadDashboardStats();
    this.loadRecentBookings();
  }

  loadDashboardStats() {
    // USERS COUNT
    this.http.get<any[]>('http://localhost:5000/api/users')
      .subscribe(res => {
        this.totalUsers = res.length;
      });

    // BOOKINGS COUNT + REVENUE
    this.http.get<any[]>('http://localhost:5000/api/bookings/my-bookings')
      .subscribe(res => {
        this.totalBookings = res.length;
        this.totalRevenue = res.reduce(
          (sum, b) => sum + (b.amount || 0),
          0
        );
      });
  }

  loadRecentBookings() {
    this.dashboardService.getRecentBookings().subscribe({
      next: (data) => {
        this.recentBookings = data;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}