import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { EDUCATION, EXPERIENCE, PROFILE, PROJECTS } from '../../data/portfolio.data';
import { RevealDirective } from '../../shared/reveal.directive';
import { SectionHeading } from '../../shared/section-heading';

type FactIcon = 'pin' | 'cap' | 'code' | 'status';

interface Fact {
  label: string;
  value: string;
  icon: FactIcon;
}

const LEVELS: Record<string, number> = { native: 5, fluent: 4, good: 3, intermediate: 2, basic: 1 };

@Component({
  selector: 'app-about',
  imports: [SectionHeading, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  protected readonly profile = PROFILE;
  protected readonly lead = PROFILE.about[0];
  protected readonly rest = PROFILE.about.slice(1);
  protected readonly dots = [1, 2, 3, 4, 5];

  private readonly gradYear = (EDUCATION[0]?.end ?? '').split(' ').pop() ?? '';

  protected readonly facts: Fact[] = [
    { label: 'Location', value: PROFILE.location, icon: 'pin' },
    { label: 'Education', value: `CS & Information Systems · ${this.gradYear}`, icon: 'cap' },
    { label: 'Focus', value: 'Frontend · Angular & React', icon: 'code' },
  ];

  protected readonly languages = PROFILE.languages.map((l) => ({
    ...l,
    score: LEVELS[l.level.toLowerCase()] ?? 3,
  }));

  protected readonly trainings = EXPERIENCE.length;
  protected readonly trainingNames = EXPERIENCE.map((e) => e.company).join(' & ');
  protected readonly shipped = computed(() => PROJECTS.filter((p) => !p.comingSoon).length);
}
