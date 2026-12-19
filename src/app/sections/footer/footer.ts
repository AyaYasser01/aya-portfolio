import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { NAV_LINKS, PROFILE } from '../../data/portfolio.data';
import { RevealDirective } from '../../shared/reveal.directive';

type IconName = 'whatsapp' | 'phone' | 'email' | 'linkedin' | 'github';

interface ContactItem {
  icon: IconName;
  label: string;
  value: string;
  href: string;
  external: boolean;
}

const L = PROFILE.links;

@Component({
  selector: 'app-footer',
  imports: [RevealDirective, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-template #icon let-name>
      @switch (name) {
        @case ('whatsapp') {
          <svg viewBox="0 0 24 24" class="h-5 w-5" fill="currentColor" aria-hidden="true">
            <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35ZM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43a9.38 9.38 0 0 1 9.43 9.44c0 5.2-4.23 9.43-9.44 9.43Zm8.03-17.46A11.27 11.27 0 0 0 12.05.71C5.79.71.7 5.8.7 12.06c0 2 .52 3.95 1.52 5.67L.6 23.6l6.01-1.58a11.34 11.34 0 0 0 5.43 1.38h.01c6.25 0 11.34-5.09 11.35-11.35 0-3.03-1.18-5.88-3.32-8.02Z" />
          </svg>
        }
        @case ('phone') {
          <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
          </svg>
        }
        @case ('email') {
          <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
            <path d="m3 6.5 9 6.5 9-6.5" />
          </svg>
        }
        @case ('linkedin') {
          <svg viewBox="0 0 24 24" class="h-5 w-5" fill="currentColor" aria-hidden="true">
            <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
          </svg>
        }
        @case ('github') {
          <svg viewBox="0 0 24 24" class="h-5 w-5" fill="currentColor" aria-hidden="true">
            <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
          </svg>
        }
      }
    </ng-template>

    <footer id="contact" class="relative overflow-hidden border-t border-line bg-bg-soft/60">
      <!-- soft glow -->
      <div aria-hidden="true" class="pointer-events-none absolute inset-0">
        <div class="absolute -top-40 left-1/2 h-[520px] w-[820px] max-w-[140vw] -translate-x-1/2 rounded-full bg-glow opacity-70 blur-[120px]"></div>
        <div class="absolute top-24 right-[-10%] h-64 w-64 rounded-full bg-accent-2/15 blur-[100px]"></div>
        <div class="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent/60 to-transparent"></div>
      </div>

      <!-- CTA -->
      <div class="container-x section-y relative">
        <div appReveal class="mx-auto max-w-3xl text-center">
          <p class="mb-4 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.2em] text-accent uppercase">
            <span class="h-px w-6 bg-accent"></span>07 — Contact<span class="h-px w-6 bg-accent"></span>
          </p>
          <h2 class="font-display text-4xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-6xl">
            Let's build something <span class="text-gradient">great together.</span>
          </h2>
          <p class="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            I'm currently open to frontend opportunities. The fastest way to reach me is WhatsApp or email.
          </p>
          <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a [href]="profile.cv" [attr.download]="profile.cvFileName" class="btn-primary">
              <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
              </svg>
              Download CV
            </a>
            <a [href]="links.whatsapp" target="_blank" rel="noopener noreferrer" class="btn-ghost">
              <ng-container *ngTemplateOutlet="icon; context: { $implicit: 'whatsapp' }" />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <ul class="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-6">
          @for (c of contacts; track c.icon; let i = $index) {
            <li appReveal [revealDelay]="i * 80" class="relative"
              [class]="i < 2 ? 'lg:col-span-3' : i === contacts.length - 1 ? 'sm:col-span-2 lg:col-span-2' : 'lg:col-span-2'">
              <a
                [href]="c.href"
                [attr.target]="c.external ? '_blank' : null"
                [attr.rel]="c.external ? 'noopener noreferrer' : null"
                [attr.aria-label]="c.label + ': ' + c.value + (c.external ? ' (opens in a new tab)' : '')"
                class="card group flex h-full items-center gap-4 p-4 transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_18px_50px_-25px_var(--c-glow)] sm:p-5"
                [class.pr-14]="c.icon === 'email'"
              >
                <span class="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent transition duration-300 group-hover:bg-linear-to-br group-hover:from-accent group-hover:to-accent-2 group-hover:text-white">
                  <ng-container *ngTemplateOutlet="icon; context: { $implicit: c.icon }" />
                </span>
                <span class="min-w-0">
                  <span class="block text-xs font-medium tracking-wide text-muted uppercase">{{ c.label }}</span>
                  <span class="mt-0.5 block truncate text-sm font-semibold text-fg group-hover:text-accent">{{ c.value }}</span>
                </span>
              </a>
              @if (c.icon === 'email') {
                <button
                  type="button"
                  (click)="copyEmail()"
                  class="absolute top-3 right-3 inline-flex h-8 items-center gap-1 rounded-full border border-line bg-surface-2 px-2.5 text-xs font-medium text-muted transition hover:border-accent/50 hover:text-accent"
                  [attr.aria-label]="copied() ? 'Email copied' : 'Copy email address'"
                >
                  @if (copied()) {
                    <svg viewBox="0 0 24 24" class="h-3.5 w-3.5 text-accent-2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10" /></svg>
                    <span class="text-accent-2">Copied!</span>
                  } @else {
                    <svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
                    <span>Copy</span>
                  }
                </button>
              }
            </li>
          }
        </ul>
        <p class="sr-only" aria-live="polite">{{ copied() ? 'Email address copied to clipboard' : '' }}</p>
      </div>

      <!-- Bottom bar -->
      <div class="relative border-t border-line">
        <div class="container-x flex flex-col gap-8 py-10">
          <div class="flex flex-col items-center justify-between gap-6 md:flex-row">
            <a href="#home" class="group inline-flex items-center gap-3" aria-label="Aya Yasser — back to home">
              <span class="grid h-10 w-10 place-items-center rounded-xl bg-linear-to-br from-accent to-accent-2 font-display text-sm font-bold text-white shadow-[0_8px_24px_-8px_var(--c-glow)]">AY</span>
              <span class="font-display text-base font-semibold text-fg">Aya Yasser</span>
            </a>

            <nav aria-label="Footer">
              <ul class="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm">
                @for (l of nav; track l.href) {
                  <li><a [href]="l.href" class="text-muted transition hover:text-accent">{{ l.label }}</a></li>
                }
              </ul>
            </nav>

            <ul class="flex items-center gap-2">
              @for (s of socials; track s.icon) {
                <li>
                  <a
                    [href]="s.href"
                    [attr.target]="s.external ? '_blank' : null"
                    [attr.rel]="s.external ? 'noopener noreferrer' : null"
                    [attr.aria-label]="s.label"
                    [attr.title]="s.label"
                    class="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-muted transition duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
                  >
                    <ng-container *ngTemplateOutlet="icon; context: { $implicit: s.icon }" />
                  </a>
                </li>
              }
            </ul>
          </div>

          <div class="flex flex-col-reverse items-center justify-between gap-4 border-t border-line pt-6 text-sm text-muted sm:flex-row">
            <p class="text-center sm:text-left">© {{ year }} Aya Yasser. Built with Angular &amp; Tailwind CSS.</p>
            <button
              type="button"
              (click)="toTop()"
              class="group inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 font-medium text-fg transition hover:border-accent/50 hover:text-accent"
            >
              Back to top
              <span aria-hidden="true" class="transition duration-300 group-hover:-translate-y-0.5">↑</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  `,
})
export class Footer implements OnDestroy {
  protected readonly profile = PROFILE;
  protected readonly links = L;
  protected readonly nav = NAV_LINKS;
  protected readonly year = new Date().getFullYear();
  protected readonly copied = signal(false);
  private timer?: ReturnType<typeof setTimeout>;

  protected readonly contacts: ContactItem[] = [
    { icon: 'whatsapp', label: 'WhatsApp', value: L.phoneDisplay, href: L.whatsapp, external: true },
    { icon: 'email', label: 'Email', value: L.email, href: `mailto:${L.email}`, external: false },
    { icon: 'phone', label: 'Phone', value: L.phoneDisplay, href: `tel:${L.phoneTel}`, external: false },
    { icon: 'linkedin', label: 'LinkedIn', value: handle(L.linkedin, '/in/'), href: L.linkedin, external: true },
    { icon: 'github', label: 'GitHub', value: handle(L.github, ''), href: L.github, external: true },
  ];

  protected readonly socials: ContactItem[] = [
    { icon: 'github', label: 'GitHub', value: '', href: L.github, external: true },
    { icon: 'linkedin', label: 'LinkedIn', value: '', href: L.linkedin, external: true },
    { icon: 'whatsapp', label: 'WhatsApp', value: '', href: L.whatsapp, external: true },
    { icon: 'email', label: 'Email', value: '', href: `mailto:${L.email}`, external: false },
  ];

  protected async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(L.email);
      this.copied.set(true);
      clearTimeout(this.timer);
      this.timer = setTimeout(() => this.copied.set(false), 2000);
    } catch {
      window.location.href = `mailto:${L.email}`;
    }
  }

  protected toTop(): void {
    const home = document.getElementById('home');
    if (home) home.scrollIntoView({ behavior: 'smooth', block: 'start' });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  ngOnDestroy(): void {
    clearTimeout(this.timer);
  }
}

/** "https://www.linkedin.com/in/ayayasser/" -> "/in/ayayasser" ; github -> "AyaYasser01" */
function handle(url: string, prefix: string): string {
  const path = new URL(url).pathname.replace(/\/+$/, '');
  return prefix ? path : path.split('/').filter(Boolean).pop() ?? path;
}
