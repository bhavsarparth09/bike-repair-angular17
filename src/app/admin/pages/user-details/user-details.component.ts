import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.css']
})
export class UserDetailsComponent implements OnInit {

  users: any[] = [];
  loading = true;
  searchText: string = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.http.get<any[]>('http://localhost:5000/api/users')
      .subscribe({
        next: (data) => {
          this.users = data;
          this.loading = false;
        },
        error: (err) => {
          console.error(err);
          this.loading = false;
        }
      });
  }

  // 🔎 FILTER USERS
 get filteredUsers() {

  if (!this.searchText) {
    return this.users;
  }

  const search = this.searchText.toLowerCase();

  return this.users.filter(user =>
    (user.fname + ' ' + user.lname).toLowerCase().includes(search) ||
    user.email.toLowerCase().includes(search) ||
    user.mnumber.toString().includes(search)
  );

}

}