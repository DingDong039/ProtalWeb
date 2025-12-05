import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '@core/auth/auth';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-login',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ReactiveFormsModule, TranslateModule, RouterLink],
  template: `
    <div
      class="h-full flex items-center justify-center relative overflow-hidden"
      style="background: linear-gradient(135deg, var(--color-primary-500) 0%, var(--color-primary-600) 50%, var(--color-primary-700) 100%)"
    >
      <!-- Decorative Background Elements -->
      <div class="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div
          class="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-primary-400 opacity-30 blur-3xl animate-pulse"
        ></div>
        <div
          class="absolute top-1/2 right-0 w-72 h-72 rounded-full bg-primary-500 opacity-30 blur-3xl animate-pulse delay-1000"
        ></div>
        <div
          class="absolute bottom-0 left-1/3 w-80 h-80 rounded-full bg-primary-600 opacity-30 blur-3xl animate-pulse delay-2000"
        ></div>
      </div>

      <div
        class="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl shadow-2xl w-full max-w-md z-10 transform transition-all hover:scale-[1.01]"
      >
        <div class="text-center mb-8">
          <h2 class="text-4xl font-extrabold text-white tracking-tight mb-2 drop-shadow-md">
            {{ 'login.title' | translate }}
          </h2>
          <p class="text-primary-100 text-sm font-medium">
            {{ 'login.subtitle' | translate }}
          </p>
        </div>

        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-6">
          <div class="space-y-2">
            <label for="email" class="block text-sm font-medium text-primary-50 ml-1">
              {{ 'login.email' | translate }}
            </label>
            <div class="relative group">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg
                  class="h-5 w-5 text-primary-200 group-focus-within:text-white transition-colors"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"
                  />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
              </div>
              <input
                type="email"
                id="email"
                formControlName="email"
                class="block w-full pl-10 pr-3 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-primary-200 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300 backdrop-blur-sm"
                [placeholder]="'login.email' | translate"
              />
            </div>
          </div>

          <div class="space-y-2">
            <label for="password" class="block text-sm font-medium text-primary-50 ml-1">
              {{ 'login.password' | translate }}
            </label>
            <div class="relative group">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg
                  class="h-5 w-5 text-primary-200 group-focus-within:text-white transition-colors"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fill-rule="evenodd"
                    d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                    clip-rule="evenodd"
                  />
                </svg>
              </div>
              <input
                type="password"
                id="password"
                formControlName="password"
                class="block w-full pl-10 pr-3 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-primary-200 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300 backdrop-blur-sm"
                [placeholder]="'login.password' | translate"
              />
            </div>
          </div>

          @if (error()) {
          <div class="bg-red-500/20 border border-red-500/50 rounded-lg p-3 animate-pulse">
            <p
              class="text-red-100 text-sm text-center font-medium flex items-center justify-center gap-2"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fill-rule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clip-rule="evenodd"
                />
              </svg>
              {{ error() | translate }}
            </p>
          </div>
          }

          <button
            type="submit"
            [disabled]="loginForm.invalid || isLoading()"
            class="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-lg text-sm font-bold text-primary-600 bg-white hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-primary-600 focus:ring-white transition-all duration-300 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none cursor-pointer"
          >
            @if (isLoading()) {
            <span class="flex items-center gap-2">
              <svg
                class="animate-spin h-5 w-5 text-primary-600"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  class="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  stroke-width="4"
                ></circle>
                <path
                  class="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              {{ 'login.loading' | translate }}
            </span>
            } @else {
            <span>{{ 'login.submit' | translate }}</span>
            }
          </button>

          <div class="text-center mt-4">
            <p class="text-sm text-primary-100">
              {{ 'login.noAccount' | translate }}
              <a
                routerLink="/register"
                class="font-medium text-white hover:text-primary-200 underline transition-colors"
              >
                {{ 'login.register' | translate }}
              </a>
            </p>
          </div>
        </form>
      </div>

    </div>
  `,
  styles: [],
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });

  isLoading = signal(false);
  error = signal('');

  onSubmit() {
    if (this.loginForm.valid) {
      this.isLoading.set(true);
      this.error.set('');

      this.authService.login(this.loginForm.value as { email: string; password: string }).subscribe({
        next: () => {
          this.router.navigate(['/dashboard']);
        },
        error: () => {
          this.error.set('login.error');
          this.isLoading.set(false);
        },
      });
    }
  }
}
