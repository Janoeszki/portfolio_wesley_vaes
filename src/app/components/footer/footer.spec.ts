import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FOOTER_BADGE, FOOTER_LINKS } from '../../data/portfolio.data';
import { Footer } from './footer';

describe('Footer', () => {
  let fixture: ComponentFixture<Footer>;
  let host: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Footer],
    }).compileComponents();

    fixture = TestBed.createComponent(Footer);
    fixture.detectChanges();
    host = fixture.nativeElement as HTMLElement;
  });

  it('renders all 5 contact links with rel="noopener noreferrer" on external links', () => {
    const anchors = Array.from(host.querySelectorAll<HTMLAnchorElement>('li.footer-item a'));
    expect(anchors.length).toBe(FOOTER_LINKS.length);
    expect(anchors.length).toBe(5);

    FOOTER_LINKS.forEach((link, index) => {
      const anchor = anchors[index];
      expect(anchor.getAttribute('href')).toBe(link.href);
      expect(anchor.textContent?.trim()).toBe(link.label.trim());

      const icon = anchor.querySelector('i');
      expect(Array.from(icon?.classList ?? []).sort()).toEqual(link.icon.split(' ').sort());
      expect(icon?.getAttribute('aria-hidden')).toBe('true');

      if (link.external) {
        expect(anchor.getAttribute('target')).toBe('_blank');
        expect(anchor.getAttribute('rel')).toBe('noopener noreferrer');
      } else {
        expect(anchor.getAttribute('target')).toBeNull();
        expect(anchor.getAttribute('rel')).toBeNull();
      }
    });
  });

  it('renders the Jev AI slop detector badge link and image', () => {
    const trailingItem = host.querySelector('ul.nav > li:last-child');
    const badgeLink = trailingItem?.querySelector<HTMLAnchorElement>('a');
    const badgeImg = badgeLink?.querySelector<HTMLImageElement>('img');

    expect(badgeLink?.getAttribute('href')).toBe(FOOTER_BADGE.href);
    expect(badgeLink?.getAttribute('target')).toBe('_blank');
    expect(badgeLink?.getAttribute('rel')).toBe('noopener noreferrer');

    expect(badgeImg?.getAttribute('src')).toBe(FOOTER_BADGE.imageSrc);
    expect(badgeImg?.getAttribute('alt')).toBe(FOOTER_BADGE.alt);
    expect(badgeImg?.getAttribute('height')).toBe(String(FOOTER_BADGE.height));
  });
});
