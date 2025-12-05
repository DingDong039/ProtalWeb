import {
  Component,
  ChangeDetectionStrategy,
  inject,
  signal,
  computed,
  output,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { TranslateModule } from '@ngx-translate/core';
import { AuthService } from '@core/auth/auth';

export interface SidebarLink {
  label: string;
  path: string;
  icon: string;
  requiredRole?: 'admin' | 'user';
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    MatListModule,
    MatIconModule,
    TranslateModule,
  ],
  template: `
    <div class="sidebar-container h-full flex flex-col bg-white border-r border-gray-200">
      <!-- Sidebar Header -->
      <div class="sidebar-header p-4 border-b border-gray-200">
        <h2 class="text-lg font-bold text-primary-700">
          {{ 'sidebar.menu' | translate }}
        </h2>
      </div>

      <!-- Navigation Menu -->
      <nav class="sidebar-nav flex-1 overflow-y-auto p-2">
        <mat-nav-list>
          @for (link of sidebarLinks(); track link.path) { @if (isLinkVisible(link)) {
          <a
            mat-list-item
            [routerLink]="link.path"
            routerLinkActive="active-link"
            [routerLinkActiveOptions]="{ exact: false }"
            class="sidebar-link"
            (click)="onLinkClick()"
          >
            <mat-icon matListItemIcon class="sidebar-icon">{{ link.icon }}</mat-icon>
            <span matListItemTitle class="sidebar-label">{{ link.label | translate }}</span>
          </a>
          } }
        </mat-nav-list>
      </nav>

      <!-- Sidebar Footer -->
      <div class="sidebar-footer p-4 border-t border-gray-200">
        <div class="text-xs text-gray-500 text-center">Portal v1.0</div>
      </div>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
        height: 100%;
      }

      .sidebar-container {
        background-color: white;
      }

      .sidebar-header h2 {
        color: var(--color-text-main);
      }

      .sidebar-nav {
        scrollbar-width: thin;
      }

      .sidebar-link {
        border-radius: 8px;
        margin-bottom: 4px;
        transition: all 0.2s ease;
        color: var(--color-text-muted);
      }

      .sidebar-link:hover {
        background-color: var(--color-primary-50) !important;
        color: var(--color-primary-600) !important;
      }

      .sidebar-link.active-link {
        background-color: var(--color-primary-50) !important;
        color: var(--color-primary-600) !important;
        font-weight: 600;
        border-right: 3px solid var(--color-primary-500);
        border-top-right-radius: 0;
        border-bottom-right-radius: 0;
      }

      .sidebar-link.active-link .sidebar-icon {
        color: var(--color-primary-500) !important;
      }

      .sidebar-icon {
        color: var(--color-text-muted);
        margin-right: 12px;
        transition: color 0.2s ease;
      }

      .sidebar-link:hover .sidebar-icon {
        color: var(--color-primary-500);
      }

      .sidebar-label {
        font-size: 0.875rem;
      }

      .sidebar-footer {
        background-color: var(--color-bg-pearl);
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  // Output event when link is clicked (for mobile to close sidebar)
  linkClicked = output<void>();

  // Computed signals
  currentUser = computed(() => this.authService.currentUser());

  // Sidebar links configuration
  sidebarLinks = signal<SidebarLink[]>([
    {
      label: 'sidebar.dashboard',
      path: '/dashboard',
      icon: 'dashboard',
    },
    {
      label: 'sidebar.profile',
      path: '/profile',
      icon: 'person',
    },
    {
      label: 'sidebar.admin',
      path: '/admin/users',
      icon: 'admin_panel_settings',
      requiredRole: 'admin',
    },
  ]);

  isLinkVisible(link: SidebarLink): boolean {
    if (!link.requiredRole) return true;
    const user = this.currentUser();
    return user?.role === link.requiredRole;
  }

  onLinkClick(): void {
    this.linkClicked.emit();
  }
}
