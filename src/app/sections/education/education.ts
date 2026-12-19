import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EDUCATION } from '../../data/portfolio.data';
import { RevealDirective } from '../../shared/reveal.directive';
import { SectionHeading } from '../../shared/section-heading';

@Component({
  selector: 'app-education',
  imports: [SectionHeading, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './education.html',
})
export class EducationSection {
  protected readonly items = EDUCATION.map((e) => ({
    ...e,
    year: e.end.split(' ').pop() ?? e.end,
  }));
}
