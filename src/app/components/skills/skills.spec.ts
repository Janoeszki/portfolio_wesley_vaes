import { TestBed } from '@angular/core/testing';
import { HERO_DATA, SKILL_CATEGORIES } from '../../data/portfolio.data';
import { Skills } from './skills';

describe('Skills', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Skills],
    }).compileComponents();
  });

  it('should create the component', () => {
    const fixture = TestBed.createComponent(Skills);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the dedicated internship heading and 2 intern-period-box items', async () => {
    const fixture = TestBed.createComponent(Skills);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('h2#internship.h1')?.textContent?.trim()).toBe(
      'Werkplekleren & Stageprofiel',
    );
    expect(el.querySelector('.internship-intro')?.textContent?.trim()).toBe(HERO_DATA.intro);
    expect(el.querySelector('.internship-eyebrow')).toBeNull();
    expect(el.querySelector('.internship-hours')).toBeNull();

    const boxes = el.querySelectorAll('.intern-periods .intern-period-box');
    expect(boxes.length).toBe(2);
    expect(boxes[0].textContent).toContain(HERO_DATA.periods[0].title);
    expect(boxes[0].textContent).toContain(HERO_DATA.periods[0].period);
    expect(boxes[1].textContent).toContain(HERO_DATA.periods[1].title);
    expect(boxes[1].textContent).toContain(HERO_DATA.periods[1].period);
  });

  it('should render all 4 skill categories with headings under #skills', async () => {
    const fixture = TestBed.createComponent(Skills);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('h3#skills.h2')?.textContent?.trim()).toBe(
      'Beheersde Skills & Tools bij aanvang werkplekleren',
    );

    const cards = el.querySelectorAll('.skill-cards > .card');
    expect(cards.length).toBe(4);

    SKILL_CATEGORIES.forEach((category, index) => {
      const titleEl = cards[index].querySelector('.card-title');
      expect(titleEl?.textContent).toContain(category.title);
    });
  });

  it('should render 2 icons for AI & Automation', async () => {
    const fixture = TestBed.createComponent(Skills);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const cards = Array.from(el.querySelectorAll('.skill-cards > .card'));
    const aiCard = cards.find((card) =>
      card.querySelector('.card-title')?.textContent?.includes('AI & Automation'),
    );
    expect(aiCard).toBeTruthy();

    const icons = aiCard?.querySelectorAll('.card-title i');
    expect(icons?.length).toBe(2);
    expect(icons?.[0].className).toContain('fa-brain');
    expect(icons?.[1].className).toContain('fa-gears');
    expect(icons?.[0].getAttribute('aria-hidden')).toBe('true');
    expect(icons?.[1].getAttribute('aria-hidden')).toBe('true');
  });

  it('should render nested database sub-items under Backend', async () => {
    const fixture = TestBed.createComponent(Skills);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const cards = Array.from(el.querySelectorAll('.skill-cards > .card'));
    const backendCard = cards.find((card) =>
      card.querySelector('.card-title')?.textContent?.includes('Backend'),
    );
    expect(backendCard).toBeTruthy();

    const nestedItems = backendCard?.querySelectorAll('.card-body > ul > li > ul > li');
    expect(nestedItems?.length).toBe(3);
    expect(nestedItems?.[0].textContent?.trim()).toBe('Ontwerp');
    expect(nestedItems?.[1].textContent?.trim()).toBe('Normalisatie');
    expect(nestedItems?.[2].textContent?.trim()).toBe('SQL / MySQL / Relatieve databestanden');
  });
});
