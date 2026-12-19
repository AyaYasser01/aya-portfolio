import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { PROFILE, PROJECTS } from '../../data/portfolio.data';
import { RevealDirective } from '../../shared/reveal.directive';
import { SectionHeading } from '../../shared/section-heading';

const DRAG_THRESHOLD = 6;

@Component({
  selector: 'app-projects',
  imports: [SectionHeading, RevealDirective, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  protected readonly projects = PROJECTS;
  protected readonly github = PROFILE.links.github;

  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');

  protected readonly active = signal(0);
  protected readonly progress = signal(0);
  protected readonly canPrev = signal(false);
  protected readonly canNext = signal(true);
  protected readonly dragging = signal(false);

  protected readonly counter = computed(() => this.pad(this.active() + 1));
  protected readonly total = this.pad(PROJECTS.length);

  // Drag state (mouse only)
  private pointerId: number | null = null;
  private startX = 0;
  private startScroll = 0;
  private moved = false;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const el = this.track().nativeElement;
      const onScroll = () => this.update();
      el.addEventListener('scroll', onScroll, { passive: true });
      const ro = new ResizeObserver(() => this.update());
      ro.observe(el);
      this.update();
      destroyRef.onDestroy(() => {
        el.removeEventListener('scroll', onScroll);
        ro.disconnect();
      });
    });
  }

  protected pad(n: number): string {
    return n.toString().padStart(2, '0');
  }

  private slides(): HTMLElement[] {
    return Array.from(this.track().nativeElement.querySelectorAll<HTMLElement>('[data-slide]'));
  }

  private update(): void {
    const el = this.track().nativeElement;
    const max = el.scrollWidth - el.clientWidth;
    const left = el.scrollLeft;
    this.canPrev.set(left > 4);
    this.canNext.set(left < max - 4);
    this.progress.set(max > 0 ? Math.min(1, Math.max(0, left / max)) : 1);

    const slides = this.slides();
    if (!slides.length) return;
    if (max > 0 && left >= max - 4) {
      this.active.set(slides.length - 1);
      return;
    }
    const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    let best = 0;
    let bestDist = Infinity;
    slides.forEach((s, i) => {
      const d = Math.abs(s.offsetLeft - pad - left);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    this.active.set(best);
  }

  protected goTo(index: number): void {
    const el = this.track().nativeElement;
    const slides = this.slides();
    const i = Math.max(0, Math.min(slides.length - 1, index));
    const target = slides[i];
    if (!target) return;
    const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: target.offsetLeft - pad, behavior: reduce ? 'auto' : 'smooth' });
  }

  protected prev(): void {
    this.goTo(this.active() - 1);
  }

  protected next(): void {
    this.goTo(this.active() + 1);
  }

  protected onKeydown(e: KeyboardEvent): void {
    if (e.target !== e.currentTarget) return;
    const map: Record<string, () => void> = {
      ArrowLeft: () => this.prev(),
      ArrowRight: () => this.next(),
      Home: () => this.goTo(0),
      End: () => this.goTo(this.projects.length - 1),
    };
    const fn = map[e.key];
    if (fn) {
      e.preventDefault();
      fn();
    }
  }

  // ---- Mouse drag-to-scroll (touch/pen keep native scrolling) ----
  protected onPointerDown(e: PointerEvent): void {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    this.pointerId = e.pointerId;
    this.startX = e.clientX;
    this.startScroll = this.track().nativeElement.scrollLeft;
    this.moved = false;
  }

  protected onPointerMove(e: PointerEvent): void {
    if (this.pointerId !== e.pointerId) return;
    const el = this.track().nativeElement;
    const dx = e.clientX - this.startX;
    if (!this.moved && Math.abs(dx) > DRAG_THRESHOLD) {
      this.moved = true;
      this.dragging.set(true);
      el.setPointerCapture(e.pointerId);
    }
    if (this.moved) {
      el.scrollLeft = this.startScroll - dx;
    }
  }

  protected onPointerUp(e: PointerEvent): void {
    if (this.pointerId !== e.pointerId) return;
    const el = this.track().nativeElement;
    if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    this.pointerId = null;
    if (this.moved) {
      this.dragging.set(false);
      // Re-snap to the nearest card after the drag
      requestAnimationFrame(() => this.goTo(this.active()));
    }
  }

  /** Swallow the click that follows a drag so links are not opened by accident. */
  protected onClickCapture(e: MouseEvent): void {
    if (this.moved) {
      e.preventDefault();
      e.stopPropagation();
      this.moved = false;
    }
  }
}
