import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap, catchError, of } from 'rxjs';

export interface User {
  id: string;
  email: string;
  full_name: string;
  role: 'admin' | 'user';
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  full_name: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private apiUrl = '/api/v1/auth';

  currentUser = signal<User | null>(null);

  constructor() {
    this.checkAuth();
  }

  checkAuth() {
    this.http
      .get<User>(`${this.apiUrl}/me`, { withCredentials: true })
      .pipe(
        catchError(() => {
          this.currentUser.set(null);
          return of(null);
        })
      )
      .subscribe((user) => {
        if (user) {
          this.currentUser.set(user);
        }
      });
  }

  login(credentials: LoginCredentials) {
    return this.http
      .post<{ message: string }>(`${this.apiUrl}/login`, credentials, { withCredentials: true })
      .pipe(tap(() => this.checkAuth()));
  }

  register(data: RegisterData) {
    return this.http.post<{ message: string }>(`${this.apiUrl}/register`, data);
  }

  logout() {
    return this.http.post(`${this.apiUrl}/logout`, {}, { withCredentials: true }).pipe(
      tap(() => {
        this.currentUser.set(null);
        this.router.navigate(['/login']);
      })
    );
  }

  isAuthenticated() {
    return !!this.currentUser();
  }
}
