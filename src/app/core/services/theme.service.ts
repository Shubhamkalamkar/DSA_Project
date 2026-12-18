import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';

export type ThemeMode = 'light' | 'dark' | 'system';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  readonly mode = signal<ThemeMode>('system');

  setTheme(mode: ThemeMode): void {
    this.mode.set(mode);
    const root = this.document.documentElement;
    root.classList.remove('av-theme-light', 'av-theme-dark');
    if (mode === 'light') {
      root.classList.add('av-theme-light');
    } else if (mode === 'dark') {
      root.classList.add('av-theme-dark');
    }
  }

  toggleTheme(): void {
    const next: ThemeMode = this.mode() === 'dark' ? 'light' : 'dark';
    this.setTheme(next);
  }
}
