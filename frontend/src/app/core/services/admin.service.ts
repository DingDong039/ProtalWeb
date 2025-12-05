import { Injectable, inject, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, of, tap } from 'rxjs';
import { User } from '@core/auth/auth';

export interface UserListResponse {
  users: User[];
  total: number;
  page: number;
  limit: number;
}

@Injectable({
  providedIn: 'root',
})
export class AdminService {
  private http = inject(HttpClient);
  private apiUrl = '/api/v1/admin';

  users = signal<User[]>([]);
  total = signal<number>(0);
  isLoading = signal<boolean>(false);
  error = signal<string | null>(null);

  loadUsers(page = 1, limit = 10, search = '') {
    this.isLoading.set(true);
    this.error.set(null);

    let params = new HttpParams().set('page', page.toString()).set('limit', limit.toString());

    if (search) {
      params = params.set('search', search);
    }

    this.http
      .get<UserListResponse>(`${this.apiUrl}/users`, { params, withCredentials: true })
      .pipe(
        catchError(() => {
          this.error.set('Failed to load users');
          return of({ users: [], total: 0, page, limit });
        }),
        tap(() => this.isLoading.set(false))
      )
      .subscribe((res) => {
        this.users.set(res.users);
        this.total.set(res.total);
      });
  }

  assignApp(userId: string, appId: string) {
    return this.http.post(
      `${this.apiUrl}/users/${userId}/apps`,
      { app_id: appId },
      { withCredentials: true }
    );
  }

  unassignApp(userId: string, appId: string) {
    return this.http.delete(`${this.apiUrl}/users/${userId}/apps/${appId}`, {
      withCredentials: true,
    });
  }

  getUserApps(userId: string) {
    return this.http.get<{ app_ids: string[] }>(`${this.apiUrl}/users/${userId}/apps`, {
      withCredentials: true,
    });
  }
}
