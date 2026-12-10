import { TestBed } from '@angular/core/testing';
import { PROJECTS } from '../../data/portfolio.data';
import { ProjectsCarousel } from './projects-carousel';

describe('ProjectsCarousel', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsCarousel],
    }).compileComponents();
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
});
