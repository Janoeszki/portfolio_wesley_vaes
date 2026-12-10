import { TestBed } from '@angular/core/testing';
import { HERO_DATA } from '../../data/portfolio.data';
import { Hero } from './hero';

describe('Hero', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Hero],
    }).compileComponents();
  });

  it('should create the component', () => {
    const fixture = TestBed.createComponent(Hero);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the main h1#aboutme heading and summary without kicker or display headline', async () => {
    const fixture = TestBed.createComponent(Hero);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const heading = el.querySelector('h1#aboutme');
    expect(heading?.textContent?.trim()).toBe(HERO_DATA.title);

    const summary = el.querySelector('.hero-summary');
    expect(summary?.textContent?.trim()).toBe(HERO_DATA.summary);

    expect(el.querySelector('.hero-eyebrow')).toBeNull();
    expect(el.querySelector('.hero-headline')).toBeNull();
  });

  it('should render 3 workflow items without numbered 01/02/03 markers', async () => {
    const fixture = TestBed.createComponent(Hero);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const workflowHeading = el.querySelector('#workflow-heading');
    expect(workflowHeading?.textContent?.trim()).toBe(HERO_DATA.workflowHeading);

    const items = el.querySelectorAll('.workflow-list .workflow-item');
    expect(items.length).toBe(3);
    HERO_DATA.workflowSteps.forEach((step, idx) => {
      expect(items[idx].textContent).toContain(step.title);
      expect(items[idx].textContent).toContain(step.detail);
    });
    expect(el.querySelector('.workflow-num')).toBeNull();
  });

  it('should render all 3 GitHub tech stack groups', async () => {
    const fixture = TestBed.createComponent(Hero);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const stackGroups = el.querySelectorAll('.tech-stack-grid .stack-group');
    expect(stackGroups.length).toBe(3);

    expect(stackGroups[0].querySelector('.stack-title')?.textContent).toContain('Frontend & 3D');
    expect(stackGroups[1].querySelector('.stack-title')?.textContent).toContain('Backend & Data');
    expect(stackGroups[2].querySelector('.stack-title')?.textContent).toContain(
      'Tools, Platforms & AI Agents',
    );
  });
});
