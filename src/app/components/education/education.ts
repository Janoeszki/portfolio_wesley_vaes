import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  HIGHER_EDUCATION,
  SYNTRAPXL_SKILLS,
  WORK_EXPERIENCE,
} from '../../data/portfolio.data';
import { AccordionEntry, PROFICIENCY_BADGES } from '../../models/portfolio.models';

interface AccordionGroup {
  readonly heading: string;
  readonly groupName: string;
  readonly entries: readonly AccordionEntry[];
}

@Component({
  selector: 'app-education',
  templateUrl: './education.html',
  styleUrl: './education.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Education {
  protected readonly accordionGroups: readonly AccordionGroup[] = [
    {
      heading: 'Studies hoger onderwijs',
      groupName: 'educatie',
      entries: HIGHER_EDUCATION,
    },
    {
      heading: 'Werkervaring',
      groupName: 'werkervaring',
      entries: WORK_EXPERIENCE,
    },
  ];

  protected readonly syntraSkills = SYNTRAPXL_SKILLS;
  protected readonly badges = PROFICIENCY_BADGES;
}
