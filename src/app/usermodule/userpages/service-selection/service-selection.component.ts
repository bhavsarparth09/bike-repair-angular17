import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-service-selection',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './service-selection.component.html',
  styleUrl: './service-selection.component.css'
})
export class ServiceSelectionComponent {
  constructor(private router: Router) { }

  bookService(service: string) {
    this.router.navigate(['/booking'], {
      queryParams: { service: service }
    });
  }
}
