import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule, RouterModule, HttpClientModule],
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.css']
})
export class NotificationsComponent implements OnInit {

  notifications: any[] = [];
  loading: boolean = false;
  error: string = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.getNotifications();
  }

  getNotifications() {

    this.loading = true;

    this.http.get<any[]>(
      'http://localhost:5000/api/notifications/my',
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      }
    ).subscribe({
      next: (res) => {
        this.notifications = res;
        this.loading = false;
      },

      error: (err) => {
        console.error(err);
        this.error = "Failed to load notifications";
        this.loading = false;
      }
    });

  }

}