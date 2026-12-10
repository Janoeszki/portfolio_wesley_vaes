import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HERO_DATA, SKILL_CATEGORIES } from '../../data/portfolio.data';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.html',
  styleUrl: './skills.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Skills {
  protected readonly hero = HERO_DATA;
  protected readonly categories = SKILL_CATEGORIES;
}
