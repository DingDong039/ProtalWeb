import { Injectable, inject, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { App } from '@core/models/app';
import { catchError, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AppService {
  private http = inject(HttpClient);
  private apiUrl = '/api/v1/apps';

  apps = signal<App[]>([]);
  isLoading = signal<boolean>(false);
  error = signal<string | null>(null);

  loadApps(search = '') {
    this.isLoading.set(true);
    this.error.set(null);
    let params = new HttpParams();
    if (search) {
      params = params.set('search', search);
    }

    this.http
      .get<{ apps: App[] }>(this.apiUrl, { params, withCredentials: true })
      .pipe(
        catchError(() => {
          this.error.set('Failed to load apps');
          return of({ apps: [] });
        }),
        tap(() => this.isLoading.set(false))
      )
      .subscribe((res) => {
        this.apps.set(res.apps);
      });
  }
}
