import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EXPERIENCE, Experience as ExperienceItem } from '../../data/portfolio.data';
import { RevealDirective } from '../../shared/reveal.directive';
import { SectionHeading } from '../../shared/section-heading';

interface TimelineEntry extends ExperienceItem {
  monogram: string;
}

/** "AfaaqWare" -> "AW", "NTI" -> "NTI", "acme" -> "AC" */
function monogramOf(name: string): string {
  const caps = name.replace(/[^A-Z]/g, '');
  return (caps.length >= 2 ? caps : name.replace(/[^A-Za-z0-9]/g, '')).slice(0, 3).toUpperCase();
}

@Component({
  selector: 'app-experience',
  imports: [RevealDirective, SectionHeading],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './experience.css',
  template: `
    <section id="experience" class="section-y relative" aria-label="Experience">
      <div class="container-x">
        <app-section-heading
          eyebrow="03 — Experience"
          title="Where I've been building"
          subtitle="Hands-on training in real team environments — shipping features, reviewing code and learning how production apps come together."
        />

        <ol class="relative ms-1 sm:ms-2">
          <!-- Timeline rail -->
          <span
            aria-hidden="true"
            class="absolute top-2 bottom-0 left-[7px] w-px bg-line sm:left-[9px]"
          ></span>
          <span aria-hidden="true" class="xp-rail absolute top-2 bottom-0 left-[7px] w-px sm:left-[9px]"></span>

          @for (item of entries; track item.company; let i = $index) {
            <li class="relative pb-10 ps-9 last:pb-0 sm:ps-14" appReveal [revealDelay]="i * 120">
              <!-- Node dot -->
              <span
                aria-hidden="true"
                class="absolute top-7 left-0 grid size-[15px] place-items-center sm:size-[19px]"
              >
                @if (item.current) {
                  <span class="absolute inset-0 animate-ping rounded-full bg-accent/40"></span>
                }
                <span
                  class="relative size-full rounded-full border-2 border-bg bg-gradient-to-br from-accent to-accent-2 shadow-[0_0_0_4px_var(--c-accent-soft)]"
                  [class.opacity-70]="!item.current"
                ></span>
              </span>

              <article
                class="card group relative overflow-hidden p-5 transition duration-500 ease-out-expo hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_18px_50px_-20px_var(--c-glow)] sm:p-7"
              >
                <!-- subtle corner glow -->
                <span
                  aria-hidden="true"
                  class="pointer-events-none absolute -top-24 -right-24 size-56 rounded-full bg-accent-soft opacity-0 blur-3xl transition duration-500 group-hover:opacity-100"
                ></span>

                <header class="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div class="flex items-start gap-4">
                    <div
                      aria-hidden="true"
                      class="grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-accent to-accent-2 font-display text-sm font-bold tracking-wide text-white shadow-[0_8px_24px_-10px_var(--c-glow)]"
                    >
                      {{ item.monogram }}
                    </div>
                    <div class="min-w-0">
                      <h3 class="font-display text-lg font-semibold tracking-tight text-fg sm:text-xl">
                        {{ item.role }}
                      </h3>
                      <p class="mt-0.5 text-sm font-medium text-accent">
                        {{ item.companyFull ?? item.company }}
                      </p>
                      <div class="mt-2.5 flex flex-wrap items-center gap-2">
                        <span class="chip">{{ item.type }}</span>
                        @if (item.current) {
                          <span
                            class="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300"
                          >
                            <span class="size-1.5 rounded-full bg-emerald-500"></span>
                            Present
                          </span>
                        }
                      </div>
                    </div>
                  </div>

                  <div
                    class="flex flex-row flex-wrap gap-x-4 gap-y-1 text-sm text-muted sm:flex-col sm:items-end sm:text-right"
                  >
                    <span class="inline-flex items-center gap-1.5 font-medium text-fg/80">
                      <svg class="size-4 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <rect x="3" y="4.5" width="18" height="16" rx="2.5" /><path d="M3 9.5h18M8 3v3M16 3v3" />
                      </svg>
                      <time>{{ item.start }}</time>&nbsp;—&nbsp;<time>{{ item.end }}</time>
                    </span>
                    <span class="inline-flex items-center gap-1.5">
                      <svg class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" />
                      </svg>
                      {{ item.location }}
                    </span>
                  </div>
                </header>

                <p class="relative mt-5 leading-relaxed text-muted">{{ item.summary }}</p>

                <ul class="relative mt-5 space-y-3">
                  @for (point of item.highlights; track point) {
                    <li class="flex gap-3 text-[0.95rem] leading-relaxed text-fg/85">
                      <span
                        aria-hidden="true"
                        class="mt-[3px] grid size-5 shrink-0 place-items-center rounded-md bg-accent-soft text-accent"
                      >
                        <svg class="size-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                      </span>
                      <span>{{ point }}</span>
                    </li>
                  }
                </ul>

                <div class="relative mt-6 border-t border-line pt-5">
                  <h4 class="sr-only">Tech stack</h4>
                  <ul class="flex flex-wrap gap-2">
                    @for (tech of item.stack; track tech) {
                      <li class="chip transition-colors group-hover:border-accent/25">{{ tech }}</li>
                    }
                  </ul>
                </div>
              </article>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class Experience {
  protected readonly entries: TimelineEntry[] = EXPERIENCE.map((e) => ({
    ...e,
    monogram: monogramOf(e.company),
  }));
}
