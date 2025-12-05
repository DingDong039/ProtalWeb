import { Component, ChangeDetectionStrategy, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AdminService } from '@core/services/admin.service';
import { AppService } from '@core/services/app.service';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-user-apps',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterLink, TranslateModule],
  template: `
    <div class="h-full bg-gray-50 overflow-auto">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
        <div class="mb-6 sm:mb-8 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div>
            <h1 class="text-2xl sm:text-3xl font-bold text-gray-900">Manage User Apps</h1>
            <p class="mt-1 text-xs sm:text-sm text-gray-500">
              Assign or remove application access for this user.
            </p>
          </div>
          <a routerLink="/admin/users" class="text-indigo-600 hover:text-indigo-900 font-medium text-sm sm:text-base whitespace-nowrap">
            &larr; Back to Users
          </a>
        </div>

        <div class="bg-white shadow rounded-lg overflow-hidden">
          <div class="p-4 sm:p-6">
            @if (isLoading()) {
            <div class="text-center py-8">
              <p class="text-gray-500 text-sm">Loading...</p>
            </div>
            }

            @if (!isLoading()) {
            <div class="space-y-3 sm:space-y-4">
              @for (app of apps(); track app.id) {
              <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 p-3 sm:p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                <div class="flex items-center gap-3">
                  <img
                    [src]="app.icon_url || 'assets/default-app.png'"
                    alt=""
                    class="h-10 w-10 rounded-full bg-gray-200 shrink-0"
                  />
                  <div class="min-w-0">
                    <h3 class="text-sm sm:text-lg font-medium text-gray-900 truncate">{{ app.name }}</h3>
                    <p class="text-xs sm:text-sm text-gray-500 truncate">{{ app.url }}</p>
                  </div>
                </div>
                <button
                  (click)="toggleApp(app.id)"
                  [class.bg-red-600]="isAssigned(app.id)"
                  [class.hover:bg-red-700]="isAssigned(app.id)"
                  [class.bg-green-600]="!isAssigned(app.id)"
                  [class.hover:bg-green-700]="!isAssigned(app.id)"
                  class="px-3 sm:px-4 py-2 border border-transparent text-xs sm:text-sm font-medium rounded-md text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 whitespace-nowrap shrink-0 w-full sm:w-auto"
                >
                  {{ isAssigned(app.id) ? 'Remove' : 'Assign' }}
                </button>
              </div>
              }
            </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
})
export class UserAppsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private adminService = inject(AdminService);
  private appService = inject(AppService);

  userId = signal<string>('');
  apps = this.appService.apps; // Use existing apps signal from AppService
  assignedAppIds = signal<Set<string>>(new Set());
  isLoading = signal<boolean>(true);

  ngOnInit() {
    this.userId.set(this.route.snapshot.paramMap.get('id') || '');
    this.loadData();
  }

  loadData() {
    this.isLoading.set(true);
    // Load all apps first if not loaded
    if (this.apps().length === 0) {
      this.appService.loadApps();
    }

    // Load assigned apps
    this.adminService.getUserApps(this.userId()).subscribe({
      next: (res) => {
        this.assignedAppIds.set(new Set(res.app_ids));
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false),
    });
  }

  isAssigned(appId: string): boolean {
    return this.assignedAppIds().has(appId);
  }

  toggleApp(appId: string) {
    const userId = this.userId();
    if (this.isAssigned(appId)) {
      this.adminService.unassignApp(userId, appId).subscribe(() => {
        this.assignedAppIds.update((ids) => {
          const newIds = new Set(ids);
          newIds.delete(appId);
          return newIds;
        });
      });
    } else {
      this.adminService.assignApp(userId, appId).subscribe(() => {
        this.assignedAppIds.update((ids) => {
          const newIds = new Set(ids);
          newIds.add(appId);
          return newIds;
        });
      });
    }
  }
}
