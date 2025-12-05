import { Component, ChangeDetectionStrategy, inject, OnInit, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProfileStore, UserProfile } from '@core/services/profile.store';
import { TranslateModule } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ReactiveFormsModule, TranslateModule, RouterLink],
  template: `
    <div class="h-full bg-gray-50 overflow-auto">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
        <!-- Header -->
        <div class="mb-6 sm:mb-8 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div>
            <h1 class="text-2xl sm:text-3xl font-bold text-gray-900">{{ 'profile.title' | translate }}</h1>
            <p class="mt-1 text-sm text-gray-500">{{ 'profile.subtitle' | translate }}</p>
          </div>
          <a routerLink="/dashboard" class="text-indigo-600 hover:text-indigo-900 font-medium text-sm sm:text-base whitespace-nowrap">
            &larr; {{ 'profile.backToDashboard' | translate }}
          </a>
        </div>

        <div class="bg-white shadow rounded-lg overflow-hidden">
          <!-- Loading State -->
          @if (store.isLoading() && !store.profile()) {
          <div class="p-12 text-center">
            <svg
              class="animate-spin h-10 w-10 text-indigo-600 mx-auto"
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
            <p class="mt-4 text-gray-500">{{ 'profile.loading' | translate }}</p>
          </div>
          }

          <!-- Error State -->
          @if (store.error()) {
          <div class="p-6 bg-red-50 border-l-4 border-red-400">
            <div class="flex">
              <div class="shrink-0">
                <svg
                  class="h-5 w-5 text-red-400"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fill-rule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clip-rule="evenodd"
                  />
                </svg>
              </div>
              <div class="ml-3">
                <p class="text-sm text-red-700">{{ store.error() }}</p>
              </div>
            </div>
          </div>
          }

          <!-- Profile Form -->
          @if (store.profile()) {
          <form
            [formGroup]="profileForm"
            (ngSubmit)="onSubmit()"
            class="divide-y divide-gray-200"
          >
            <!-- Basic Info -->
            <div class="p-4 sm:p-6 space-y-6">
              <h2 class="text-lg sm:text-xl font-semibold text-gray-800">
                {{ 'profile.basicInfo' | translate }}
              </h2>
              <div class="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                <div>
                  <label for="full_name" class="block text-sm font-medium text-gray-700">{{
                    'profile.fullName' | translate
                  }}</label>
                  <div class="mt-1">
                    <input
                      type="text"
                      id="full_name"
                      formControlName="full_name"
                      class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md p-2 border"
                    />
                  </div>
                </div>

                <div>
                  <label for="email" class="block text-sm font-medium text-gray-700">{{
                    'profile.email' | translate
                  }}</label>
                  <div class="mt-1">
                    <input
                      type="email"
                      id="email"
                      formControlName="email"
                      class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md p-2 border bg-gray-100"
                      readonly
                    />
                  </div>
                </div>

                <div class="sm:col-span-2">
                  <label for="bio" class="block text-sm font-medium text-gray-700">{{
                    'profile.bio' | translate
                  }}</label>
                  <div class="mt-1">
                    <textarea
                      id="bio"
                      formControlName="bio"
                      rows="3"
                      class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md p-2 border"
                    ></textarea>
                  </div>
                  <p class="mt-2 text-sm text-gray-500">{{ 'profile.bioHint' | translate }}</p>
                </div>
              </div>
            </div>

            <!-- Skills -->
            <div class="p-4 sm:p-6 space-y-6">
              <h2 class="text-lg sm:text-xl font-semibold text-gray-800">
                {{ 'profile.skills' | translate }}
              </h2>
              <div>
                <label for="skills" class="block text-sm font-medium text-gray-700">{{
                  'profile.skillsLabel' | translate
                }}</label>
                <div class="mt-1">
                  <input
                    type="text"
                    id="skills"
                    formControlName="skills"
                    class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md p-2 border"
                  />
                </div>
                <p class="mt-2 text-sm text-gray-500">{{ 'profile.skillsHint' | translate }}</p>
              </div>
            </div>

            <!-- Job History (Simplified for now) -->
            <!-- Future: Add FormArray for Job History -->

            <!-- Actions -->
            <div class="px-4 sm:px-6 py-3 bg-gray-50 text-center sm:text-right">
              <button
                type="submit"
                [disabled]="profileForm.invalid || store.isLoading()"
                class="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
              >
                @if (store.isLoading()) {
                <span>{{ 'profile.saving' | translate }}</span>
                } @else {
                <span>{{ 'profile.save' | translate }}</span>
                }
              </button>
            </div>
          </form>
          }
        </div>
      </div>
    </div>
  `,
  styles: [],
})
export class ProfileComponent implements OnInit {
  readonly store = inject(ProfileStore);
  private fb = inject(FormBuilder);

  profileForm = this.fb.group({
    full_name: ['', Validators.required],
    email: [''],
    bio: [''],
    skills: [''], // Comma separated for simplicity
  });

  ngOnInit() {
    this.store.loadProfile();

    // Update form when profile loads
    // Note: In a real app, use effect() or subscribe
    // For simplicity, I'll just use a timeout or effect if I was using signals fully in the form
    // But here I'll just subscribe to the signal in a way or use the service's subscribe
    // Actually, let's use an effect or just simple subscription in ngOnInit if loadProfile returned observable
    // But loadProfile is void.
    // Let's use a computed or effect.
    // Since I can't easily use effect() without constructor context or injection context issues sometimes,
    // I'll just patch the form when the signal changes.
    // Or better, modify loadProfile to return observable or just watch the signal.
  }

  constructor() {
    effect(() => {
      const profile = this.store.profile();
      if (profile) {
        this.profileForm.patchValue({
          full_name: profile.full_name,
          email: profile.email,
          bio: profile.bio,
          skills: profile.skills ? profile.skills.join(', ') : '',
        });
      }
    });
  }

  onSubmit() {
    if (this.profileForm.valid) {
      const formValue = this.profileForm.value as {
        full_name: string;
        email: string;
        bio: string;
        skills: string;
      };
      const profileData: Partial<UserProfile> = {
        full_name: formValue.full_name || '',
        bio: formValue.bio || '',
        skills: formValue.skills ? formValue.skills.split(',').map((s) => s.trim()) : [],
      };

      this.store.updateProfile(profileData);
    }
  }
}
