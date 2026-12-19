import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { PROFILE } from '../../data/portfolio.data';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-hero',
  imports: [NgOptimizedImage, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  protected readonly profile = PROFILE;
  protected readonly mailto = `mailto:${PROFILE.links.email}`;
  /** Keywords cycled (CSS-only) next to the title. First item is repeated for a seamless loop. */
  protected readonly keywords = ['Angular', 'React', 'TypeScript', 'Tailwind CSS'];
}
