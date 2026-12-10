import { Injectable, computed, effect, signal } from '@angular/core';

export type PortfolioTheme = 'dark' | 'light';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly storageKey = 'portfolio-theme';

  readonly theme = signal<PortfolioTheme>(this.readInitialTheme());
  readonly isLight = computed(() => this.theme() === 'light');

  constructor() {
    // Sync data-theme attribute, browser theme-color meta, and localStorage on every change.
    effect(() => {
      const current = this.theme();
      if (typeof document !== 'undefined') {
        const root = document.documentElement;
        if (current === 'light') {
          root.setAttribute('data-theme', 'light');
        } else {
          root.removeAttribute('data-theme');
        }

        const metaTheme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
        if (metaTheme) {
          metaTheme.content = current === 'light' ? '#F4F6F8' : '#0E151B';
        }
      }

      try {
        localStorage.setItem(this.storageKey, current);
      } catch {
        // Ignore storage write errors in restricted browsing contexts.
      }
    });
  }

  toggle(): void {
    this.theme.update((current) => (current === 'light' ? 'dark' : 'light'));
  }

  setTheme(mode: PortfolioTheme): void {
    this.theme.set(mode);
  }

  private readInitialTheme(): PortfolioTheme {
    try {
      return localStorage.getItem(this.storageKey) === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  }
}
