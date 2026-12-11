import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterRenderEffect,
  input,
  output,
  signal,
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
    '(window:resize)': 'updatePosition()',
    '(window:scroll)': 'updatePosition()',
  },
})
export class ImageLightbox {
  readonly project = input<Project | null>(null);
  readonly anchorElement = input<HTMLElement | null>(null);
  readonly closed = output<void>();

  private readonly closeBtn = viewChild<ElementRef<HTMLButtonElement>>('closeBtn');
  private readonly popupContent = viewChild<ElementRef<HTMLElement>>('popupContent');
  protected readonly popupPos = signal<{ left: string; top: string } | null>(null);
  private wasOpen = false;

  constructor() {
    afterRenderEffect(() => {
      const isOpen = this.project() !== null;
      this.anchorElement();

      if (isOpen) {
        this.updatePosition();
        // Move focus to the close button only when transitioning from closed to open.
        if (!this.wasOpen) {
          this.closeBtn()?.nativeElement.focus();
        }
      } else {
        this.popupPos.set(null);
      }
      this.wasOpen = isOpen;
    });
  }

  protected onImageLoad(): void {
    this.updatePosition();
  }

  // Center the preview over the clicked card while keeping it clear of the navbar and viewport edges.
  protected updatePosition(): void {
    if (this.project() === null || typeof window === 'undefined') {
      this.popupPos.set(null);
      return;
    }

    const anchor = this.anchorElement();
    if (!anchor || window.innerWidth <= 600) {
      this.popupPos.set(null);
      return;
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const margin = 16;
    const topMargin = 76;   // clear of sticky navbar
    const content = this.popupContent()?.nativeElement;
    const estW = content?.offsetWidth || Math.min(680, vw - margin * 2);
    const estH = content?.offsetHeight || Math.min(460, vh - topMargin - margin);
    const rect = anchor.getBoundingClientRect();

    const rawLeft = rect.left + rect.width / 2 - estW / 2;
    const maxLeft = Math.max(margin, vw - estW - margin);
    const left = Math.max(margin, Math.min(rawLeft, maxLeft));

    const rawTop = rect.top + rect.height / 2 - estH / 2;
    const maxTop = Math.max(topMargin, vh - estH - margin);
    const top = Math.max(topMargin, Math.min(rawTop, maxTop));

    this.popupPos.set({
      left: `${Math.round(left)}px`,
      top: `${Math.round(top)}px`,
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
