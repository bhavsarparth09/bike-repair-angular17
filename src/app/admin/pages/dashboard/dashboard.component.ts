import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';   // ✅ important
import { DashboardService } from './dashboard.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,                 // ✅ make standalone
  imports: [CommonModule],          // ✅ enables date pipe, ngIf, ngFor
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  totalUsers = 0;
  totalBookings = 0;
  totalMechanics = 0;
  totalRevenue = 0;

  notifications: any[] = [];

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.loadStats();
    this.loadNotifications();
  }

  loadStats() {
    this.dashboardService.getDashboardStats().subscribe({
      next: (res) => {
        this.totalUsers = res.totalUsers;
        this.totalBookings = res.totalBookings;
        this.totalMechanics = res.totalMechanics;
        this.totalRevenue = res.totalRevenue;
      }
    });
  }

  loadNotifications() {
  this.dashboardService.getNotifications().subscribe({
    next: (res: any) => {
      this.notifications = res.notifications || res;
    }
  });
}
}