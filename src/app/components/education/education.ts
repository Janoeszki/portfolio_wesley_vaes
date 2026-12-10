import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  HIGHER_EDUCATION,
  SYNTRAPXL_SKILLS,
  WORK_EXPERIENCE,
} from '../../data/portfolio.data';
import {
  AccordionEntry,
  QUEST_RANK_LIST,
  QUEST_RANKS,
  SyntraCategory,
} from '../../models/portfolio.models';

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
  protected readonly questRanks = QUEST_RANKS;
  protected readonly questLegend = QUEST_RANK_LIST;
  protected readonly pipSlots = [1, 2, 3, 4] as const;

  // Flatten leaf skills (counting nested children instead of parent group) to compute active progress.
  protected categoryProgress(category: SyntraCategory): { active: number; total: number } {
    const leaves = category.items.flatMap((item) =>
      item.children?.length ? item.children : [item],
    );
    const active = leaves.filter((leaf) => (leaf.level ?? 0) > 0).length;
    return { active, total: leaves.length };
  }
}
