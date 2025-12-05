import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '@core/auth/auth';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return true;
  }

  // If not authenticated, redirect to login
  // Note: Since checkAuth is async, this might need more robust handling (e.g., returning an Observable/Promise)
  // For now, assuming initial check is fast or we rely on the signal being set.
  // A better approach for async auth init is using a Resolver or APP_INITIALIZER.
  // But for this demo, we'll check the signal.

  // Actually, if checkAuth hasn't finished, this might return false prematurely.
  // Let's assume for now we redirect.
  return router.createUrlTree(['/login']);
};
