import { TestBed } from '@angular/core/testing';
import { PROJECTS } from '../../data/portfolio.data';
import { ProjectsCarousel } from './projects-carousel';

describe('ProjectsCarousel', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsCarousel],
    }).compileComponents();
  });

  it('renders all 8 projects with rel="noopener noreferrer" on CTA links and button role on image-backed cards', async () => {
    const fixture = TestBed.createComponent(ProjectsCarousel);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const cards = Array.from(root.querySelectorAll('.projects-grid .project-card'));
    const links = Array.from(root.querySelectorAll('.projects-grid a.btn-primary'));

    expect(cards).toHaveLength(PROJECTS.length);
    expect(PROJECTS).toHaveLength(8);

    const previewableCards = cards.filter((card) => card.classList.contains('is-previewable'));
    expect(previewableCards).toHaveLength(PROJECTS.filter((p) => !!p.imageSrc).length);
    for (const card of previewableCards) {
      expect(card.getAttribute('tabindex')).toBe('0');
      expect(card.getAttribute('role')).toBe('button');
    }

    expect(links).toHaveLength(PROJECTS.length);
    for (const link of links) {
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toBe('noopener noreferrer');
    }
  });

  it('filters projects accurately when category buttons are clicked', async () => {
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
    expect(filterButtons[0].getAttribute('aria-pressed')).toBe('true');

    filterButtons[1].click();
    await fixture.whenStable();
    expect(root.querySelectorAll('.projects-grid .project-card')).toHaveLength(2);
    expect(filterButtons[1].getAttribute('aria-pressed')).toBe('true');

    filterButtons[2].click();
    await fixture.whenStable();
    expect(root.querySelectorAll('.projects-grid .project-card')).toHaveLength(4);

    filterButtons[3].click();
    await fixture.whenStable();
    expect(root.querySelectorAll('.projects-grid .project-card')).toHaveLength(2);

    filterButtons[0].click();
    await fixture.whenStable();
    expect(root.querySelectorAll('.projects-grid .project-card')).toHaveLength(8);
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
