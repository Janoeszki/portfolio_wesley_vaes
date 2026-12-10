import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Education } from './components/education/education';
import { Footer } from './components/footer/footer';
import { Hero } from './components/hero/hero';
import { Navbar } from './components/navbar/navbar';
import { ProjectsCarousel } from './components/projects-carousel/projects-carousel';
import { Skills } from './components/skills/skills';

@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, Skills, ProjectsCarousel, Education, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
