import { TestBed } from '@angular/core/testing';
import { PROJECTS } from '../../data/portfolio.data';
import { ProjectsCarousel } from './projects-carousel';

type MatchMediaListener = (event: MediaQueryListEvent) => void;

function mockViewportMatchMedia(initial: { small: boolean; medium: boolean }) {
  const state = { ...initial };
  const smallListeners = new Set<MatchMediaListener>();
  const mediumListeners = new Set<MatchMediaListener>();

  const buildQuery = (query: string, key: 'small' | 'medium', listeners: Set<MatchMediaListener>) =>
    ({
      get matches() {
        return state[key];
      },
      media: query,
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
    }) as unknown as MediaQueryList;

  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    writable: true,
    value: (query: string) => {
      if (query.includes('600px')) {
        return buildQuery(query, 'small', smallListeners);
      }
      return buildQuery(query, 'medium', mediumListeners);
    },
  });

  return {
    setViewport(next: { small: boolean; medium: boolean }) {
      const smallChanged = state.small !== next.small;
      const mediumChanged = state.medium !== next.medium;
      state.small = next.small;
      state.medium = next.medium;
      if (smallChanged) {
        const event = { matches: next.small } as MediaQueryListEvent;
        for (const listener of smallListeners) {
          listener(event);
        }
      }
      if (mediumChanged) {
        const event = { matches: next.medium } as MediaQueryListEvent;
        for (const listener of mediumListeners) {
          listener(event);
        }
      }
    },
  };
}

describe('ProjectsCarousel', () => {
  const originalMatchMedia = window.matchMedia;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsCarousel],
    }).compileComponents();
  });

  afterEach(() => {
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: originalMatchMedia,
    });
  });

  it('renders 3 projects on page 1 with pagination controls and rel="noopener noreferrer" on CTA links', async () => {
    const fixture = TestBed.createComponent(ProjectsCarousel);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const cards = Array.from(root.querySelectorAll('.projects-grid .project-card'));
    const links = Array.from(root.querySelectorAll('.projects-grid a.btn-primary'));

    expect(PROJECTS).toHaveLength(8);
    expect(cards).toHaveLength(3);

    const previewableCards = cards.filter((card) => card.classList.contains('is-previewable'));
    expect(previewableCards).toHaveLength(2);
    for (const card of previewableCards) {
      expect(card.getAttribute('tabindex')).toBe('0');
      expect(card.getAttribute('role')).toBe('button');
    }

    expect(links).toHaveLength(3);
    for (const link of links) {
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toBe('noopener noreferrer');
    }

    const pageButtons = Array.from(
      root.querySelectorAll<HTMLButtonElement>('.projects-pagination .pagination-page'),
    );
    expect(pageButtons.map((b) => b.textContent?.trim())).toEqual(['1', '2', '3']);
    expect(pageButtons[0].getAttribute('aria-current')).toBe('page');
  });

  it('navigates across pages via Vorige, page numbers, and Volgende', async () => {
    const fixture = TestBed.createComponent(ProjectsCarousel);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const getButtons = () =>
      Array.from(root.querySelectorAll<HTMLButtonElement>('.projects-pagination .pagination-btn'));

    expect(getButtons()[0].disabled).toBe(true);
    expect(getButtons()[4].disabled).toBe(false);

    // Click Volgende -> page 2 (3 projects) with slide-next animation class
    getButtons()[4].click();
    await fixture.whenStable();
    expect(root.querySelectorAll('.projects-grid .project-card')).toHaveLength(3);
    expect(getButtons()[2].getAttribute('aria-current')).toBe('page');
    expect(getButtons()[0].disabled).toBe(false);
    expect(getButtons()[4].disabled).toBe(false);
    expect(root.querySelector('.projects-grid')?.className).toContain('slide-next-');

    // Click page 3 -> remaining 2 projects
    getButtons()[3].click();
    await fixture.whenStable();
    expect(root.querySelectorAll('.projects-grid .project-card')).toHaveLength(2);
    expect(getButtons()[3].getAttribute('aria-current')).toBe('page');
    expect(getButtons()[4].disabled).toBe(true);

    // Click Vorige -> back to page 2 with slide-prev animation class
    getButtons()[0].click();
    await fixture.whenStable();
    expect(root.querySelectorAll('.projects-grid .project-card')).toHaveLength(3);
    expect(getButtons()[2].getAttribute('aria-current')).toBe('page');
    expect(root.querySelector('.projects-grid')?.className).toContain('slide-prev-');
  });

  it('filters projects accurately and resets pagination to page 1', async () => {
    const fixture = TestBed.createComponent(ProjectsCarousel);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const filterButtons = Array.from(
      root.querySelectorAll<HTMLButtonElement>('.project-filters .project-filter-btn'),
    );

    expect(filterButtons.map((b) => b.textContent?.trim())).toEqual([
      'Alle (8)',
      'AI & 3D (2)',
      'Web & Angular (4)',
      'Basis (2)',
    ]);

    // Move to page 2 first, then filter to AI & 3D (2) -> resets to page 1 and hides pagination
    const nextBtn = root.querySelectorAll<HTMLButtonElement>(
      '.projects-pagination .pagination-btn',
    )[4];
    nextBtn.click();
    await fixture.whenStable();

    filterButtons[1].click();
    await fixture.whenStable();
    expect(root.querySelectorAll('.projects-grid .project-card')).toHaveLength(2);
    expect(root.querySelector('.projects-pagination')).toBeNull();

    // Filter to Web & Angular (4) -> 3 on page 1, 1 on page 2
    filterButtons[2].click();
    await fixture.whenStable();
    expect(root.querySelectorAll('.projects-grid .project-card')).toHaveLength(3);
    const webPages = root.querySelectorAll<HTMLButtonElement>('.projects-pagination .pagination-page');
    expect(webPages).toHaveLength(2);
    webPages[1].click();
    await fixture.whenStable();
    expect(root.querySelectorAll('.projects-grid .project-card')).toHaveLength(1);

    // Filter to Basis (2) -> 2 cards, no pagination
    filterButtons[3].click();
    await fixture.whenStable();
    expect(root.querySelectorAll('.projects-grid .project-card')).toHaveLength(2);
    expect(root.querySelector('.projects-pagination')).toBeNull();

    // Back to Alle (8) -> page 1 with 3 cards
    filterButtons[0].click();
    await fixture.whenStable();
    expect(root.querySelectorAll('.projects-grid .project-card')).toHaveLength(3);
  });

  it('opens lightbox on previewable card click and restores focus when closed', async () => {
    const fixture = TestBed.createComponent(ProjectsCarousel);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const firstCard = root.querySelector('.projects-grid .project-card.is-previewable') as HTMLElement;
    const overlay = root.querySelector('#imagePopupModal') as HTMLElement;

    expect(overlay.classList.contains('is-open')).toBe(false);

    firstCard.click();
    await fixture.whenStable();

    expect(overlay.classList.contains('is-open')).toBe(true);
    expect(root.querySelector('#imagePopupTitle')?.textContent).toBe(PROJECTS[0].title);

    const closeBtn = root.querySelector('.image-popup-close') as HTMLButtonElement;
    closeBtn.click();
    await fixture.whenStable();

    expect(overlay.classList.contains('is-open')).toBe(false);
    expect(document.activeElement).toBe(firstCard);
  });

  it('opens lightbox on Enter and Space keydown on previewable cards', async () => {
    const fixture = TestBed.createComponent(ProjectsCarousel);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const cards = root.querySelectorAll<HTMLElement>('.projects-grid .project-card.is-previewable');
    const overlay = root.querySelector('#imagePopupModal') as HTMLElement;
    const closeBtn = root.querySelector('.image-popup-close') as HTMLButtonElement;

    cards[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    await fixture.whenStable();
    expect(overlay.classList.contains('is-open')).toBe(true);
    expect(root.querySelector('#imagePopupTitle')?.textContent).toBe(PROJECTS[0].title);

    closeBtn.click();
    await fixture.whenStable();
    expect(overlay.classList.contains('is-open')).toBe(false);

    cards[1].dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }));
    await fixture.whenStable();
    expect(overlay.classList.contains('is-open')).toBe(true);
    expect(root.querySelector('#imagePopupTitle')?.textContent).toBe(PROJECTS[1].title);
  });

  it('does not open lightbox when CTA link inside card or placeholder card is clicked', async () => {
    const fixture = TestBed.createComponent(ProjectsCarousel);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const ctaLink = root.querySelector('.projects-grid a.btn-primary') as HTMLAnchorElement;
    const overlay = root.querySelector('#imagePopupModal') as HTMLElement;

    ctaLink.addEventListener('click', (event) => event.preventDefault());
    ctaLink.click();
    await fixture.whenStable();

    expect(overlay.classList.contains('is-open')).toBe(false);
    expect(root.querySelector('#imagePopupImg')).toBeNull();

    const placeholderCard = root.querySelector(
      '.projects-grid .project-card:not(.is-previewable)',
    ) as HTMLElement;
    placeholderCard.click();
    await fixture.whenStable();

    expect(overlay.classList.contains('is-open')).toBe(false);
  });

  it('limits page size to 2 cards on tablet viewports (max-width: 900px)', async () => {
    mockViewportMatchMedia({ small: false, medium: true });
    const fixture = TestBed.createComponent(ProjectsCarousel);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelectorAll('.projects-grid .project-card')).toHaveLength(2);
    expect(root.querySelectorAll('.projects-pagination .pagination-page')).toHaveLength(4);
  });

  it('limits page size to 1 card on small mobile viewports and shows compact page status', async () => {
    mockViewportMatchMedia({ small: true, medium: true });
    const fixture = TestBed.createComponent(ProjectsCarousel);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelectorAll('.projects-grid .project-card')).toHaveLength(1);
    expect(root.querySelectorAll('.projects-pagination .pagination-page')).toHaveLength(8);
    expect(root.querySelector('.pagination-status')?.textContent?.trim()).toBe('1 / 8');
  });

  it('keeps the first visible project in view when resizing from mobile to tablet and desktop', async () => {
    const controller = mockViewportMatchMedia({ small: true, medium: true });
    const fixture = TestBed.createComponent(ProjectsCarousel);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    // Navigate to page 5 on mobile (showing PROJECTS[4]).
    const nextBtn = () =>
      Array.from(root.querySelectorAll<HTMLButtonElement>('.projects-pagination .pagination-btn')).at(-1)!;
    for (let i = 0; i < 4; i++) {
      nextBtn().click();
      await fixture.whenStable();
    }
    expect(root.querySelector('.projects-grid .card-title')?.textContent?.trim()).toBe(PROJECTS[4].title);

    // Resize to tablet (2 per page): index 4 sits on page 3 (first item PROJECTS[4]).
    controller.setViewport({ small: false, medium: true });
    await fixture.whenStable();
    expect(root.querySelectorAll('.projects-grid .project-card')).toHaveLength(2);
    expect(root.querySelector('.pagination-status')?.textContent?.trim()).toBe('3 / 4');
    expect(root.querySelector('.projects-grid .card-title')?.textContent?.trim()).toBe(PROJECTS[4].title);

    // Resize to desktop (3 per page): index 4 sits on page 2 (PROJECTS[3..5]).
    controller.setViewport({ small: false, medium: false });
    await fixture.whenStable();
    const titles = Array.from(root.querySelectorAll('.projects-grid .card-title')).map((el) =>
      el.textContent?.trim(),
    );
    expect(titles).toEqual([PROJECTS[3].title, PROJECTS[4].title, PROJECTS[5].title]);
    expect(root.querySelector('.pagination-status')?.textContent?.trim()).toBe('2 / 3');
  });
});
