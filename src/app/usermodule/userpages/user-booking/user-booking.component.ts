import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ToastService } from '../../../guest/pages/services/toast.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './user-booking.component.html',
  styleUrl: './user-booking.component.css'
})
export class UserBookingComponent {

  minDate!: string;

  ngOnInit() {
    const today = new Date();
    this.minDate = today.toISOString().split('T')[0];
  }

  bikeCompany = '';
  bikeModel = '';
  bikeType = '';
  bikeTypes = ['Bike', 'Moped'];
  bikeNumPlate = '';
  bikeService = '';
  date = '';
  remarks = '';
  pickupDrop = 'no';

  services = [
    { id: 1, name: 'General Servicing', price: 499 },
    { id: 2, name: 'Brake Repair', price: 299 },
    { id: 3, name: 'Engine Repair', price: 999 },
    { id: 4, name: 'Battery Check', price: 199 },
    { id: 5, name: 'Chain & Gear Service', price: 249 },
    { id: 6, name: 'Emergency Repair', price: 699 }
  ];

  selectedServicePrice = 0;
  totalBill = 0;

  pickupOptions = [
    { label: 'Yes', value: 'yes' },
    { label: 'No', value: 'no' }
  ];

  constructor(
    private http: HttpClient,
    private toast: ToastService
  ) {}

  onServiceChange() {

    const service = this.services.find(
      s => s.id === Number(this.bikeService)
    );

    if (service) {
      this.selectedServicePrice = service.price;
    } else {
      this.selectedServicePrice = 0;
    }

    this.calculateBill();
  }

  calculateBill() {

    let pickupCharge = 0;

    if (this.pickupDrop === 'yes') {
      pickupCharge = 100;
    }

    this.totalBill =
      this.selectedServicePrice + pickupCharge;
  }

  bookService() {

    const selectedDate = new Date(this.date);
    const today = new Date();

    today.setHours(0,0,0,0);

    if (selectedDate < today) {
      this.toast.error('You cannot select a past date');
      return;
    }

    const bookingData = {
      bikeCompany: this.bikeCompany,
      bikeModel: this.bikeModel,
      bikeType: this.bikeType,
      bikeNumPlate: this.bikeNumPlate,
      bikeService: this.bikeService,
      date: this.date,
      remarks: this.remarks,
      pickupDrop: this.pickupDrop,
      totalBill: this.totalBill
    };

    this.http.post(
      'http://localhost:5000/api/bookings',
      bookingData,
      {
        headers:{
          Authorization:`Bearer ${localStorage.getItem('token')}`
        }
      }
    ).subscribe({

      next:(res)=>{
        this.toast.success('Booking successful');
        this.resetForm();
      },

      error:(err)=>{
        this.toast.error(err.error?.message || 'Booking failed');
      }

    });

  }

  resetForm() {
    this.bikeCompany='';
    this.bikeModel='';
    this.bikeType='';
    this.bikeNumPlate='';
    this.bikeService='';
    this.date='';
    this.pickupDrop='no';
    this.remarks='';
    this.selectedServicePrice=0;
    this.totalBill=0;
  }

}