import { Routes } from '@angular/router';
import { UserLayoutComponent } from './navbar/user-layout/user-layout.component';
import { UserHomepageComponent } from './userpages/user-homepage/user-homepage.component';
import { ProfileComponent } from './userpages/profile/profile.component';
import { UserBookingComponent } from './userpages/user-booking/user-booking.component';
import { UserHistoryComponent } from './userpages/user-history/user-history.component';
import { ServiceSelectionComponent } from './userpages/service-selection/service-selection.component';
import { CustomizeSelectionComponent } from './userpages/customize-selection/customize-selection.component';
import { authGuard } from '../guards/auth.guard';
import { UserbookingDetailComponent } from './userpages/userbooking-details/userbooking-details.component';
import { NotificationsComponent } from './userpages/notification/notification.component';
export const userRoutes: Routes = [
    {
        path: 'user',
        component: UserLayoutComponent,
        canActivate: [authGuard],
        children: [
            { path: 'userhomepage', component: UserHomepageComponent },
            { path: 'bookings', component: UserBookingComponent },
            { path: 'profile', component: ProfileComponent },
            { path: 'history', component: UserHistoryComponent },
            { path: 'services', component: ServiceSelectionComponent },
            { path: 'customservice', component: CustomizeSelectionComponent },
            {path: 'userbooking-details',component: UserbookingDetailComponent},
            {path:'notification',component:NotificationsComponent}
        ]
    }
];
