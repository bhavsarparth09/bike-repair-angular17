import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { ToastService } from '../../../guest/pages/services/toast.service';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './user-booking.component.html',
  styleUrls: ['./user-booking.component.css']
})
export class UserBookingComponent {

  minDate!: string;
  servicePrice = 0;

  bikeCompany = '';
  bikeModel = '';
  bikeType = '';
  bikeTypes = ['Bike', 'Moped'];
  bikeNumPlate = '';
  bikeService = '';
  date = '';
  remarks = '';
  pickupDrop = 'no';

  selectedServicePrice = 0;
  totalBill = 0;

  pickupOptions = [
    { label: 'Yes', value: 'yes' },
    { label: 'No', value: 'no' }
  ];

  constructor(
    private http: HttpClient,
    private toast: ToastService,
    private route: ActivatedRoute,
    private router: Router   // ✅ added
  ) {}

  ngOnInit() {

    const today = new Date();
    this.minDate = today.toISOString().split('T')[0];

    this.route.queryParams.subscribe(params => {

      if (params['service']) {

        this.bikeService = params['service'];

        if (this.bikeService === 'All-Over Service') {
          this.servicePrice = 999;
        }

        if (this.bikeService === 'General Service') {
          this.servicePrice = 499;
        }

        if (this.bikeService === 'Customize Service') {
          this.servicePrice = Number(params['price']) || 0;
        }

        this.calculateBill();
      }

    });
  }

  calculateBill() {

    this.selectedServicePrice = this.servicePrice;

    let pickupCharge = 0;

    if (this.pickupDrop === 'yes') {
      pickupCharge = 100;
    }

    this.totalBill = this.selectedServicePrice + pickupCharge;
  }

  bookService() {

    const selectedDate = new Date(this.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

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
      price: this.servicePrice,
      date: this.date,
      remarks: this.remarks,
      pickupDrop: this.pickupDrop,
      totalBill: this.totalBill
    };

    this.http.post(
      'http://localhost:5000/api/bookings',
      bookingData,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      }
    ).subscribe({

      next: () => {

        this.toast.success('Booking successful');

        // ✅ Redirect to details page
        this.router.navigate(['/userbooking-details'], {
          state: { booking: bookingData }   // optional data pass
        });

        this.resetForm();
      },

      error: (err) => {
        this.toast.error(err.error?.message || 'Booking failed');
      }

    });
  }

  resetForm() {

    this.bikeCompany = '';
    this.bikeModel = '';
    this.bikeType = '';
    this.bikeNumPlate = '';
    this.date = '';
    this.pickupDrop = 'no';
    this.remarks = '';

    this.totalBill = 0;
    this.selectedServicePrice = 0;
  }
}