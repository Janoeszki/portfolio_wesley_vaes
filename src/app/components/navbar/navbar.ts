import { ChangeDetectionStrategy, Component, ElementRef, inject, signal } from '@angular/core';
import { CONTACT_LINKS, NAV_LINKS, PORTFOLIO_PROFILE } from '../../data/portfolio.data';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'onEscapeKey()',
  },
})
export class Navbar {
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly themeService = inject(ThemeService);

  readonly profile = PORTFOLIO_PROFILE;
  readonly navLinks = NAV_LINKS;
  readonly contactLinks = CONTACT_LINKS;

  readonly isMenuOpen = signal(false);
  readonly isContactOpen = signal(false);
  readonly activeSection = signal('#aboutme');
  readonly isLightTheme = this.themeService.isLight;

  toggleTheme(): void {
    this.themeService.toggle();
  }

  toggleMenu(): void {
    this.isMenuOpen.update((open) => !open);
  }

  toggleContact(event: Event): void {
    event.preventDefault();
    this.isContactOpen.update((open) => !open);
  }

  selectSection(href: string): void {
    this.activeSection.set(href);
    this.isMenuOpen.set(false);
    this.isContactOpen.set(false);
  }

  closeMenus(): void {
    this.isContactOpen.set(false);
    this.isMenuOpen.set(false);
  }

  onDocumentClick(event: MouseEvent): void {
    if (!this.isContactOpen()) {
      return;
    }

    const target = event.target as Node | null;
    const dropdown = this.elementRef.nativeElement.querySelector('.dropdown');
    // Close dropdown when clicking outside the host or outside the dropdown trigger/menu.
    if (!target || !this.elementRef.nativeElement.contains(target) || !dropdown?.contains(target)) {
      this.isContactOpen.set(false);
    }
  }

  onEscapeKey(): void {
    this.isContactOpen.set(false);
    this.isMenuOpen.set(false);
  }
}
