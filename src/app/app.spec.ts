import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { HERO_DATA } from './data/portfolio.data';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render all portfolio sections and main hero heading', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('app-navbar')).toBeTruthy();
    expect(compiled.querySelector('app-hero')).toBeTruthy();
    expect(compiled.querySelector('app-skills')).toBeTruthy();
    expect(compiled.querySelector('app-projects-carousel')).toBeTruthy();
    expect(compiled.querySelector('app-education')).toBeTruthy();
    expect(compiled.querySelector('app-footer')).toBeTruthy();

    const h1 = compiled.querySelector('h1');
    expect(h1?.textContent?.trim()).toBe(HERO_DATA.title);
  });
});
