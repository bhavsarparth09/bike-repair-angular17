import { Routes } from '@angular/router';
import { guestRoutes } from './guest/guest.routes';
import { userRoutes } from './usermodule/user.routes';
import { adminRoutes } from './admin/admin.routes';
export const routes: Routes = [
  ...guestRoutes,
  ...userRoutes,
  ...adminRoutes
];
