import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CERTIFICATIONS } from '../../data/portfolio.data';
import { RevealDirective } from '../../shared/reveal.directive';
import { SectionHeading } from '../../shared/section-heading';

@Component({
  selector: 'app-certifications',
  imports: [RevealDirective, SectionHeading],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .cert-card::after {
      content: '';
      position: absolute;
      inset: 0;
      pointer-events: none;
      background: linear-gradient(105deg, transparent 35%, rgb(255 255 255 / 0.08) 50%, transparent 65%);
      transform: translateX(-120%);
    }
    .cert-card:hover::after,
    .cert-card:focus-visible::after {
      transform: translateX(120%);
      transition: transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
    }
    :host-context(:not(.dark)) .cert-card::after {
      background: linear-gradient(105deg, transparent 35%, rgb(109 74 255 / 0.08) 50%, transparent 65%);
    }
  `,
  template: `
    <section id="certifications" class="section-y relative">
      <div class="container-x">
        <app-section-heading
          eyebrow="06 — Certifications"
          title="Certifications & training"
          subtitle="Programs I've completed to sharpen my craft. Certificates are available on my LinkedIn profile."
        />

        <ul class="grid gap-5 md:grid-cols-2 md:gap-6">
          @for (cert of certs; track cert.title; let i = $index) {
            <li appReveal [revealDelay]="i * 120">
              <a
                [href]="cert.url"
                target="_blank"
                rel="noopener noreferrer"
                [attr.aria-label]="cert.title + ' by ' + cert.issuer + ' — view on LinkedIn (opens in a new tab)'"
                class="cert-card card group relative flex h-full flex-col overflow-hidden p-6 transition duration-500 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_20px_60px_-25px_var(--c-glow)] sm:p-7"
              >
                <span
                  aria-hidden="true"
                  class="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-accent/10 blur-3xl transition duration-500 group-hover:bg-accent/20"
                ></span>

                <div class="relative flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    class="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-linear-to-br from-accent to-accent-2 text-white shadow-[0_10px_30px_-10px_var(--c-glow)]"
                  >
                    <svg viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                      <circle cx="12" cy="9" r="6" />
                      <path d="m9 14.2-1.5 7.3L12 19l4.5 2.5-1.5-7.3" />
                      <path d="m10 9 1.4 1.4L14.2 7.6" />
                    </svg>
                  </span>
                  <div class="min-w-0 flex-1">
                    <h3 class="font-display text-lg leading-snug font-semibold text-fg sm:text-xl">{{ cert.title }}</h3>
                    <p class="mt-1 text-sm text-muted">{{ cert.issuer }}</p>
                  </div>
                  <span class="chip shrink-0">{{ cert.date }}</span>
                </div>

                <div class="relative mt-6 flex items-center justify-between border-t border-line pt-4 text-sm font-medium">
                  <span class="inline-flex items-center gap-2 text-muted transition group-hover:text-accent">
                    <svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor" aria-hidden="true">
                      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
                    </svg>
                    View on LinkedIn
                  </span>
                  <span aria-hidden="true" class="text-muted transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent">↗</span>
                </div>
              </a>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class Certifications {
  protected readonly certs = CERTIFICATIONS;
}
