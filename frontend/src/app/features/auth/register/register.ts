import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators, AbstractControl } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '@core/auth/auth';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-register',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ReactiveFormsModule, TranslateModule,RouterLink],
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
        class="bg-white/10 backdrop-blur-lg border border-white/20 p-6 sm:p-8 rounded-2xl shadow-2xl w-full max-w-sm mx-auto z-10 transform transition-all hover:scale-[1.01]"
      >
        <div class="text-center mb-6 sm:mb-8">
          <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2 drop-shadow-md">
            {{ 'register.title' | translate }}
          </h2>
          <p class="text-primary-100 text-sm font-medium">
            {{ 'register.subtitle' | translate }}
          </p>
        </div>

        <form [formGroup]="registerForm" (ngSubmit)="onSubmit()" class="space-y-6">
          <div class="space-y-2">
            <label for="full_name" class="block text-sm font-medium text-primary-50 ml-1">
              {{ 'register.fullName' | translate }}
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
                    d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                    clip-rule="evenodd"
                  />
                </svg>
              </div>
              <input
                type="text"
                id="full_name"
                formControlName="full_name"
                class="block w-full pl-10 pr-3 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-primary-200 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300 backdrop-blur-sm"
                [placeholder]="'register.fullName' | translate"
              />
            </div>
          </div>
          <div class="space-y-2">
            <label for="email" class="block text-sm font-medium text-primary-50 ml-1">
              {{ 'register.email' | translate }}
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
                [placeholder]="'register.email' | translate"
              />
            </div>
          </div>

          <div class="space-y-2">
            <label for="password" class="block text-sm font-medium text-primary-50 ml-1">
              {{ 'register.password' | translate }}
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
                [placeholder]="'register.password' | translate"
              />
            </div>
          </div>

          <div class="space-y-2">
            <label for="confirmPassword" class="block text-sm font-medium text-primary-50 ml-1">
              {{ 'register.confirmPassword' | translate }}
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
                id="confirmPassword"
                formControlName="confirmPassword"
                class="block w-full pl-10 pr-3 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-primary-200 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300 backdrop-blur-sm"
                [placeholder]="'register.confirmPassword' | translate"
              />
            </div>
          </div>

          @if (registerForm.errors?.['mismatch'] && (registerForm.touched || registerForm.dirty)) {
          <div class="bg-red-500/20 border border-red-500/50 rounded-lg p-3 animate-pulse">
            <p class="text-red-100 text-sm text-center font-medium">
              {{ 'register.passwordsDoNotMatch' | translate }}
            </p>
          </div>
          }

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
            [disabled]="registerForm.invalid || isLoading()"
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
              {{ 'register.loading' | translate }}
            </span>
            } @else {
            <span>{{ 'register.submit' | translate }}</span>
            }
          </button>

          <div class="text-center mt-4">
            <p class="text-sm text-primary-100">
              {{ 'register.hasAccount' | translate }}
              <a
                routerLink="/login"
                class="font-medium text-white hover:text-primary-200 underline transition-colors cursor-pointer"
              >
                {{ 'register.login' | translate }}
              </a>
            </p>
          </div>
        </form>
      </div>

    </div>
  `,
  styles: [],
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  registerForm = this.fb.group(
    {
      full_name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
      confirmPassword: ['', [Validators.required]],
    },
    { validators: this.passwordMatchValidator }
  );

  isLoading = signal(false);
  error = signal<string | null>(null);

  passwordMatchValidator(g: AbstractControl) {
    const password = g.get('password');
    const confirmPassword = g.get('confirmPassword');
    return password && confirmPassword && password.value === confirmPassword.value ? null : { mismatch: true };
  }

  onSubmit() {
    if (this.registerForm.valid) {
      this.isLoading.set(true);
      this.error.set('');

      const { email, password, full_name } = this.registerForm.value;

      this.authService.register({
        email: email || '',
        password: password || '',
        full_name: full_name || '',
      }).subscribe({
        next: () => {
          this.router.navigate(['/login']);
        },
        error: (err) => {
          this.error.set(err.error?.error || 'Registration failed');
          this.isLoading.set(false);
        },
      });
    }
  }
}
