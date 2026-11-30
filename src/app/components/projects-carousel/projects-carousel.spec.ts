import { TestBed } from '@angular/core/testing';
import { PROJECTS } from '../../data/portfolio.data';
import { ProjectsCarousel } from './projects-carousel';

describe('ProjectsCarousel', () => {
  const originalInnerWidth = window.innerWidth;

  beforeEach(async () => {
    Object.defineProperty(window, 'innerWidth', {
      configurable: true,
      writable: true,
      value: 1024,
    });
    await TestBed.configureTestingModule({
      imports: [ProjectsCarousel],
    }).compileComponents();
  });

  afterEach(() => {
    Object.defineProperty(window, 'innerWidth', {
      configurable: true,
      writable: true,
      value: originalInnerWidth,
    });
  });

  it('renders all 7 projects with tabindex="0" on every card and rel="noopener noreferrer" on CTA links', async () => {
    const fixture = TestBed.createComponent(ProjectsCarousel);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const cards = Array.from(root.querySelectorAll('.carousel-item .card'));
    const links = Array.from(root.querySelectorAll('.carousel-item a.btn-primary'));

    expect(cards).toHaveLength(PROJECTS.length);
    expect(PROJECTS).toHaveLength(7);

    for (const card of cards) {
      expect(card.getAttribute('tabindex')).toBe('0');
      expect(card.getAttribute('role')).toBe('button');
    }

    expect(links).toHaveLength(PROJECTS.length);
    for (const link of links) {
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toBe('noopener noreferrer');
    }
  });

  it('disables Prev initially, increments index on Next, and disables Next at maxIndex', async () => {
    const fixture = TestBed.createComponent(ProjectsCarousel);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const buttons = root.querySelectorAll<HTMLButtonElement>('.carousel-controls button');
    const prevBtn = buttons[0];
    const nextBtn = buttons[1];

    expect(prevBtn.disabled).toBe(true);
    expect(nextBtn.disabled).toBe(false);

    // At 1024px (3 visible items), maxIndex for 7 projects is 4.
    for (let step = 0; step < 4; step++) {
      nextBtn.click();
      await fixture.whenStable();
    }

    const items = Array.from(root.querySelectorAll('.carousel-item'));
    expect(items[4].classList.contains('active')).toBe(true);
    expect(prevBtn.disabled).toBe(false);
    expect(nextBtn.disabled).toBe(true);

    prevBtn.click();
    await fixture.whenStable();

    expect(items[3].classList.contains('active')).toBe(true);
    expect(nextBtn.disabled).toBe(false);
  });

  it('updates visibleCount on window resize and clamps currentIndex', async () => {
    const fixture = TestBed.createComponent(ProjectsCarousel);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const nextBtn = root.querySelectorAll<HTMLButtonElement>('.carousel-controls button')[1];

    for (let step = 0; step < 4; step++) {
      nextBtn.click();
      await fixture.whenStable();
    }
    expect(nextBtn.disabled).toBe(true);

    Object.defineProperty(window, 'innerWidth', {
      configurable: true,
      writable: true,
      value: 800,
    });
    window.dispatchEvent(new Event('resize'));
    await fixture.whenStable();

    // At 800px (2 visible items), maxIndex is 5, so Next becomes enabled.
    expect(nextBtn.disabled).toBe(false);
  });

  it('opens lightbox on card click and restores focus to card when closed', async () => {
    const fixture = TestBed.createComponent(ProjectsCarousel);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const firstCard = root.querySelector('.carousel-item .card') as HTMLElement;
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

  it('opens lightbox on Enter and Space keydown on card', async () => {
    const fixture = TestBed.createComponent(ProjectsCarousel);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const cards = root.querySelectorAll<HTMLElement>('.carousel-item .card');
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

  it('does not open lightbox when CTA link inside card is clicked', async () => {
    const fixture = TestBed.createComponent(ProjectsCarousel);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const ctaLink = root.querySelector('.carousel-item a.btn-primary') as HTMLAnchorElement;
    const overlay = root.querySelector('#imagePopupModal') as HTMLElement;

    // Prevent jsdom navigation warning while still bubbling click to the card.
    ctaLink.addEventListener('click', (event) => event.preventDefault());
    ctaLink.click();
    await fixture.whenStable();

    expect(overlay.classList.contains('is-open')).toBe(false);
    expect(root.querySelector('#imagePopupImg')).toBeNull();
  });
});
