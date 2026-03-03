import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-admin-contact',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-contact.component.html',
  styleUrls: ['./admin-contact.component.css']
})
export class AdminContactComponent implements OnInit {

  contacts: any[] = [];

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.loadContacts();
  }

  loadContacts() {
    this.http.get<any[]>('http://localhost:5000/api/contact')
      .subscribe(res => {
        this.contacts = res;
      });
  }

  deleteMessage(id: string) {
    if (confirm("Delete this message?")) {
      this.http.delete('http://localhost:5000/api/contact/${id}')
        .subscribe(() => {
          this.loadContacts();
        });
    }
  }
}