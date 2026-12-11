import { DestroyRef, Injectable, computed, effect, inject, signal } from '@angular/core';

export type PortfolioTheme = 'dark' | 'light';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly storageKey = 'portfolio-theme';
  private readonly destroyRef = inject(DestroyRef);

  readonly theme = signal<PortfolioTheme>(this.readInitialTheme());
  readonly isLight = computed(() => this.theme() === 'light');

  constructor() {
    // Sync data-theme and browser theme-color without persisting until the user chooses a mode.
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
          metaTheme.content = current === 'light' ? '#E6E9EE' : '#0E151B';
        }
      }
    });

    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: light)');
      const onSystemChange = (event: MediaQueryListEvent) => {
        // Keep following OS theme changes until a manual choice is saved.
        if (!this.readSavedTheme()) {
          this.theme.set(event.matches ? 'light' : 'dark');
        }
      };

      mediaQuery.addEventListener('change', onSystemChange);
      this.destroyRef.onDestroy(() => mediaQuery.removeEventListener('change', onSystemChange));
    }
  }

  toggle(): void {
    this.setTheme(this.theme() === 'light' ? 'dark' : 'light');
  }

  setTheme(mode: PortfolioTheme): void {
    this.theme.set(mode);
    try {
      localStorage.setItem(this.storageKey, mode);
    } catch {
      // Ignore storage write errors in restricted browsing contexts.
    }
  }

  private readSavedTheme(): PortfolioTheme | null {
    try {
      const stored = localStorage.getItem(this.storageKey);
      return stored === 'light' || stored === 'dark' ? stored : null;
    } catch {
      return null;
    }
  }

  private readInitialTheme(): PortfolioTheme {
    const saved = this.readSavedTheme();
    if (saved) {
      return saved;
    }

    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    }

    return 'dark';
  }
}
