import { TestBed } from '@angular/core/testing';
import {
  HIGHER_EDUCATION,
  SYNTRAPXL_SKILLS,
  WORK_EXPERIENCE,
} from '../../data/portfolio.data';
import { Education } from './education';

describe('Education', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Education],
    }).compileComponents();
  });

  it('should create the component', () => {
    const fixture = TestBed.createComponent(Education);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render all 3 accordion groups with native name attributes and expected counts', async () => {
    const fixture = TestBed.createComponent(Education);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('h2#education.h1')?.textContent?.trim()).toBe('Educatie & Traject');

    const subheadings = Array.from(el.querySelectorAll('h3.h2')).map((h) =>
      h.textContent?.trim(),
    );
    expect(subheadings).toEqual([
      'Studies hoger onderwijs',
      'Werkervaring',
      'SyntraPXL',
    ]);

    const accordions = el.querySelectorAll('.accordion');
    expect(accordions.length).toBe(3);

    const educatieItems = el.querySelectorAll('details.accordion-item[name="educatie"]');
    const werkervaringItems = el.querySelectorAll(
      'details.accordion-item[name="werkervaring"]',
    );
    const syntraItems = el.querySelectorAll('details.accordion-item[name="syntrapxl"]');

    expect(educatieItems.length).toBe(HIGHER_EDUCATION.length);
    expect(werkervaringItems.length).toBe(WORK_EXPERIENCE.length);
    expect(syntraItems.length).toBe(SYNTRAPXL_SKILLS.length);
  });

  it('should open only the first details item by default in each group', async () => {
    const fixture = TestBed.createComponent(Education);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    for (const groupName of ['educatie', 'werkervaring', 'syntrapxl']) {
      const items = Array.from(
        el.querySelectorAll<HTMLDetailsElement>(`details.accordion-item[name="${groupName}"]`),
      );
      expect(items[0].open).toBe(true);
      for (const item of items.slice(1)) {
        expect(item.open).toBe(false);
      }
    }
  });

  it('should render nested lists for Microsoft Office and SyntraPXL Databases', async () => {
    const fixture = TestBed.createComponent(Education);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const firstEducatie = el.querySelector('details.accordion-item[name="educatie"]');
    const officeNested = firstEducatie?.querySelectorAll('.accordion-body > ul > li > ul > li');
    expect(Array.from(officeNested ?? []).map((li) => li.textContent?.trim())).toEqual([
      'Word',
      'Excel',
      'PowerPoint',
      'Outlook',
    ]);

    const syntraItems = el.querySelectorAll('details.accordion-item[name="syntrapxl"]');
    const backendSyntra = syntraItems[1];
    const dbNested = backendSyntra?.querySelectorAll('.accordion-body > ul > li > ul > li');
    expect(dbNested?.length).toBe(3);
  });

  it('should render the 4-pip Quest Log legend, category counters, rank labels, and proof links', async () => {
    const fixture = TestBed.createComponent(Education);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const legendLabels = Array.from(
      el.querySelectorAll('.quest-legend .quest-legend-item > span:last-child'),
    ).map((node) => node.textContent?.trim());
    expect(legendLabels).toEqual(['Queued', 'Started', 'Practiced', 'Proven', 'Mastered']);

    const syntraAccordion = el.querySelectorAll('.accordion')[2];
    const progressCounters = Array.from(
      syntraAccordion.querySelectorAll('.quest-cat-progress'),
    ).map((node) => node.textContent?.trim());
    expect(progressCounters).toEqual(['2/2 active', '2/6 active', '2/3 active', '1/2 active']);

    const meters = Array.from(syntraAccordion.querySelectorAll('.quest-meter'));
    expect(meters.length).toBeGreaterThan(0);
    for (const meter of meters) {
      expect(meter.querySelectorAll('.quest-pip').length).toBe(4);
    }

    const labels = Array.from(syntraAccordion.querySelectorAll('.quest-label')).map((node) =>
      node.textContent?.trim(),
    );
    expect(labels).toContain('Queued');
    expect(labels).toContain('Started');
    expect(labels).toContain('Practiced');
    expect(labels).toContain('Proven');
    expect(labels).toContain('Mastered');

    const proofLinks = Array.from(
      syntraAccordion.querySelectorAll<HTMLAnchorElement>('a.quest-proof'),
    );
    expect(proofLinks.length).toBe(3);
    for (const link of proofLinks) {
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toBe('noopener noreferrer');
    }
  });
});
