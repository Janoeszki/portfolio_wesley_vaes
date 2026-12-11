import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { PROJECTS } from '../../data/portfolio.data';
import { Project, ProjectCategory } from '../../models/portfolio.models';
import { ImageLightbox } from '../image-lightbox/image-lightbox';

@Component({
  selector: 'app-projects-carousel',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ImageLightbox],
  templateUrl: './projects-carousel.html',
  styleUrl: './projects-carousel.css',
})
export class ProjectsCarousel {
  private readonly destroyRef = inject(DestroyRef);

  protected readonly projects: Project[] = PROJECTS;
  protected readonly categories: readonly ProjectCategory[] = [
    'Alle',
    'AI & 3D',
    'Web & Angular',
    'Basis',
  ];
  protected readonly pageSize = signal(this.readPageSize());

  protected readonly activeCategory = signal<ProjectCategory>('Alle');
  protected readonly currentPage = signal(1);
  protected readonly slideDirection = signal<'next' | 'prev'>('next');
  protected readonly slideTick = signal(0);
  protected readonly selectedProject = signal<Project | null>(null);
  protected readonly selectedAnchor = signal<HTMLElement | null>(null);

  // Alternate between two identical keyframes per direction so CSS slides re-trigger on every page change.
  protected readonly gridSlideClass = computed(() =>
    this.slideTick() === 0
      ? ''
      : `slide-${this.slideDirection()}-${this.slideTick() % 2}`,
  );

  protected readonly filteredProjects = computed(() => {
    const active = this.activeCategory();
    if (active === 'Alle') {
      return this.projects;
    }
    return this.projects.filter((project) => project.category === active);
  });

  protected readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.filteredProjects().length / this.pageSize())),
  );

  protected readonly pageNumbers = computed(() =>
    Array.from({ length: this.totalPages() }, (_, idx) => idx + 1),
  );

  protected readonly paginatedProjects = computed(() => {
    const size = this.pageSize();
    const start = (this.currentPage() - 1) * size;
    return this.filteredProjects().slice(start, start + size);
  });

  protected readonly canGoPrev = computed(() => this.currentPage() > 1);
  protected readonly canGoNext = computed(() => this.currentPage() < this.totalPages());

  protected readonly categoryCounts = computed<Record<ProjectCategory, number>>(() => ({
    Alle: this.projects.length,
    'AI & 3D': this.projects.filter((p) => p.category === 'AI & 3D').length,
    'Web & Angular': this.projects.filter((p) => p.category === 'Web & Angular').length,
    Basis: this.projects.filter((p) => p.category === 'Basis').length,
  }));

  private lastTriggerCard: HTMLElement | null = null;

  constructor() {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      const smallQuery = window.matchMedia('(max-width: 600px)');
      const mediumQuery = window.matchMedia('(max-width: 900px)');
      const syncPageSize = () => {
        const nextSize = smallQuery.matches ? 1 : mediumQuery.matches ? 2 : 3;
        if (nextSize === this.pageSize()) {
          return;
        }
        // Keep the first currently visible project in view when the grid column count changes.
        const firstVisibleIndex = (this.currentPage() - 1) * this.pageSize();
        this.pageSize.set(nextSize);
        const nextTotal = Math.max(1, Math.ceil(this.filteredProjects().length / nextSize));
        const nextPage = Math.min(nextTotal, Math.floor(firstVisibleIndex / nextSize) + 1);
        this.currentPage.set(nextPage);
      };

      smallQuery.addEventListener('change', syncPageSize);
      mediumQuery.addEventListener('change', syncPageSize);
      this.destroyRef.onDestroy(() => {
        smallQuery.removeEventListener('change', syncPageSize);
        mediumQuery.removeEventListener('change', syncPageSize);
      });
    }
  }

  private readPageSize(): number {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      if (window.matchMedia('(max-width: 600px)').matches) {
        return 1;
      }
      if (window.matchMedia('(max-width: 900px)').matches) {
        return 2;
      }
    }
    return 3;
  }

  protected selectCategory(category: ProjectCategory): void {
    this.activeCategory.set(category);
    this.slideDirection.set('next');
    this.currentPage.set(1);
    this.slideTick.update((n) => n + 1);
  }

  protected prevPage(): void {
    if (!this.canGoPrev()) {
      return;
    }
    this.slideDirection.set('prev');
    this.currentPage.update((page) => Math.max(1, page - 1));
    this.slideTick.update((n) => n + 1);
  }

  protected nextPage(): void {
    if (!this.canGoNext()) {
      return;
    }
    this.slideDirection.set('next');
    const total = this.totalPages();
    this.currentPage.update((page) => Math.min(total, page + 1));
    this.slideTick.update((n) => n + 1);
  }

  protected goToPage(page: number): void {
    const clamped = Math.min(this.totalPages(), Math.max(1, page));
    if (clamped === this.currentPage()) {
      return;
    }
    this.slideDirection.set(clamped > this.currentPage() ? 'next' : 'prev');
    this.currentPage.set(clamped);
    this.slideTick.update((n) => n + 1);
  }

  protected onCardClick(event: MouseEvent, project: Project): void {
    if (!project.imageSrc) {
      return;
    }
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest('a, button')) {
      return;
    }
    this.lastTriggerCard = event.currentTarget as HTMLElement | null;
    this.selectedAnchor.set(this.lastTriggerCard);
    this.selectedProject.set(project);
  }

  protected onCardKeydown(event: KeyboardEvent, project: Project): void {
    if (!project.imageSrc) {
      return;
    }
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest('a, button')) {
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.lastTriggerCard = event.currentTarget as HTMLElement | null;
      this.selectedAnchor.set(this.lastTriggerCard);
      this.selectedProject.set(project);
    }
  }

  protected onLightboxClosed(): void {
    this.selectedProject.set(null);
    this.selectedAnchor.set(null);
    this.lastTriggerCard?.focus();
    this.lastTriggerCard = null;
  }
}
