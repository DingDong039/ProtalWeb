import {
  Component,
  ChangeDetectionStrategy,
  inject,
  signal,
  computed,
  OnDestroy,
  output,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '@core/auth/auth';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, TranslateModule, RouterLink, MatButtonModule, MatIconModule],
  template: `
    <nav
      class="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300"
    >
      <div class="px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16 gap-4">
          <!-- Logo / Brand -->
          <div class="flex items-center gap-3 shrink-0">
            <button
              mat-icon-button
              class="text-gray-600 hover:text-primary-600 transition-colors"
              (click)="onToggleSidebar()"
              aria-label="Toggle sidebar"
            >
              <mat-icon>menu</mat-icon>
            </button>
            <div class="flex flex-col select-none">
              <h1
                class="text-xl font-bold tracking-tight text-gray-900 group flex items-center gap-2"
              >
                <span class="w-2 h-8 bg-primary-500 rounded-full inline-block"></span>
                Portal
              </h1>
            </div>
          </div>

          <!-- Right Side Actions -->
          <div class="flex items-center gap-2 sm:gap-4 ml-auto">
            <!-- Theme Toggler -->
            <button
              mat-icon-button
              (click)="toggleDarkMode()"
              [attr.aria-label]="isDarkMode() ? 'Switch to light mode' : 'Switch to dark mode'"
              class="hidden sm:flex text-gray-500 hover:text-primary-600 transition-all duration-200"
            >
              @if (!isDarkMode()) {
              <mat-icon>dark_mode</mat-icon>
              } @else {
              <mat-icon>light_mode</mat-icon>
              }
            </button>

            <!-- Language Switcher -->
            <div class="hidden sm:flex gap-1 border-l border-gray-200 pl-4">
              @for (lang of languages; track lang.code) {
              <button
                (click)="switchLanguage(lang.code)"
                [class.bg-primary-50]="currentLanguage() === lang.code"
                [class.text-primary-600]="currentLanguage() === lang.code"
                [class.border-primary-200]="currentLanguage() === lang.code"
                class="px-3 py-1 text-xs font-semibold rounded-full border border-transparent hover:bg-gray-50 transition-all duration-200"
              >
                {{ lang.label }}
              </button>
              }
            </div>

            <!-- User Menu -->
            <div class="relative" [class.z-20]="userMenuOpen()">
              <button
                (click)="toggleUserMenu()"
                [attr.aria-expanded]="userMenuOpen()"
                aria-label="User menu"
                class="flex items-center gap-3 pl-2 pr-1 py-1 rounded-full hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all duration-200"
              >
                <div class="text-right hidden sm:block">
                  <p class="text-xs sm:text-sm font-semibold text-gray-800 truncate max-w-[120px]">
                    {{ currentUser()?.full_name | slice : 0 : 15 }}
                  </p>
                </div>
                <div
                  class="w-9 h-9 rounded-full bg-primary-500 text-white flex items-center justify-center text-sm font-bold shadow-md ring-2 ring-white"
                >
                  {{ userInitials() }}
                </div>
              </button>

              <!-- User Menu Dropdown -->
              @if (userMenuOpen()) {
              <div
                class="absolute right-0 mt-3 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 animate-in fade-in slide-in-from-top-2 duration-200 origin-top-right ring-1 ring-black/5"
              >
                <div class="px-4 py-3 border-b border-gray-100 bg-gray-50/50">
                  <p class="text-xs font-bold text-gray-500 uppercase tracking-wider">
                    {{ 'navbar.account' | translate }}
                  </p>
                  <p class="text-sm font-medium text-gray-900 mt-1">
                    {{ currentUser()?.email }}
                  </p>
                </div>

                <div class="py-1">
                  @if (currentUser()?.role === 'admin') {
                  <a
                    routerLink="/admin/users"
                    (click)="closeUserMenu()"
                    class="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-700 transition-colors"
                  >
                    <mat-icon class="text-gray-400 !w-5 !h-5 !text-[20px]"
                      >admin_panel_settings</mat-icon
                    >
                    <span class="font-medium">{{ 'navbar.admin' | translate }}</span>
                  </a>
                  }
                  <a
                    routerLink="/profile"
                    (click)="closeUserMenu()"
                    class="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-700 transition-colors"
                  >
                    <mat-icon class="text-gray-400 !w-5 !h-5 !text-[20px]">person</mat-icon>
                    {{ 'navbar.profile' | translate }}
                  </a>
                </div>

                <div class="border-t border-gray-100 my-1"></div>

                <div class="py-1">
                  <button
                    (click)="handleLogout()"
                    class="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors font-medium group"
                  >
                    <mat-icon
                      class="text-red-500 group-hover:scale-110 !w-5 !h-5 !text-[20px] transition-transform"
                      >logout</mat-icon
                    >
                    {{ 'navbar.logout' | translate }}
                  </button>
                </div>
              </div>
              }
            </div>
          </div>
        </div>
      </div>
    </nav>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      /* Custom size for dense icons in menu */
      .mat-icon {
        vertical-align: middle;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavbarComponent implements OnDestroy {
  private authService = inject(AuthService);
  private router = inject(Router);
  private translate = inject(TranslateService);
  private destroy$ = new Subject<void>();

  // Output event for sidebar toggle
  toggleSidebar = output<void>();

  // State signals
  userMenuOpen = signal(false);
  currentLanguage = signal<string>('th');
  isDarkMode = signal(false);

  // Computed signals
  currentUser = computed(() => this.authService.currentUser());
  userInitials = computed(() => {
    const user = this.currentUser();
    if (!user) return '?';
    return user.full_name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  });

  languages = [
    { code: 'en', label: 'EN' },
    { code: 'th', label: 'TH' },
  ];

  constructor() {
    this.initializeLanguage();
    this.initializeDarkMode();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onToggleSidebar(): void {
    this.toggleSidebar.emit();
  }

  private initializeLanguage(): void {
    this.translate.onLangChange
      .pipe(takeUntil(this.destroy$))
      .subscribe((event: { lang: string }) => {
        this.currentLanguage.set(event.lang);
      });

    // Set initial language from localStorage or default to 'th'
    const initialLang = localStorage.getItem('language') || 'th';
    this.currentLanguage.set(initialLang);

    // Initialize translate service with the language
    this.translate.use(initialLang);
  }

  toggleUserMenu(): void {
    this.userMenuOpen.update((state) => !state);
  }

  closeUserMenu(): void {
    this.userMenuOpen.set(false);
  }

  switchLanguage(lang: string): void {
    this.translate.use(lang);
    localStorage.setItem('language', lang);
    this.currentLanguage.set(lang);
  }

  handleLogout(): void {
    this.closeUserMenu();
    this.authService.logout().subscribe();
  }

  private initializeDarkMode(): void {
    // Check system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    this.isDarkMode.set(prefersDark);

    // Listen to system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      this.isDarkMode.set(e.matches);
    });
  }

  toggleDarkMode(): void {
    const newMode = !this.isDarkMode();
    this.isDarkMode.set(newMode);

    // Apply theme to document
    if (newMode) {
      document.documentElement.style.colorScheme = 'dark';
    } else {
      document.documentElement.style.colorScheme = 'light';
    }
  }
}
