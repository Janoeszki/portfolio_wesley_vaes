import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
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
  protected readonly projects: Project[] = PROJECTS;
  protected readonly categories: readonly ProjectCategory[] = [
    'Alle',
    'AI & 3D',
    'Web & Angular',
    'Basis',
  ];

  protected readonly activeCategory = signal<ProjectCategory>('Alle');
  protected readonly selectedProject = signal<Project | null>(null);

  protected readonly filteredProjects = computed(() => {
    const active = this.activeCategory();
    if (active === 'Alle') {
      return this.projects;
    }
    return this.projects.filter((project) => project.category === active);
  });

  protected readonly categoryCounts = computed<Record<ProjectCategory, number>>(() => ({
    Alle: this.projects.length,
    'AI & 3D': this.projects.filter((p) => p.category === 'AI & 3D').length,
    'Web & Angular': this.projects.filter((p) => p.category === 'Web & Angular').length,
    Basis: this.projects.filter((p) => p.category === 'Basis').length,
  }));

  private lastTriggerCard: HTMLElement | null = null;

  protected selectCategory(category: ProjectCategory): void {
    this.activeCategory.set(category);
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
      this.selectedProject.set(project);
    }
  }

  protected onLightboxClosed(): void {
    this.selectedProject.set(null);
    this.lastTriggerCard?.focus();
    this.lastTriggerCard = null;
  }
}
