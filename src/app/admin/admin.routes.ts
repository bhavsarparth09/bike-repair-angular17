import { Routes } from "@angular/router";
import { AdminLayoutComponent } from "./layout/admin-layout/admin-layout.component";
import { DashboardComponent } from "./pages/dashboard/dashboard.component";
import { AdminContactComponent } from "./pages/admin-contact/admin-contact.component";
import { BookingDetailsComponent } from "./pages/booking-details/booking-details.component";
import { UserDetailsComponent } from "./pages/user-details/user-details.component";
import { StatusManagementComponent } from "./pages/status-management/status-management.component";
// import other admin pages as you create them

export const adminRoutes: Routes = [
    {
        path: '',
        component: AdminLayoutComponent,
        children: [
            // default admin route → /admin
            { path: '', component: DashboardComponent },

            // admin pages
            { path: 'dashboard', component: DashboardComponent },
            { path: 'contacts', component: AdminContactComponent },
            { path: 'bookingdetails', component: BookingDetailsComponent },
            { path: 'userdetails', component: UserDetailsComponent },
            { path: 'status', component: StatusManagementComponent }

            // example future routes (optional)
            // { path: 'users', component: AdminUsersComponent },
            // { path: 'services', component: AdminServicesComponent },
        ]
    }
];