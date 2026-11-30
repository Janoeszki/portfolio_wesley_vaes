import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterRenderEffect,
  computed,
  signal,
  viewChildren,
} from '@angular/core';
import { PROJECTS } from '../../data/portfolio.data';
import { Project } from '../../models/portfolio.models';
import { ImageLightbox } from '../image-lightbox/image-lightbox';

@Component({
  selector: 'app-projects-carousel',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ImageLightbox],
  templateUrl: './projects-carousel.html',
  styleUrl: './projects-carousel.css',
  host: {
    '(window:resize)': 'onResize()',
  },
})
export class ProjectsCarousel {
  protected readonly projects: Project[] = PROJECTS;

  protected readonly currentIndex = signal(0);
  protected readonly visibleCount = signal(this.computeVisibleCount());
  protected readonly maxIndex = computed(() =>
    Math.max(0, this.projects.length - this.visibleCount()),
  );
  protected readonly canGoPrev = computed(() => this.currentIndex() > 0);
  protected readonly canGoNext = computed(() => this.currentIndex() < this.maxIndex());
  protected readonly translateX = signal(0);
  protected readonly selectedProject = signal<Project | null>(null);

  private readonly carouselItems = viewChildren<ElementRef<HTMLElement>>('carouselItem');
  private lastTriggerCard: HTMLElement | null = null;

  constructor() {
    afterRenderEffect(() => {
      // Track active index, visible count, and rendered items to keep pixel offset aligned.
      this.currentIndex();
      this.visibleCount();
      this.carouselItems();
      this.updateTranslateX();
    });
  }

  protected prev(): void {
    this.currentIndex.update((idx) => Math.max(0, idx - 1));
  }

  protected next(): void {
    const max = this.maxIndex();
    this.currentIndex.update((idx) => Math.min(max, idx + 1));
  }

  protected onResize(): void {
    this.visibleCount.set(this.computeVisibleCount());
    const max = this.maxIndex();
    if (this.currentIndex() > max) {
      this.currentIndex.set(max);
    }
    this.updateTranslateX();
  }

  protected onCardClick(event: MouseEvent, project: Project): void {
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest('a, button')) {
      return;
    }
    this.lastTriggerCard = event.currentTarget as HTMLElement | null;
    this.selectedProject.set(project);
  }

  protected onCardKeydown(event: KeyboardEvent, project: Project): void {
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest('a, button')) {
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.lastTriggerCard = event.currentTarget as HTMLElement | null;
      this.selectedProject.set(project);
    }
  }

  protected onLightboxClosed(): void {
    this.selectedProject.set(null);
    this.lastTriggerCard?.focus();
    this.lastTriggerCard = null;
  }

  private computeVisibleCount(): number {
    const width = typeof window !== 'undefined' ? window.innerWidth : 1024;
    if (width <= 600) {
      return 1;
    }
    if (width <= 900) {
      return 2;
    }
    return 3;
  }

  private updateTranslateX(): void {
    const items = this.carouselItems();
    const idx = this.currentIndex();
    if (items.length === 0 || idx < 0 || idx >= items.length) {
      this.translateX.set(0);
      return;
    }
    const offset = items[idx].nativeElement.offsetLeft - items[0].nativeElement.offsetLeft;
    this.translateX.set(Number.isFinite(offset) && offset > 0 ? offset : 0);
  }
}
