import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  effect,
  inject,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { ThemeService } from '../../core/theme.service';
import { NAV_LINKS, PROFILE } from '../../data/portfolio.data';

interface Indicator {
  left: number;
  width: number;
}

@Component({
  selector: 'app-navbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './navbar.html',
  host: {
    '(document:keydown.escape)': 'closeMenu(true)',
  },
})
export class Navbar {
  private readonly doc = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly themeService = inject(ThemeService);

  protected readonly links = NAV_LINKS;
  protected readonly profile = PROFILE;

  protected readonly scrolled = signal(false);
  protected readonly progress = signal(0);
  protected readonly active = signal<string>('');
  protected readonly menuOpen = signal(false);
  protected readonly indicator = signal<Indicator | null>(null);

  protected readonly isDark = computed(() => this.themeService.theme() === 'dark');
  protected readonly themeLabel = computed(() =>
    this.isDark() ? 'Switch to light mode' : 'Switch to dark mode',
  );
  /** Glass pill when scrolled, or when the mobile menu is open. */
  protected readonly elevated = computed(() => this.scrolled() || this.menuOpen());

  private readonly linkEls = viewChildren<ElementRef<HTMLAnchorElement>>('desktopLink');
  private readonly menuButton = viewChild<ElementRef<HTMLButtonElement>>('menuBtn');

  constructor() {
    // Re-measure the sliding indicator whenever the active section changes.
    effect(() => {
      this.active();
      this.linkEls();
      this.scrolled();
      this.measure();
    });

    afterNextRender(() => {
      const win = this.doc.defaultView;
      if (!win) return;

      let ticking = false;
      const onScroll = () => {
        if (ticking) return;
        ticking = true;
        win.requestAnimationFrame(() => {
          ticking = false;
          const y = win.scrollY;
          const max = this.doc.documentElement.scrollHeight - win.innerHeight;
          this.scrolled.set(y > 12);
          this.progress.set(max > 0 ? Math.min(1, y / max) : 0);
          // The footer/contact is short and may never reach the middle band.
          if (max > 0 && y >= max - 4) this.active.set(this.links[this.links.length - 1].href.slice(1));
          else if (y < 80) this.active.set('');
        });
      };
      const onResize = () => {
        this.measure();
        if (win.innerWidth >= 1024) this.menuOpen.set(false);
      };

      win.addEventListener('scroll', onScroll, { passive: true });
      win.addEventListener('resize', onResize, { passive: true });
      onScroll();

      const observer = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) this.active.set(e.target.id === 'home' ? '' : e.target.id);
          }
        },
        { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
      );
      const ids = ['home', ...this.links.map((l) => l.href.slice(1))];
      // Sections render their own ids; observe once they are in the DOM.
      const observeAll = () =>
        ids.forEach((id) => {
          const el = this.doc.getElementById(id);
          if (el) observer.observe(el);
        });
      observeAll();
      const retry = win.setTimeout(observeAll, 600);

      this.destroyRef.onDestroy(() => {
        win.removeEventListener('scroll', onScroll);
        win.removeEventListener('resize', onResize);
        win.clearTimeout(retry);
        observer.disconnect();
      });
    });
  }

  protected toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  protected closeMenu(restoreFocus = false): void {
    if (!this.menuOpen()) return;
    this.menuOpen.set(false);
    if (restoreFocus) this.menuButton()?.nativeElement.focus();
  }

  private measure(): void {
    const id = this.active();
    const el = this.linkEls().find((r) => r.nativeElement.getAttribute('href') === `#${id}`);
    if (!id || !el) {
      this.indicator.set(null);
      return;
    }
    // The <a> sits inside a relative <li>, so measure the <li> against the <ul>.
    const li = el.nativeElement.parentElement ?? el.nativeElement;
    this.indicator.set({ left: li.offsetLeft, width: li.offsetWidth });
  }
}
