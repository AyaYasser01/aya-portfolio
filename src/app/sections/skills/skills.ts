import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SKILL_GROUPS, SkillGroup } from '../../data/portfolio.data';
import { RevealDirective } from '../../shared/reveal.directive';
import { SectionHeading } from '../../shared/section-heading';
import { skillIcon } from './skill-icons';
import { SkillLogo } from './skill-logo';
import { SpotlightDirective } from './spotlight.directive';

/** Concepts that have glyphs but don't belong in the brand marquee. */
const NOT_IN_MARQUEE = new Set(['rest apis', 'oop', 'responsive design']);

const MARQUEE = [...new Set(SKILL_GROUPS.flatMap((g) => g.skills))].filter(
  (s) => skillIcon(s) && !NOT_IN_MARQUEE.has(s.toLowerCase()),
);
const HALF = Math.ceil(MARQUEE.length / 2);

const GROUP_META: Record<SkillGroup['icon'], { tile: string; path: string; blurb: string }> = {
  frontend: {
    tile: 'from-violet-500 to-teal-400',
    path: 'M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 9h18M9 21V9',
    blurb: 'Interfaces, components & styling',
  },
  backend: {
    tile: 'from-teal-400 to-emerald-500',
    path: 'M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01',
    blurb: 'APIs, data & servers',
  },
  languages: {
    tile: 'from-amber-400 to-rose-500',
    path: 'm8 8-4 4 4 4m8-8 4 4-4 4m-2.5-10-3 12',
    blurb: 'What I write it all in',
  },
  tools: {
    tile: 'from-sky-400 to-violet-500',
    path: 'M14.7 6.3a4 4 0 0 0 5.2 5.2L21 13l-8 8-3-3 1.5-1.1a4 4 0 0 0-5.2-5.2L3 11l8-8z',
    blurb: 'Workflow & fundamentals',
  },
};

@Component({
  selector: 'app-skills',
  imports: [SectionHeading, RevealDirective, SkillLogo, SpotlightDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './skills.css',
  template: `
    <section id="skills" class="section-y relative overflow-hidden">
      <div class="container-x">
        <app-section-heading
          eyebrow="02 — Skills"
          title="Tools I build with"
          subtitle="A modern frontend toolkit, backed by solid full-stack fundamentals from the MEAN stack."
        />
      </div>

      <!-- Marquee: kept inside the page container so it stays centered on wide screens -->
      <div class="container-x">
        <div
          appReveal
          class="marquee mb-16 flex flex-col gap-3 sm:mb-20"
          role="region"
          aria-label="Main technologies"
        >
          <ul class="sr-only">
            @for (s of all; track s) {
              <li>{{ s }}</li>
            }
          </ul>
          @for (row of rows; track $index; let odd = $odd) {
            <div class="marquee-row" aria-hidden="true">
              <div class="marquee-track" [class.reverse]="odd">
                @for (copy of [0, 1]; track copy) {
                  @for (s of row; track s) {
                    <span class="pr-3">
                      <span
                        class="flex items-center gap-2.5 rounded-xl border border-line bg-surface/80 px-4 py-2.5 text-sm font-medium whitespace-nowrap text-fg shadow-sm shadow-black/5 transition-colors duration-300 hover:border-accent/40"
                      >
                        <app-skill-logo [name]="s" class="h-5 w-5" />
                        {{ s }}
                      </span>
                    </span>
                  }
                }
              </div>
            </div>
          }
        </div>
      </div>

      <!-- Groups (bento: Frontend & Tools wide) -->
      <div class="container-x">
        <div class="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          @for (g of groups; track g.title; let i = $index) {
            <div
              appReveal
              [revealDelay]="i * 90"
              [class.sm:col-span-2]="i === 0 || i === 3"
              [class.lg:col-span-2]="i === 0 || i === 3"
            >
              <article
                appSpotlight
                class="spot card group relative flex h-full flex-col overflow-hidden p-6 transition-[border-color,translate] duration-500 hover:-translate-y-1 hover:border-accent/35 sm:p-7"
              >
                <div class="relative flex items-start gap-4">
                  <span
                    class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg shadow-black/10"
                    [class]="meta[g.icon].tile"
                    aria-hidden="true"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      class="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path [attr.d]="meta[g.icon].path" />
                    </svg>
                  </span>
                  <div class="min-w-0 flex-1">
                    <h3
                      class="font-display text-lg font-semibold tracking-tight text-fg sm:text-xl"
                    >
                      {{ g.title }}
                    </h3>
                    <p class="mt-0.5 text-sm text-muted">{{ meta[g.icon].blurb }}</p>
                  </div>
                  <span
                    class="rounded-full border border-line bg-surface-2 px-2.5 py-1 font-mono text-xs text-muted tabular-nums"
                  >
                    {{ g.skills.length }}<span class="sr-only"> skills</span>
                  </span>
                </div>

                <ul
                  class="relative mt-6 flex flex-wrap gap-2"
                  [attr.aria-label]="g.title + ' skills'"
                >
                  @for (s of g.skills; track s) {
                    <li
                      class="chip py-1.5 text-[0.8rem] transition-colors duration-300 hover:border-accent/40 hover:text-fg"
                    >
                      <app-skill-logo [name]="s" class="h-4 w-4" />
                      {{ s }}
                    </li>
                  }
                </ul>
              </article>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class Skills {
  protected readonly groups = SKILL_GROUPS;
  protected readonly all = MARQUEE;
  protected readonly rows = [MARQUEE.slice(0, HALF), MARQUEE.slice(HALF)];
  protected readonly meta = GROUP_META;
}
