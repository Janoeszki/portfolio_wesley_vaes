import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterRenderEffect,
  input,
  output,
  viewChild,
} from '@angular/core';
import { Project } from '../../models/portfolio.models';

@Component({
  selector: 'app-image-lightbox',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image-lightbox.html',
  styleUrl: './image-lightbox.css',
  host: {
    '(document:keydown.escape)': 'onEscapeKey()',
  },
})
export class ImageLightbox {
  readonly project = input<Project | null>(null);
  readonly closed = output<void>();

  private readonly closeBtn = viewChild<ElementRef<HTMLButtonElement>>('closeBtn');
  private wasOpen = false;

  constructor() {
    afterRenderEffect(() => {
      const isOpen = this.project() !== null;
      // Move focus to the close button only when transitioning from closed to open.
      if (isOpen && !this.wasOpen) {
        this.closeBtn()?.nativeElement.focus();
      }
      this.wasOpen = isOpen;
    });
  }

  protected onEscapeKey(): void {
    if (this.project() !== null) {
      this.close();
    }
  }

  protected onOverlayClick(event: MouseEvent): void {
    if (this.project() !== null && event.target === event.currentTarget) {
      this.close();
    }
  }

  protected close(): void {
    this.closed.emit();
  }
}
