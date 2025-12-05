import { Routes } from '@angular/router';
import { LoginComponent } from '@features/auth/login/login';
import { RegisterComponent } from '@features/auth/register/register';
import { authGuard } from '@core/auth/auth-guard';
import { adminGuard } from '@core/auth/admin-guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {
    path: 'profile',
    loadComponent: () => import('./features/profile/profile').then((m) => m.ProfileComponent),
    canActivate: [authGuard],
  },
  {
    path: 'admin/users',
    loadComponent: () =>
      import('./features/admin/user-list/user-list').then((m) => m.UserListComponent),
    canActivate: [authGuard, adminGuard],
  },
  {
    path: 'admin/users/:id/apps',
    loadComponent: () =>
      import('./features/admin/user-apps/user-apps').then((m) => m.UserAppsComponent),
    canActivate: [authGuard, adminGuard],
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.DashboardComponent),
    canActivate: [authGuard],
  }, // Placeholder
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' },
];
