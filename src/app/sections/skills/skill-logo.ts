import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { skillIcon, skillInitials } from './skill-icons';

/** Small brand mark for a skill, or a letter badge when no icon exists. */
@Component({
  selector: 'app-skill-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-flex shrink-0 items-center justify-center', 'aria-hidden': 'true' },
  template: `
    @if (icon(); as i) {
      <svg
        viewBox="0 0 24 24"
        class="h-full w-full"
        [style.color]="i.color ?? null"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        @for (s of i.shapes; track $index) {
          <path
            [attr.d]="s.d"
            [attr.fill]="s.fill ?? 'currentColor'"
            [attr.stroke]="s.stroke ?? null"
            [attr.fill-rule]="s.evenodd ? 'evenodd' : null"
            [attr.transform]="s.t ?? null"
          />
        }
      </svg>
    } @else {
      <span
        class="flex h-full w-full items-center justify-center rounded-[30%] bg-accent-soft font-mono text-[0.55em] leading-none font-bold text-accent"
        >{{ initials() }}</span
      >
    }
  `,
})
export class SkillLogo {
  readonly name = input.required<string>();
  protected readonly icon = computed(() => skillIcon(this.name()));
  protected readonly initials = computed(() => skillInitials(this.name()));
}
