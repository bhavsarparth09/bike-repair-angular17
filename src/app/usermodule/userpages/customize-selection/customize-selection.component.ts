import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
@Component({
  selector: 'app-customize-selection',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './customize-selection.component.html',
  styleUrl: './customize-selection.component.css'
})
export class CustomizeSelectionComponent {
  constructor(private router: Router) { }
  services = [
    { name: 'Engine Oil Change', price: 300, selected: false },
    { name: 'Brake Inspection', price: 150, selected: false },
    { name: 'Chain Lubrication', price: 100, selected: false },
    { name: 'Battery Check', price: 120, selected: false },
    { name: 'Air Filter Cleaning', price: 130, selected: false },
    { name: 'Tyre Pressure Check', price: 80, selected: false },
    { name: 'Clutch Adjustment', price: 160, selected: false },
    { name: 'Coolant Check', price: 140, selected: false },
    { name: 'Spark Plug Cleaning', price: 120, selected: false },
    { name: 'Headlight Check', price: 90, selected: false },
    { name: 'Horn Check', price: 60, selected: false },
    { name: 'Gear Oil Check', price: 110, selected: false },
    { name: 'Brake Fluid Check', price: 130, selected: false },
    { name: 'Wheel Alignment', price: 200, selected: false },
    { name: 'Full Safety Inspection', price: 250, selected: false }
  ];

  totalPrice = 0;

  updateTotal() {
    this.totalPrice = this.services
      .filter(service => service.selected)
      .reduce((sum, service) => sum + service.price, 0);
  }
  clearSelections() {
    this.services.forEach(service => service.selected = false);
    this.totalPrice = 0;
  }
  bookCustomService() {

    this.router.navigate(['/user/bookings'], {
      queryParams: {
        service: 'Customize Service',
        price: this.totalPrice
      }
    });

  }
}
