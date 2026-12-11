import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

type MatchMediaListener = (event: MediaQueryListEvent) => void;

function mockMatchMedia(initialMatches: boolean) {
  let matches = initialMatches;
  const listeners = new Set<MatchMediaListener>();

  const mediaQuery = {
    get matches() {
      return matches;
    },
    media: '(prefers-color-scheme: light)',
    onchange: null,
    addEventListener: (_type: string, listener: MatchMediaListener) => {
      listeners.add(listener);
    },
    removeEventListener: (_type: string, listener: MatchMediaListener) => {
      listeners.delete(listener);
    },
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => true,
  } as unknown as MediaQueryList;

  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    writable: true,
    value: () => mediaQuery,
  });

  return {
    emit(nextMatches: boolean) {
      matches = nextMatches;
      const event = { matches: nextMatches } as MediaQueryListEvent;
      for (const listener of listeners) {
        listener(event);
      }
    },
  };
}

describe('ThemeService', () => {
  const originalMatchMedia = window.matchMedia;
  let metaThemeCreated = false;

  beforeEach(() => {
    localStorage.removeItem('portfolio-theme');
    document.documentElement.removeAttribute('data-theme');

    let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'theme-color';
      meta.content = '#0E151B';
      document.head.appendChild(meta);
      metaThemeCreated = true;
    } else {
      meta.content = '#0E151B';
    }
  });

  afterEach(() => {
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: originalMatchMedia,
    });
    localStorage.removeItem('portfolio-theme');
    document.documentElement.removeAttribute('data-theme');

    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (meta && metaThemeCreated) {
      meta.remove();
      metaThemeCreated = false;
    }
  });

  it('defaults to light when OS prefers light and no preference is stored', () => {
    mockMatchMedia(true);
    TestBed.configureTestingModule({});
    const service = TestBed.inject(ThemeService);
    TestBed.flushEffects();

    expect(service.theme()).toBe('light');
    expect(service.isLight()).toBe(true);
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.content).toBe('#E6E9EE');
    expect(localStorage.getItem('portfolio-theme')).toBeNull();
  });

  it('defaults to dark when OS does not prefer light and no preference is stored', () => {
    mockMatchMedia(false);
    TestBed.configureTestingModule({});
    const service = TestBed.inject(ThemeService);
    TestBed.flushEffects();

    expect(service.theme()).toBe('dark');
    expect(service.isLight()).toBe(false);
    expect(document.documentElement.getAttribute('data-theme')).toBeNull();
    expect(document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.content).toBe('#0E151B');
  });

  it('respects a saved localStorage dark override even when OS prefers light', () => {
    localStorage.setItem('portfolio-theme', 'dark');
    mockMatchMedia(true);
    TestBed.configureTestingModule({});
    const service = TestBed.inject(ThemeService);
    TestBed.flushEffects();

    expect(service.theme()).toBe('dark');
    expect(service.isLight()).toBe(false);
    expect(document.documentElement.getAttribute('data-theme')).toBeNull();
  });

  it('persists manual toggle choice in localStorage', () => {
    mockMatchMedia(false);
    TestBed.configureTestingModule({});
    const service = TestBed.inject(ThemeService);
    TestBed.flushEffects();

    service.toggle();
    TestBed.flushEffects();

    expect(service.theme()).toBe('light');
    expect(localStorage.getItem('portfolio-theme')).toBe('light');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  });

  it('follows live system preference changes until the user makes a manual toggle', () => {
    const controller = mockMatchMedia(false);
    TestBed.configureTestingModule({});
    const service = TestBed.inject(ThemeService);
    TestBed.flushEffects();

    controller.emit(true);
    TestBed.flushEffects();
    expect(service.theme()).toBe('light');

    service.toggle();
    TestBed.flushEffects();
    expect(service.theme()).toBe('dark');
    expect(localStorage.getItem('portfolio-theme')).toBe('dark');

    controller.emit(true);
    TestBed.flushEffects();
    expect(service.theme()).toBe('dark');
  });
});
