# Portfolio Vaes Wesley

> Portfolio for intern-requests for the fulltime day education Full Stack & AI Automation Developer at SyntraPXL.

<a href="https://madewithjev.com/free-tools/ai-slop-detector/report/janoeszki.github.io~f362b0"><img src="https://madewithjev.com/free-tools/ai-slop-detector/badge/janoeszki.github.io~f362b0" alt="30% AI slop, checked by Jev" height="20"></a>

---

## Tech Stack & Tools

* **Frontend:** Angular 22.3.0 (zoneless, standalone components, signals, `ChangeDetectionStrategy.OnPush`), TypeScript, HTML5, CSS3, Bootstrap 5 CSS, Font Awesome
* **Testing:** Vitest & jsdom (`ng test`)
* **AI & Agent Orchestration:** Multi-Agent Orchestration & Harnessing (Plan/Execute workflow with specialized subagents)
* **Project Management & Deployment:** Git Branching Workflow & GitHub Actions -> GitHub Pages

---

## Project Structure

* `src/app/models/portfolio.models.ts` - Typed interfaces and proficiency badge mappings
* `src/app/data/portfolio.data.ts` - Centralized Dutch portfolio content and relative asset paths
* `src/app/components/` - Standalone OnPush section components:
  * `navbar/` - Sticky navigation bar, signal-driven Contact dropdown, and mobile menu toggle
  * `hero/` - Introduction and internship availability periods
  * `skills/` - Skill category cards with nested backend items
  * `projects-carousel/` - Responsive multi-item project carousel with keyboard navigation
  * `image-lightbox/` - Centered project preview modal with focus restoration and Escape handling
  * `education/` - Native `<details>` / `<summary>` accordions for education, work experience, and SyntraPXL proficiency badges
  * `footer/` - Contact links and MadeWithJev badge
* `public/assets/` - Portfolio portrait and project preview images served at `assets/*`
* `.github/workflows/deploy.yml` - Automated build and deploy pipeline for GitHub Pages
* [`docs/WALKTHROUGH.md`](docs/WALKTHROUGH.md) - Beginner-friendly file-by-file walkthrough of the Angular 22 architecture and data flow

---

## Local Development

```bash
npm install
npm start                # Start local dev server (ng serve)
npx ng test --watch=false # Run Vitest unit tests once
npm run build            # Production build to dist/portfolio-wesley-vaes/browser
```

---

## Important Functionalities

* **Zoneless Angular 22 Architecture & Scoped CSS**
  * Standalone components with `ChangeDetectionStrategy.OnPush`, Angular signals, and native `@for` / `@if` control flow
  * Shared dark-theme design tokens and global typography in `src/styles.css` layered after Bootstrap 5 CSS
  * Component-scoped styles for navbar, hero, skills, carousel, lightbox, accordions, and footer
* **Projecten & Opdrachten (Multi-item Carousel & Image Lightbox):**
  * Responsive multi-item carousel (`ProjectsCarousel`) showcasing *SyntraPXL bal*, *Witch Hunt*, *Halloween Inschrijvingspagina*, *Polestar6 Pre-Order Website*, *Examen - Griezelnacht*, *Santa's Workshop*, and *Dungeon Delver - Chronicles of Phusza*
  * **Interactive Card & Pop-up Lightbox (`ImageLightbox`):** Card thumbnails are hidden inside the cards; hovering or focusing highlights the entire card, and clicking a card or pressing Enter/Space opens its project image in a centered modal (while keeping the project action button independent)
* **Educatie & Traject Accordions:**
  * Native `<details>` / `<summary>` accordions for *Studies hoger onderwijs*, *Werkervaring*, and *SyntraPXL* proficiency badges (`Untrained`, `Trained`, `Expert`)

---

## Agent Orchestration & Codebase Optimization

As part of the **AI & Automation** track (*Agent Orchestration & Harnessing*), this codebase is maintained and optimized using a structured multi-agent pipeline:

1. **Plan & Execute Workflow**
   * **Planning Agent:** Performs read-only codebase inspection, identifies structural and styling redundancies, and defines concrete verification criteria before any file is modified.
   * **Execution Agent:** Applies targeted, deterministic refactoring steps and coordinates specialized subagents.

2. **Specialized Subagent Pipeline**
   * **Research Agent (*HTML & CSS Redundancy Auditor*):** Audits templates and stylesheets for duplicate CSS declaration blocks, dead selectors/variables, repeated inline styles, and semantic HTML issues.
   * **Performance Optimizer Agent (*Frontend & Asset Optimizer*):** Evaluates CSS specificity, resource loading, responsive breakpoints, and image attributes while preserving the dark-theme design.
   * **Browser QA Agent (*Portfolio Visual QA Verifier*):** Verifies the rendered site across desktop (`1280x800`) and mobile (`375x812`) viewports, testing navbar dropdowns, card alignment, `<details>` accordions, badge colors, and zero horizontal overflow.

---

### To Do
* Voeg volgende projecten toe aan Carousel:
  * Halloween Sign-up page
  * Crossword puzzle
  * Product page met Tailwind (?)
  * Animated Browser mockup skill (?)
  * Vloerlegger applicatie
  * Examen: Griezelnacht
