import { TestBed } from '@angular/core/testing';
import { Project } from '../../models/portfolio.models';
import { ImageLightbox } from './image-lightbox';

const MOCK_PROJECT: Project = {
  title: 'SyntraPXL bal',
  category: 'Basis',
  badge: 'Scratch Project',
  descriptions: ['Een opdracht waarbij wij bewegende voorwerpen diende in te stellen.'],
  imageSrc: 'assets/syntrapxl_bal.png',
  imageAlt: 'SyntraPXL bal Scratch-project',
  linkUrl: 'https://scratch.mit.edu/projects/1384123061/',
  linkLabel: 'Speel SyntraPXL Bal op Scratch',
};

describe('ImageLightbox', () => {
  const originalInnerWidth = window.innerWidth;
  const originalInnerHeight = window.innerHeight;

  const setViewport = (width: number, height: number) => {
    Object.defineProperty(window, 'innerWidth', { configurable: true, writable: true, value: width });
    Object.defineProperty(window, 'innerHeight', { configurable: true, writable: true, value: height });
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImageLightbox],
    }).compileComponents();
  });

  afterEach(() => {
    setViewport(originalInnerWidth, originalInnerHeight);
  });

  it('renders closed state with aria-hidden="true" and no img element', async () => {
    const fixture = TestBed.createComponent(ImageLightbox);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const overlay = root.querySelector('#imagePopupModal') as HTMLElement;
    const img = root.querySelector('#imagePopupImg');
    const title = root.querySelector('#imagePopupTitle') as HTMLElement;

    expect(overlay).toBeTruthy();
    expect(overlay.getAttribute('aria-hidden')).toBe('true');
    expect(overlay.classList.contains('is-open')).toBe(false);
    expect(img).toBeNull();
    expect(title.textContent).toBe('');
  });

  it('renders title, src, alt and focuses close button when opened', async () => {
    const fixture = TestBed.createComponent(ImageLightbox);
    await fixture.whenStable();

    fixture.componentRef.setInput('project', MOCK_PROJECT);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const overlay = root.querySelector('#imagePopupModal') as HTMLElement;
    const img = root.querySelector('#imagePopupImg') as HTMLImageElement;
    const title = root.querySelector('#imagePopupTitle') as HTMLElement;
    const closeBtn = root.querySelector('.image-popup-close') as HTMLButtonElement;

    expect(overlay.classList.contains('is-open')).toBe(true);
    expect(overlay.getAttribute('aria-hidden')).toBe('false');
    expect(title.textContent).toBe(MOCK_PROJECT.title);
    expect(img).toBeTruthy();
    expect(img.getAttribute('src')).toBe(MOCK_PROJECT.imageSrc);
    expect(img.getAttribute('alt')).toBe(MOCK_PROJECT.imageAlt);
    expect(document.activeElement).toBe(closeBtn);
  });

  it('emits closed when close button is clicked', async () => {
    const fixture = TestBed.createComponent(ImageLightbox);
    fixture.componentRef.setInput('project', MOCK_PROJECT);
    await fixture.whenStable();

    let closedCount = 0;
    fixture.componentInstance.closed.subscribe(() => {
      closedCount++;
    });

    const closeBtn = (fixture.nativeElement as HTMLElement).querySelector(
      '.image-popup-close',
    ) as HTMLButtonElement;
    closeBtn.click();

    expect(closedCount).toBe(1);
  });

  it('emits closed on overlay backdrop click but not on content click', async () => {
    const fixture = TestBed.createComponent(ImageLightbox);
    fixture.componentRef.setInput('project', MOCK_PROJECT);
    await fixture.whenStable();

    let closedCount = 0;
    fixture.componentInstance.closed.subscribe(() => {
      closedCount++;
    });

    const root = fixture.nativeElement as HTMLElement;
    const content = root.querySelector('.image-popup-content') as HTMLElement;
    const overlay = root.querySelector('#imagePopupModal') as HTMLElement;

    content.click();
    expect(closedCount).toBe(0);

    overlay.click();
    expect(closedCount).toBe(1);
  });

  it('emits closed on Escape key only when open', async () => {
    const fixture = TestBed.createComponent(ImageLightbox);
    await fixture.whenStable();

    let closedCount = 0;
    fixture.componentInstance.closed.subscribe(() => {
      closedCount++;
    });

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(closedCount).toBe(0);

    fixture.componentRef.setInput('project', MOCK_PROJECT);
    await fixture.whenStable();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(closedCount).toBe(1);
  });

  it('anchors preview over the clicked card on desktop while respecting top navbar clearance', async () => {
    setViewport(1280, 800);
    const anchor = document.createElement('article');
    anchor.getBoundingClientRect = () =>
      ({
        left: 100,
        top: 20,
        width: 320,
        height: 400,
        right: 420,
        bottom: 420,
        x: 100,
        y: 20,
        toJSON: () => {},
      }) as DOMRect;

    const fixture = TestBed.createComponent(ImageLightbox);
    fixture.componentRef.setInput('project', MOCK_PROJECT);
    fixture.componentRef.setInput('anchorElement', anchor);
    await fixture.whenStable();

    const content = (fixture.nativeElement as HTMLElement).querySelector(
      '.image-popup-content',
    ) as HTMLElement;
    expect(content.classList.contains('is-anchored')).toBe(true);
    expect(parseInt(content.style.left, 10)).toBeGreaterThanOrEqual(16);
    expect(parseInt(content.style.top, 10)).toBeGreaterThanOrEqual(76);
  });

  it('clamps anchored preview inside viewport bounds near right and bottom edges', async () => {
    setViewport(1280, 800);
    const anchor = document.createElement('article');
    anchor.getBoundingClientRect = () =>
      ({
        left: 1080,
        top: 620,
        width: 300,
        height: 360,
        right: 1380,
        bottom: 980,
        x: 1080,
        y: 620,
        toJSON: () => {},
      }) as DOMRect;

    const fixture = TestBed.createComponent(ImageLightbox);
    fixture.componentRef.setInput('project', MOCK_PROJECT);
    fixture.componentRef.setInput('anchorElement', anchor);
    await fixture.whenStable();

    const content = (fixture.nativeElement as HTMLElement).querySelector(
      '.image-popup-content',
    ) as HTMLElement;
    expect(content.classList.contains('is-anchored')).toBe(true);
    // Fallback estimated width (680) + 16px margin puts maxLeft at 584px on a 1280px viewport.
    expect(parseInt(content.style.left, 10)).toBeLessThanOrEqual(584);
    expect(parseInt(content.style.top, 10)).toBeLessThanOrEqual(324);
  });

  it('falls back to centered overlay without anchored coordinates on mobile viewports', async () => {
    setViewport(390, 844);
    const anchor = document.createElement('article');
    anchor.getBoundingClientRect = () =>
      ({
        left: 16,
        top: 180,
        width: 358,
        height: 400,
        right: 374,
        bottom: 580,
        x: 16,
        y: 180,
        toJSON: () => {},
      }) as DOMRect;

    const fixture = TestBed.createComponent(ImageLightbox);
    fixture.componentRef.setInput('project', MOCK_PROJECT);
    fixture.componentRef.setInput('anchorElement', anchor);
    await fixture.whenStable();

    const content = (fixture.nativeElement as HTMLElement).querySelector(
      '.image-popup-content',
    ) as HTMLElement;
    expect(content.classList.contains('is-anchored')).toBe(false);
    expect(content.style.left).toBe('');
    expect(content.style.top).toBe('');
  });
});
