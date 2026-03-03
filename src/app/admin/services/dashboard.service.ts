import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class DashboardService {

    private baseUrl = 'http://localhost:5000/api/bookings';

    constructor(private http: HttpClient) { }

    getRecentBookings() {
        return this.http.get<any[]>(`${this.baseUrl}/recent-bookings`);
    }
}