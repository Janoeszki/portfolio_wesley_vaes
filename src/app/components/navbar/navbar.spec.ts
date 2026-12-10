import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CONTACT_LINKS, NAV_LINKS, PORTFOLIO_PROFILE } from '../../data/portfolio.data';
import { Navbar } from './navbar';

describe('Navbar', () => {
  let fixture: ComponentFixture<Navbar>;
  let host: HTMLElement;

  beforeEach(async () => {
    localStorage.removeItem('portfolio-theme');
    document.documentElement.removeAttribute('data-theme');

    await TestBed.configureTestingModule({
      imports: [Navbar],
    }).compileComponents();

    fixture = TestBed.createComponent(Navbar);
    fixture.detectChanges();
    host = fixture.nativeElement as HTMLElement;
  });

  afterEach(() => {
    localStorage.removeItem('portfolio-theme');
    document.documentElement.removeAttribute('data-theme');
  });

  it('renders brand as span (not h1), avatar, nav links, and omits monogram and availability badge', () => {
    const brand = host.querySelector('.navbar-brand');
    expect(brand?.tagName).toBe('SPAN');
    expect(brand?.textContent?.trim()).toBe(PORTFOLIO_PROFILE.name);
    expect(host.querySelector('h1')).toBeNull();
    expect(host.querySelector('.brand-monogram')).toBeNull();
    expect(host.querySelector('.badge')).toBeNull();

    const avatar = host.querySelector<HTMLImageElement>('img.avatar-img');
    expect(avatar?.getAttribute('src')).toBe(PORTFOLIO_PROFILE.avatarSrc);
    expect(avatar?.getAttribute('alt')).toBe(PORTFOLIO_PROFILE.avatarAlt);

    const navLinks = Array.from(host.querySelectorAll<HTMLAnchorElement>('.navbar-nav .nav-link:not(.dropdown-toggle)'));
    expect(navLinks.map((el) => el.textContent?.trim())).toEqual(NAV_LINKS.map((l) => l.label));
    expect(navLinks[0].classList.contains('active')).toBe(true);
    expect(navLinks[0].getAttribute('aria-current')).toBe('page');
  });

  it('toggles mobile collapse menu and updates aria-expanded', () => {
    const toggler = host.querySelector<HTMLButtonElement>('button.navbar-toggler')!;
    const collapse = host.querySelector('#navbarNavDropdown')!;

    expect(collapse.classList.contains('show')).toBe(false);
    expect(toggler.getAttribute('aria-expanded')).toBe('false');

    toggler.click();
    fixture.detectChanges();

    expect(collapse.classList.contains('show')).toBe(true);
    expect(toggler.getAttribute('aria-expanded')).toBe('true');

    toggler.click();
    fixture.detectChanges();

    expect(collapse.classList.contains('show')).toBe(false);
    expect(toggler.getAttribute('aria-expanded')).toBe('false');
  });

  it('updates active section and closes mobile menu when a nav link is clicked', () => {
    const toggler = host.querySelector<HTMLButtonElement>('button.navbar-toggler')!;
    toggler.click();
    fixture.detectChanges();

    const navLinks = Array.from(host.querySelectorAll<HTMLAnchorElement>('.navbar-nav .nav-link:not(.dropdown-toggle)'));
    navLinks[2].click();
    fixture.detectChanges();

    expect(navLinks[0].classList.contains('active')).toBe(false);
    expect(navLinks[0].getAttribute('aria-current')).toBeNull();
    expect(navLinks[2].classList.contains('active')).toBe(true);
    expect(navLinks[2].getAttribute('aria-current')).toBe('page');
    expect(host.querySelector('#navbarNavDropdown')?.classList.contains('show')).toBe(false);
  });

  it('opens Contact dropdown on toggle click and closes on outside click', () => {
    const contactToggle = host.querySelector<HTMLAnchorElement>('.dropdown-toggle')!;
    const dropdownItem = host.querySelector('.nav-item.dropdown')!;
    const dropdownMenu = host.querySelector('.dropdown-menu')!;

    expect(dropdownMenu.classList.contains('show')).toBe(false);
    expect(contactToggle.getAttribute('aria-expanded')).toBe('false');

    contactToggle.click();
    fixture.detectChanges();

    expect(dropdownItem.classList.contains('show')).toBe(true);
    expect(dropdownMenu.classList.contains('show')).toBe(true);
    expect(contactToggle.getAttribute('aria-expanded')).toBe('true');

    document.body.click();
    fixture.detectChanges();

    expect(dropdownItem.classList.contains('show')).toBe(false);
    expect(dropdownMenu.classList.contains('show')).toBe(false);
    expect(contactToggle.getAttribute('aria-expanded')).toBe('false');
  });

  it('closes both mobile menu and Contact dropdown on Escape key', () => {
    const toggler = host.querySelector<HTMLButtonElement>('button.navbar-toggler')!;
    const contactToggle = host.querySelector<HTMLAnchorElement>('.dropdown-toggle')!;

    toggler.click();
    contactToggle.click();
    fixture.detectChanges();

    expect(host.querySelector('#navbarNavDropdown')?.classList.contains('show')).toBe(true);
    expect(host.querySelector('.dropdown-menu')?.classList.contains('show')).toBe(true);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();

    expect(host.querySelector('#navbarNavDropdown')?.classList.contains('show')).toBe(false);
    expect(host.querySelector('.dropdown-menu')?.classList.contains('show')).toBe(false);
  });

  it('renders Contact links with rel="noopener noreferrer" on external items only', () => {
    const items = Array.from(host.querySelectorAll<HTMLAnchorElement>('.dropdown-menu .dropdown-item'));
    expect(items.length).toBe(CONTACT_LINKS.length);

    CONTACT_LINKS.forEach((link, index) => {
      const anchor = items[index];
      expect(anchor.getAttribute('href')).toBe(link.href);
      if (link.external) {
        expect(anchor.getAttribute('target')).toBe('_blank');
        expect(anchor.getAttribute('rel')).toBe('noopener noreferrer');
      } else {
        expect(anchor.getAttribute('target')).toBeNull();
        expect(anchor.getAttribute('rel')).toBeNull();
      }
    });
  });

  it('toggles between dark and light theme and persists selection in localStorage', () => {
    const themeBtn = host.querySelector<HTMLButtonElement>('button.theme-toggle')!;
    expect(themeBtn).toBeTruthy();
    expect(themeBtn.getAttribute('aria-pressed')).toBe('false');
    expect(themeBtn.textContent?.trim()).toBe('Licht');
    expect(document.documentElement.getAttribute('data-theme')).toBeNull();

    themeBtn.click();
    fixture.detectChanges();

    expect(themeBtn.getAttribute('aria-pressed')).toBe('true');
    expect(themeBtn.textContent?.trim()).toBe('Donker');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(localStorage.getItem('portfolio-theme')).toBe('light');

    themeBtn.click();
    fixture.detectChanges();

    expect(themeBtn.getAttribute('aria-pressed')).toBe('false');
    expect(themeBtn.textContent?.trim()).toBe('Licht');
    expect(document.documentElement.getAttribute('data-theme')).toBeNull();
    expect(localStorage.getItem('portfolio-theme')).toBe('dark');
  });
});
