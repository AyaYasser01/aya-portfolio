import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RevealDirective } from './reveal.directive';

/**
 * Consistent heading for every section.
 * <app-section-heading eyebrow="02 — Skills" title="Tools I work with" subtitle="..." />
 */
@Component({
  selector: 'app-section-heading',
  imports: [RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div appReveal class="mb-12 max-w-2xl sm:mb-16" [class.mx-auto]="center()" [class.text-center]="center()">
      <p class="mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.2em] text-accent uppercase">
        <span class="h-px w-6 bg-accent"></span>{{ eyebrow() }}
      </p>
      <h2 class="font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
        {{ title() }}
      </h2>
      @if (subtitle()) {
        <p class="mt-4 text-base leading-relaxed text-muted sm:text-lg">{{ subtitle() }}</p>
      }
    </div>
  `,
})
export class SectionHeading {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
  readonly center = input(false);
}
