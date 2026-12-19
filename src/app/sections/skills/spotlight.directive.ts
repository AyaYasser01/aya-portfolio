import { Directive, ElementRef, OnDestroy, afterNextRender, inject } from '@angular/core';

/**
 * Sets --mx / --my on the host from pointer position (fine pointers only).
 * Uses a native listener so it never triggers change detection.
 */
@Directive({ selector: '[appSpotlight]' })
export class SpotlightDirective implements OnDestroy {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private cleanup?: () => void;

  constructor() {
    afterNextRender(() => {
      if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
      const node = this.el.nativeElement;
      let frame = 0;
      const onMove = (e: PointerEvent) => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          const r = node.getBoundingClientRect();
          node.style.setProperty('--mx', `${e.clientX - r.left}px`);
          node.style.setProperty('--my', `${e.clientY - r.top}px`);
        });
      };
      node.addEventListener('pointermove', onMove, { passive: true });
      this.cleanup = () => {
        cancelAnimationFrame(frame);
        node.removeEventListener('pointermove', onMove);
      };
    });
  }

  ngOnDestroy(): void {
    this.cleanup?.();
  }
}
