import { Component, ChangeDetectionStrategy, signal, OnDestroy, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MediaMatcher } from '@angular/cdk/layout';
import { NavbarComponent } from '@core/layout/navbar.component';
import { SidebarComponent } from '@core/layout/sidebar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, MatSidenavModule, NavbarComponent, SidebarComponent],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App implements OnDestroy {
  private media = inject(MediaMatcher);
  private mobileQuery: MediaQueryList;
  private mobileQueryListener: () => void;

  isMobile = signal(false);

  constructor() {
    this.mobileQuery = this.media.matchMedia('(max-width: 1024px)');
    this.isMobile.set(this.mobileQuery.matches);
    this.mobileQueryListener = () => this.isMobile.set(this.mobileQuery.matches);
    this.mobileQuery.addEventListener('change', this.mobileQueryListener);
  }

  ngOnDestroy(): void {
    this.mobileQuery.removeEventListener('change', this.mobileQueryListener);
  }
}
