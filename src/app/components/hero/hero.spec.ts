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

  it('should render the main h1#aboutme heading, headline, and summary', async () => {
    const fixture = TestBed.createComponent(Hero);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const heading = el.querySelector('h1#aboutme');
    expect(heading?.textContent?.trim()).toBe(HERO_DATA.title);

    const headline = el.querySelector('.hero-headline');
    expect(headline?.textContent?.trim()).toBe(HERO_DATA.headline);

    const summary = el.querySelector('.hero-summary');
    expect(summary?.textContent?.trim()).toBe(HERO_DATA.summary);
  });

  it('should render 3 workflow steps inside the workflow Bento tile', async () => {
    const fixture = TestBed.createComponent(Hero);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const workflowHeading = el.querySelector('#workflow-heading');
    expect(workflowHeading?.textContent?.trim()).toBe(HERO_DATA.workflowHeading);

    const steps = el.querySelectorAll('.workflow-list .workflow-step');
    expect(steps.length).toBe(3);
    HERO_DATA.workflowSteps.forEach((step, idx) => {
      expect(steps[idx].textContent).toContain(step.step);
      expect(steps[idx].textContent).toContain(step.title);
    });
  });

  it('should render all 3 GitHub tech stack Bento tiles', async () => {
    const fixture = TestBed.createComponent(Hero);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const stackTiles = el.querySelectorAll('.bento-stack .stack-tile');
    expect(stackTiles.length).toBe(3);

    expect(stackTiles[0].querySelector('.stack-title')?.textContent).toContain('Frontend & 3D');
    expect(stackTiles[1].querySelector('.stack-title')?.textContent).toContain('Backend & Data');
    expect(stackTiles[2].querySelector('.stack-title')?.textContent).toContain(
      'Tools, Platforms & AI Agents',
    );
  });
});
