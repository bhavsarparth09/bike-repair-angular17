import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const token = localStorage.getItem('token');

  if (token) {
    return true;   // ✅ allow access
  }

  alert('Please login first');
  router.navigate(['/login']); // 🚀 redirect
  return false;  // ❌ block access
};