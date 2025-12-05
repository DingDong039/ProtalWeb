import { Component, ChangeDetectionStrategy, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '@core/services/admin.service';
import { TranslateModule } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TranslateModule, RouterLink, FormsModule],
  template: `
    <div class="h-full bg-gray-50 overflow-auto">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
        <!-- Header -->
        <div class="mb-6 sm:mb-8 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div>
            <h1 class="text-2xl sm:text-3xl font-bold text-gray-900">{{ 'admin.users.title' | translate }}</h1>
            <p class="mt-1 text-sm text-gray-500">{{ 'admin.users.subtitle' | translate }}</p>
          </div>
          <a routerLink="/dashboard" class="text-indigo-600 hover:text-indigo-900 font-medium text-sm sm:text-base whitespace-nowrap">
            &larr; {{ 'admin.backToDashboard' | translate }}
          </a>
        </div>

        <div class="bg-white shadow rounded-lg overflow-hidden">
          <!-- Toolbar -->
          <div class="p-3 sm:p-4 border-b border-gray-200 flex flex-col sm:flex-row gap-3 sm:gap-0 sm:justify-between sm:items-center bg-gray-50">
            <div class="relative rounded-md shadow-sm w-full sm:max-w-xs">
              <input
                type="text"
                [(ngModel)]="searchQuery"
                (keyup.enter)="onSearch()"
                class="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-4 sm:text-sm border-gray-300 rounded-md p-2 border text-sm"
                [placeholder]="'admin.users.searchPlaceholder' | translate"
              />
            </div>
            <button
              (click)="onSearch()"
              class="inline-flex justify-center items-center px-3 sm:px-4 py-2 border border-transparent text-xs sm:text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 whitespace-nowrap"
            >
              {{ 'admin.users.search' | translate }}
            </button>
          </div>

          <!-- Table - Responsive Card Layout on Mobile -->
          <div class="overflow-x-auto">
            <!-- Desktop Table -->
            <table class="min-w-full divide-y divide-gray-200 hidden sm:table">
              <thead class="bg-gray-50">
                <tr>
                  <th scope="col" class="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {{ 'admin.users.name' | translate }}
                  </th>
                  <th scope="col" class="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {{ 'admin.users.email' | translate }}
                  </th>
                  <th scope="col" class="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {{ 'admin.users.role' | translate }}
                  </th>
                  <th scope="col" class="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {{ 'admin.users.status' | translate }}
                  </th>
                  <th scope="col" class="relative px-3 sm:px-6 py-3">
                    <span class="sr-only">Edit</span>
                  </th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                @if (adminService.isLoading()) {
                <tr>
                  <td colspan="5" class="px-3 sm:px-6 py-4 text-center text-sm text-gray-500">
                    {{ 'admin.users.loading' | translate }}
                  </td>
                </tr>
                }
                @if (!adminService.isLoading() && adminService.users().length === 0) {
                <tr>
                  <td colspan="5" class="px-3 sm:px-6 py-4 text-center text-sm text-gray-500">
                    {{ 'admin.users.noUsers' | translate }}
                  </td>
                </tr>
                }
                @for (user of adminService.users(); track user.id) {
                <tr>
                  <td class="px-3 sm:px-6 py-4 whitespace-nowrap">
                    <div class="text-xs sm:text-sm font-medium text-gray-900">{{ user.full_name }}</div>
                  </td>
                  <td class="px-3 sm:px-6 py-4 whitespace-nowrap">
                    <div class="text-xs sm:text-sm text-gray-500">{{ user.email }}</div>
                  </td>
                  <td class="px-3 sm:px-6 py-4 whitespace-nowrap">
                    <span
                      class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
                      [ngClass]="{
                        'bg-green-100 text-green-800': user.role === 'admin',
                        'bg-gray-100 text-gray-800': user.role === 'user'
                      }"
                    >
                      {{ user.role }}
                    </span>
                  </td>
                  <td class="px-3 sm:px-6 py-4 whitespace-nowrap">
                    <span
                      class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800"
                    >
                      Active
                    </span>
                  </td>
                  <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-right text-xs sm:text-sm font-medium space-x-2">
                    <a
                      [routerLink]="['/admin/users', user.id, 'apps']"
                      class="text-indigo-600 hover:text-indigo-900"
                      >Apps</a
                    >
                    <a href="#" class="text-indigo-600 hover:text-indigo-900">Edit</a>
                  </td>
                </tr>
                }
              </tbody>
            </table>

            <!-- Mobile Card View -->
            <div class="divide-y divide-gray-200 sm:hidden">
              @if (adminService.isLoading()) {
              <div class="p-4 text-center text-sm text-gray-500">
                {{ 'admin.users.loading' | translate }}
              </div>
              }
              @if (!adminService.isLoading() && adminService.users().length === 0) {
              <div class="p-4 text-center text-sm text-gray-500">
                {{ 'admin.users.noUsers' | translate }}
              </div>
              }
              @for (user of adminService.users(); track user.id) {
              <div class="p-4 space-y-3">
                <div class="flex justify-between items-start gap-2">
                  <div>
                    <h3 class="font-medium text-gray-900 text-sm">{{ user.full_name }}</h3>
                    <p class="text-xs text-gray-500 mt-0.5">{{ user.email }}</p>
                  </div>
                  <span
                    class="px-2 py-1 text-xs leading-4 font-semibold rounded-full whitespace-nowrap"
                    [ngClass]="{
                      'bg-green-100 text-green-800': user.role === 'admin',
                      'bg-gray-100 text-gray-800': user.role === 'user'
                    }"
                  >
                    {{ user.role }}
                  </span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="px-2 py-1 text-xs leading-4 font-semibold rounded-full bg-green-100 text-green-800">
                    Active
                  </span>
                  <div class="flex gap-3 text-xs">
                    <a
                      [routerLink]="['/admin/users', user.id, 'apps']"
                      class="text-indigo-600 hover:text-indigo-900 font-medium"
                      >Apps</a
                    >
                    <a href="#" class="text-indigo-600 hover:text-indigo-900 font-medium">Edit</a>
                  </div>
                </div>
              </div>
              }
            </div>
          </div>

          <!-- Pagination -->
          <div
            class="bg-white px-4 sm:px-6 py-3 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0 text-center sm:text-left"
          >
            <div class="text-xs sm:text-sm text-gray-700">
              {{ 'admin.users.total' | translate }}: {{ adminService.total() }}
            </div>
            <div class="flex gap-2">
              <button
                [disabled]="currentPage === 1"
                (click)="changePage(currentPage - 1)"
                class="px-2 sm:px-3 py-1 text-xs sm:text-sm border rounded hover:bg-gray-50 disabled:opacity-50"
              >
                Prev
              </button>
              <span class="px-2 sm:px-3 py-1 text-xs sm:text-sm">{{ currentPage }}</span>
              <button
                (click)="changePage(currentPage + 1)"
                class="px-2 sm:px-3 py-1 text-xs sm:text-sm border rounded hover:bg-gray-50"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [],
})
export class UserListComponent implements OnInit {
  public adminService = inject(AdminService);

  searchQuery = '';
  currentPage = 1;
  pageSize = 10;

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.adminService.loadUsers(this.currentPage, this.pageSize, this.searchQuery);
  }

  onSearch() {
    this.currentPage = 1;
    this.loadUsers();
  }

  changePage(page: number) {
    if (page < 1) return;
    this.currentPage = page;
    this.loadUsers();
  }
}
