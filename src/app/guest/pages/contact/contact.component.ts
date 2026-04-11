import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr'; // <-- import ToastrService

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {

  contact = {
    name: '',
    email: '',
    message: ''
  };

  constructor(private http: HttpClient, private toastr: ToastrService) {} // inject ToastrService

  sendMessage() {
    this.http.post('http://localhost:5000/api/contact', this.contact)
      .subscribe({
        next: () => {
          // Show success toast
          this.toastr.success('Message sent successfully!', 'Success');
          this.contact = { name: '', email: '', message: '' };
        },
        error: (err) => {
          console.error(err);
          // Show error toast
          this.toastr.error('Failed to send message. Please try again.', 'Error');
        }
      });
  }
}