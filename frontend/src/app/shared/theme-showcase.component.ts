import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Theme Showcase Component
 * Demonstrates the coordinated Orange Material Design 3 + Tailwind CSS theme
 */
@Component({
  selector: 'app-theme-showcase',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-6 space-y-8">
      <h1 class="text-3xl font-bold text-primary">Design System Showcase</h1>

      <!-- Primary Colors -->
      <section>
        <h2 class="text-2xl font-semibold mb-4 text-gray-900">Primary Orange Colors</h2>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          @for (color of primaryColors; track color.name) {
          <div class="text-center">
            <div
              [style.backgroundColor]="color.hex"
              class="w-full h-20 rounded-lg shadow-md mb-2 border border-gray-200"
            ></div>
            <p class="text-xs font-semibold text-gray-700">{{ color.name }}</p>
            <p class="text-xs text-gray-500">{{ color.hex }}</p>
          </div>
          }
        </div>
      </section>

      <!-- Semantic Colors -->
      <section>
        <h2 class="text-2xl font-semibold mb-4 text-gray-900">Semantic Colors</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="p-4 bg-success bg-opacity-10 border border-success rounded-lg">
            <p class="font-semibold text-success">Success Color</p>
            <p class="text-sm text-gray-600">#10b981</p>
          </div>
          <div class="p-4 bg-warning bg-opacity-10 border border-warning rounded-lg">
            <p class="font-semibold text-warning">Warning Color</p>
            <p class="text-sm text-gray-600">#f59e0b</p>
          </div>
          <div class="p-4 bg-error bg-opacity-10 border border-error rounded-lg">
            <p class="font-semibold text-error">Error Color</p>
            <p class="text-sm text-gray-600">#ef4444</p>
          </div>
          <div class="p-4 bg-info bg-opacity-10 border border-info rounded-lg">
            <p class="font-semibold text-info">Info Color</p>
            <p class="text-sm text-gray-600">#3b82f6</p>
          </div>
        </div>
      </section>

      <!-- Component Examples -->
      <section>
        <h2 class="text-2xl font-semibold mb-4 text-gray-900">Component Examples</h2>
        <div class="space-y-4">
          <!-- Buttons -->
          <div>
            <h3 class="font-semibold text-lg mb-2">Buttons</h3>
            <div class="flex flex-wrap gap-2">
              <button class="px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary-700">
                Primary Button
              </button>
              <button class="px-4 py-2 bg-primary-200 text-primary-900 rounded-lg font-medium hover:bg-primary-300">
                Secondary Button
              </button>
              <button class="px-4 py-2 border-2 border-primary text-primary rounded-lg font-medium hover:bg-primary-50">
                Outline Button
              </button>
            </div>
          </div>

          <!-- Cards -->
          <div>
            <h3 class="font-semibold text-lg mb-2">Cards</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="p-4 bg-white rounded-lg shadow-md border-l-4 border-primary">
                <h4 class="font-semibold text-gray-900 mb-1">Card Title</h4>
                <p class="text-sm text-gray-600">This is a card with accent border</p>
              </div>
              <div class="p-4 bg-primary-50 rounded-lg border border-primary-200">
                <h4 class="font-semibold text-primary-900 mb-1">Accent Card</h4>
                <p class="text-sm text-primary-700">Card with accent background</p>
              </div>
            </div>
          </div>

          <!-- Badges/Tags -->
          <div>
            <h3 class="font-semibold text-lg mb-2">Badges</h3>
            <div class="flex flex-wrap gap-2">
              <span class="px-3 py-1 bg-primary text-white text-xs font-semibold rounded-full">
                Primary Badge
              </span>
              <span class="px-3 py-1 bg-primary-100 text-primary-800 text-xs font-semibold rounded-full">
                Light Badge
              </span>
              <span class="px-3 py-1 bg-success text-white text-xs font-semibold rounded-full">
                Success Badge
              </span>
              <span class="px-3 py-1 bg-warning text-white text-xs font-semibold rounded-full">
                Warning Badge
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- Typography -->
      <section>
        <h2 class="text-2xl font-semibold mb-4 text-gray-900">Typography</h2>
        <h3 class="text-xl font-semibold text-primary mb-2">Heading 3 in Primary</h3>
        <p class="text-gray-700 mb-2">Regular text in gray-700</p>
        <p class="text-gray-600 text-sm">Small secondary text in gray-600</p>
      </section>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
        background: var(--color-gray-50);
      }

      @media (prefers-color-scheme: dark) {
        :host {
          background: var(--color-gray-900);
        }
      }

      /* Custom color utilities for demo */
      :host ::ng-deep .text-primary {
        color: var(--color-primary);
      }

      :host ::ng-deep .bg-primary {
        background-color: var(--color-primary);
      }

      :host ::ng-deep .bg-primary-50 {
        background-color: var(--color-primary-50);
      }

      :host ::ng-deep .bg-primary-100 {
        background-color: var(--color-primary-100);
      }

      :host ::ng-deep .bg-primary-200 {
        background-color: var(--color-primary-200);
      }

      :host ::ng-deep .bg-primary-700 {
        background-color: var(--color-primary-700);
      }

      :host ::ng-deep .text-primary-800 {
        color: var(--color-primary-800);
      }

      :host ::ng-deep .text-primary-900 {
        color: var(--color-primary-900);
      }

      :host ::ng-deep .border-primary {
        border-color: var(--color-primary);
      }

      :host ::ng-deep .border-primary-200 {
        border-color: var(--color-primary-200);
      }

      :host ::ng-deep .text-success {
        color: var(--color-success);
      }

      :host ::ng-deep .bg-success {
        background-color: var(--color-success);
      }

      :host ::ng-deep .text-warning {
        color: var(--color-warning);
      }

      :host ::ng-deep .bg-warning {
        background-color: var(--color-warning);
      }

      :host ::ng-deep .text-error {
        color: var(--color-error);
      }

      :host ::ng-deep .bg-error {
        background-color: var(--color-error);
      }

      :host ::ng-deep .text-info {
        color: var(--color-info);
      }

      :host ::ng-deep .bg-info {
        background-color: var(--color-info);
      }

      :host ::ng-deep .text-gray-900 {
        color: var(--color-gray-900);
      }

      :host ::ng-deep .text-gray-700 {
        color: var(--color-gray-700);
      }

      :host ::ng-deep .text-gray-600 {
        color: var(--color-gray-600);
      }

      :host ::ng-deep .text-gray-500 {
        color: var(--color-gray-500);
      }

      :host ::ng-deep .bg-white {
        background-color: white;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ThemeShowcaseComponent {
  primaryColors = [
    { name: 'primary-50', hex: '#fff7ed' },
    { name: 'primary-100', hex: '#ffedd5' },
    { name: 'primary-200', hex: '#fed7aa' },
    { name: 'primary-300', hex: '#fdba74' },
    { name: 'primary-400', hex: '#fb923c' },
    { name: 'primary-500', hex: '#f97316' },
    { name: 'primary-600', hex: '#ea580c' },
    { name: 'primary-700', hex: '#c2410c' },
    { name: 'primary-800', hex: '#9a360b' },
    { name: 'primary-900', hex: '#7c2d12' },
  ];
}
