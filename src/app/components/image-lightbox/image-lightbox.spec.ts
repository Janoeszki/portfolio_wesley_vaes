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
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImageLightbox],
    }).compileComponents();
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
});
