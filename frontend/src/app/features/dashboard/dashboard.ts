import { Component, ChangeDetectionStrategy, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppService } from '@core/services/app.service';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TranslateModule, FormsModule],
  template: `
    <div class="px-4 sm:px-6 lg:px-8 py-6">
      <!-- Search Bar -->
      <div class="mb-6 max-w-md mx-auto">
        <div class="relative rounded-md shadow-sm">
          <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg
              class="h-5 w-5 text-gray-400"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fill-rule="evenodd"
                d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                clip-rule="evenodd"
              />
            </svg>
          </div>
          <input
            type="text"
            class="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md p-3"
            [placeholder]="'dashboard.searchPlaceholder' | translate"
            [(ngModel)]="searchQuery"
            (keyup.enter)="onSearch()"
            (ngModelChange)="onSearch()"
          />
        </div>
      </div>

      @if (appService.isLoading()) {
      <div class="text-center py-10">
        <p class="text-gray-500">{{ 'dashboard.loading' | translate }}</p>
      </div>
      }

      @if (appService.error()) {
      <div class="text-center py-10">
        <p class="text-red-500">{{ appService.error() }}</p>
      </div>
      }

      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        @for (app of appService.apps(); track app.id) {
        <a
          [href]="app.url"
          target="_blank"
          class="block bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow duration-200"
        >
          <div class="p-4 sm:p-5 flex flex-col sm:flex-row items-center sm:items-center gap-3 sm:gap-4">
            <div class="shrink-0">
              <img
                class="h-10 sm:h-12 w-10 sm:w-12 rounded-full object-cover bg-gray-200"
                [src]="app.icon_url"
                [alt]="app.name"
                onerror="this.src='https://via.placeholder.com/48'"
              />
            </div>
            <div class="flex-1 min-w-0 text-center sm:text-left">
              <p class="text-sm sm:text-lg font-medium text-gray-900 truncate">
                {{ app.name }}
              </p>
              <p class="text-xs sm:text-sm text-gray-500 truncate">{{ 'dashboard.launch' | translate }}</p>
            </div>
          </div>
        </a>
        }
      </div>

      @if (!appService.isLoading() && appService.apps().length === 0 && !appService.error()) {
      <div class="text-center py-10">
        <p class="text-gray-500">{{ 'dashboard.noApps' | translate }}</p>
      </div>
      }
    </div>
  `,
  styles: [],
})
export class DashboardComponent implements OnInit {
  public appService = inject(AppService);

  searchQuery = '';

  ngOnInit() {
    this.appService.loadApps();
  }

  onSearch() {
    this.appService.loadApps(this.searchQuery);
  }
}
