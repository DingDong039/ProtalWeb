import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, of, tap } from 'rxjs';

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  bio?: string;
  skills?: string[];
  job_history?: JobHistory[];
}

export interface JobHistory {
  company: string;
  position: string;
  start_date: string;
  end_date?: string;
  description?: string;
}

interface ProfileState {
  profile: UserProfile | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: ProfileState = {
  profile: null,
  isLoading: false,
  error: null,
};

@Injectable({
  providedIn: 'root',
})
export class ProfileStore {
  private http = inject(HttpClient);

  // Private state signal
  private state = signal<ProfileState>(initialState);

  // Public computed signals for accessing state
  profile = () => this.state().profile;
  isLoading = () => this.state().isLoading;
  error = () => this.state().error;

  // Method to load profile
  loadProfile(): void {
    this.state.update((state) => ({ ...state, isLoading: true, error: null }));

    this.http
      .get<UserProfile>('/api/v1/profile', { withCredentials: true })
      .pipe(
        tap((profile: UserProfile) => {
          this.state.update((state) => ({ ...state, profile, isLoading: false }));
        }),
        catchError(() => {
          this.state.update((state) => ({
            ...state,
            error: 'Failed to load profile',
            isLoading: false,
          }));
          return of(null);
        })
      )
      .subscribe();
  }

  // Method to update profile
  updateProfile(data: Partial<UserProfile>): void {
    this.state.update((state) => ({ ...state, isLoading: true, error: null }));

    this.http
      .put<UserProfile>('/api/v1/profile', data, { withCredentials: true })
      .pipe(
        tap((updatedProfile: UserProfile) => {
          this.state.update((state) => ({
            ...state,
            profile: updatedProfile,
            isLoading: false,
          }));
        }),
        catchError(() => {
          this.state.update((state) => ({
            ...state,
            error: 'Failed to update profile',
            isLoading: false,
          }));
          return of(null);
        })
      )
      .subscribe();
  }
}
