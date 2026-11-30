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

  it('should render the main h1#aboutme heading and intro paragraph', async () => {
    const fixture = TestBed.createComponent(Hero);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const heading = el.querySelector('h1#aboutme');
    expect(heading?.textContent?.trim()).toBe(HERO_DATA.title);

    const intro = el.querySelector('section.hero > p');
    expect(intro?.textContent?.trim()).toBe(HERO_DATA.intro);
  });

  it('should render the periods heading and 2 intern-period-box items', async () => {
    const fixture = TestBed.createComponent(Hero);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const subheading = el.querySelector('h2.h2');
    expect(subheading?.textContent?.trim()).toBe(HERO_DATA.periodsHeading);

    const boxes = el.querySelectorAll('.intern-periods .intern-period-box');
    expect(boxes.length).toBe(2);
    expect(boxes[0].textContent).toContain(HERO_DATA.periods[0].title);
    expect(boxes[0].textContent).toContain(HERO_DATA.periods[0].period);
    expect(boxes[1].textContent).toContain(HERO_DATA.periods[1].title);
    expect(boxes[1].textContent).toContain(HERO_DATA.periods[1].period);
  });
});
