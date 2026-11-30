# Codebase Walkthrough

## Project Summary

This project is a single-page frontend portfolio website built with Angular 22 (zoneless, standalone components, signals) and Bootstrap 5 CSS. There is no backend server or database: all portfolio content lives in one TypeScript data file, and the app compiles into static files that can be hosted directly on GitHub Pages.

---

## High-Level Folder Structure

* **Root config files** (`package.json`, `angular.json`, `tsconfig*.json`, `.prettierrc`, `.editorconfig`): project dependencies, TypeScript compiler rules, code formatting, and build/test settings.
* **`src/`** (frontend source code): the entry HTML page, global theme stylesheet, app bootstrapper, typed portfolio data, and all UI components plus their unit tests.
* **`public/`** (static assets): the favicon and the 8 portfolio images (`public/assets/`), copied straight into the final build output so paths like `assets/Foto-VaesWesley-2.jpg` work automatically.
* **`.github/workflows/`** (CI/CD automation): the GitHub Actions workflow that builds the Angular app and deploys it to GitHub Pages.
* **Generated folders (not edited by hand)**: `node_modules/` (installed npm packages), `dist/` (compiled production website), and `.angular/` (local build cache).

---

## File-by-File Guide

### 1. Root Configuration & Docs

* [`package.json`](../package.json): the project manifest. It lists runtime packages (`@angular/*`, `bootstrap`, `rxjs`) and dev tools (`@angular/cli`, `typescript`, `vitest`, `jsdom`), plus shortcuts like `npm start` (dev server), `npm run build` (production bundle), and `npm test` (unit tests).
* [`package-lock.json`](../package-lock.json): locks exact package versions so every machine and CI run installs the same code.
* [`angular.json`](../angular.json): the Angular workspace blueprint. It tells Angular where the entry files live, copies `public/` to the output root, loads `bootstrap.min.css` before `src/styles.css` (so your custom dark theme overrides Bootstrap), sets bundle size budgets, and configures Vitest as the test runner.
* [`tsconfig.json`](../tsconfig.json), [`tsconfig.app.json`](../tsconfig.app.json), [`tsconfig.spec.json`](../tsconfig.spec.json): TypeScript settings. `tsconfig.json` defines strict type-checking rules; `tsconfig.app.json` scopes compilation to app code; `tsconfig.spec.json` scopes compilation to `*.spec.ts` test files.
* [`.editorconfig`](../.editorconfig), [`.prettierrc`](../.prettierrc), [`.gitignore`](../.gitignore): formatting consistency rules and files Git should ignore (`node_modules/`, `dist/`, `.angular/`).
* [`README.md`](../README.md): project overview, architecture notes, commands, and remaining project ideas.

### 2. App Entry Point & Global Styling (`src/`)

* [`src/index.html`](../src/index.html): the single HTML shell the browser loads first. It sets `<html lang="nl">`, `<base href="./">` (so assets resolve cleanly on both root domains and GitHub Pages subpaths), loads Google Fonts (`Open Sans`) and the Font Awesome icon kit, and mounts `<app-root></app-root>`.
* [`src/main.ts`](../src/main.ts): the ignition switch. It calls `bootstrapApplication(App, appConfig)` to boot the root Angular component inside `<app-root>`.
* [`src/styles.css`](../src/styles.css): the shared dark theme (`#0d1117` background, `#161b22` cards, `#31373d` borders, `#8ab4f8` blue accents) and reusable styles (`.line`, `.badge`, `.badge-u`, `.badge-t`, `.badge-e`, `.btn`, `.card`, heading styles `.h1`/`.h2`, and `scroll-margin-top` so anchor jumps clear the sticky navbar).

### 3. Root Shell & Typed Data (`src/app/`)

* [`src/app/app.config.ts`](../src/app/app.config.ts): application-wide providers (browser global error listeners; zoneless change detection is active by default in Angular 22, so `zone.js` is not needed).
* [`src/app/app.ts`](../src/app/app.ts), [`src/app/app.html`](../src/app/app.html), [`src/app/app.css`](../src/app/app.css), [`src/app/app.spec.ts`](../src/app/app.spec.ts): the page skeleton. `app.ts` imports the 6 section components, `app.html` stacks them in page order (`<app-navbar />`, `<main>` with hero, skills, projects carousel, education, and `<app-footer />`), and `app.spec.ts` checks that all sections render.
* [`src/app/models/portfolio.models.ts`](../src/app/models/portfolio.models.ts): the TypeScript contracts (`Project`, `SkillCategory`, `AccordionEntry`, `SyntraCategory`, `ContactLink`, `PROFICIENCY_BADGES`, etc.). If you mistype a field name in the data file, TypeScript catches it immediately at compile time.
* [`src/app/data/portfolio.data.ts`](../src/app/data/portfolio.data.ts): the single source of truth for all Dutch portfolio copy, internship dates, skills, 7 projects, education/work history, SyntraPXL proficiency badges, and contact links. Adding a new project or skill only requires editing this file.

### 4. UI Components (`src/app/components/`)

Every component folder follows Angular's 4-file pattern: `.ts` (logic and state), `.html` (template markup), `.css` (styles scoped only to that component), and `.spec.ts` (Vitest unit tests).

* **Navbar**: [`navbar.ts`](../src/app/components/navbar/navbar.ts), [`navbar.html`](../src/app/components/navbar/navbar.html), [`navbar.css`](../src/app/components/navbar/navbar.css), [`navbar.spec.ts`](../src/app/components/navbar/navbar.spec.ts)
  * Sticky top navigation bar with avatar, name, section links, Contact dropdown, availability badge, and mobile menu button.
  * Replaces Bootstrap's JavaScript bundle with three Angular signals: `isMenuOpen`, `isContactOpen`, and `activeSection`. Host listeners close the dropdown on outside clicks and close menus on `Escape`.
* **Hero**: [`hero.ts`](../src/app/components/hero/hero.ts), [`hero.html`](../src/app/components/hero/hero.html), [`hero.css`](../src/app/components/hero/hero.css), [`hero.spec.ts`](../src/app/components/hero/hero.spec.ts)
  * Intro section owning the page's single `<h1>` (`#aboutme`), availability summary, and the two internship period boxes.
* **Skills**: [`skills.ts`](../src/app/components/skills/skills.ts), [`skills.html`](../src/app/components/skills/skills.html), [`skills.css`](../src/app/components/skills/skills.css), [`skills.spec.ts`](../src/app/components/skills/skills.spec.ts)
  * Renders the 4 skill cards (`Frontend`, `Backend`, `AI & Automation`, `Methodologie`) with Font Awesome icons and nested lists (such as `Databases` under `Backend`).
* **Projects Carousel**: [`projects-carousel.ts`](../src/app/components/projects-carousel/projects-carousel.ts), [`projects-carousel.html`](../src/app/components/projects-carousel/projects-carousel.html), [`projects-carousel.css`](../src/app/components/projects-carousel/projects-carousel.css), [`projects-carousel.spec.ts`](../src/app/components/projects-carousel/projects-carousel.spec.ts)
  * This is the most interactive component (replacing the old `carousel.js`).
  * Tracks `currentIndex`, `visibleCount` (3 on desktop, 2 at 900px and below, 1 at 600px and below), `translateX`, and `selectedProject` as signals, with `maxIndex`, `canGoPrev`, and `canGoNext` derived automatically via `computed()`.
  * Uses `viewChildren` and `afterRenderEffect` to measure each card's real pixel `offsetLeft` after Angular paints, keeping horizontal sliding exact even across resizes.
  * Clicking a card (or pressing `Enter` / `Space` while focused on it) opens the lightbox unless the user clicked the external CTA link inside the card.
* **Image Lightbox**: [`image-lightbox.ts`](../src/app/components/image-lightbox/image-lightbox.ts), [`image-lightbox.html`](../src/app/components/image-lightbox/image-lightbox.html), [`image-lightbox.css`](../src/app/components/image-lightbox/image-lightbox.css), [`image-lightbox.spec.ts`](../src/app/components/image-lightbox/image-lightbox.spec.ts)
  * Child modal component owned by `ProjectsCarousel`.
  * Receives the active project via `project = input<Project | null>(null)` and notifies its parent to close via `closed = output<void>()`.
  * Renders `<img>` only inside `@if (project(); as current)` so closed modals never render an empty `src=""`. Moves keyboard focus to the close button on open, and closes on X click, backdrop click, or `Escape`.
* **Education**: [`education.ts`](../src/app/components/education/education.ts), [`education.html`](../src/app/components/education/education.html), [`education.css`](../src/app/components/education/education.css), [`education.spec.ts`](../src/app/components/education/education.spec.ts)
  * Displays three accordion groups (`Studies hoger onderwijs`, `Werkervaring`, `SyntraPXL`) using native HTML `<details name="...">` elements so the browser handles exclusive open/close per group without extra JS, plus color-coded proficiency badges (`Untrained`, `Trained`, `Expert`).
* **Footer**: [`footer.ts`](../src/app/components/footer/footer.ts), [`footer.html`](../src/app/components/footer/footer.html), [`footer.css`](../src/app/components/footer/footer.css), [`footer.spec.ts`](../src/app/components/footer/footer.spec.ts)
  * Bottom bar with GitHub, LinkedIn, Leopoldsburg map link, phone, email, and the MadeWithJev badge.

### 5. Assets & CI/CD

* `public/favicon.ico` and `public/assets/*`: 8 image files (your portrait photo + 7 project screenshots).
* [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml): on every push to `main` (or manual trigger), GitHub installs packages (`npm ci`), runs `npx ng build --configuration=production --base-href ./`, and publishes `dist/portfolio-wesley-vaes/browser` to GitHub Pages.

---

## How the Files Connect

* **Boot chain**: `src/index.html` -> `src/main.ts` -> `src/app/app.config.ts` + `src/app/app.ts` -> `src/app/app.html` -> the 6 section components.
* **Data flow (one-way)**: `portfolio.models.ts` defines shapes -> `portfolio.data.ts` exports typed constants -> each component reads only the constant it needs -> HTML templates render lists with `@for` and conditionals with `@if`.
* **Parent-child communication**: `ProjectsCarousel` holds `selectedProject` (state) and passes it down into `<app-image-lightbox [project]="selectedProject()">`. When the user closes the modal, `ImageLightbox` emits `(closed)` back up so `ProjectsCarousel` sets `selectedProject` to `null` and returns focus to the card that opened it.
* **CSS cascade**: `bootstrap.min.css` loads first (base layout/utilities), `src/styles.css` loads second (dark theme overrides and shared primitives), and each component's `.css` file scopes section-specific rules without leaking into other sections.

---

## End-to-End App Flow

1. The browser fetches `index.html`, loads `Open Sans`, Font Awesome, the compiled CSS (`Bootstrap` + `styles.css`), and the Angular JS bundle.
2. `main.ts` boots `App` into `<app-root>`, which renders `Navbar`, `Hero`, `Skills`, `ProjectsCarousel`, `Education`, and `Footer`.
3. Clicking navbar links scrolls smoothly to `#aboutme`, `#skills`, `#projects`, or `#education`, updating the `activeSection` signal and collapsing the mobile menu.
4. Clicking `Contact` toggles the `isContactOpen` signal; clicking anywhere outside or pressing `Escape` sets it back to `false`.
5. Clicking carousel Previous/Next updates `currentIndex`; `computed()` updates button disabled states and `afterRenderEffect` recalculates `translateX` to slide the track smoothly.
6. Clicking a project card (or pressing `Enter`/`Space`) sets `selectedProject`, which opens `ImageLightbox`, renders the preview image, and moves keyboard focus to the close button. Closing it restores focus to the card.
7. Clicking any `<summary>` in `Education` expands that item natively while closing sibling `<details>` in the same `name` group.

---

## Beginner Takeaways

* **Mental model**:
  * `portfolio.data.ts` = content (what the page says)
  * `*.ts` = component brain (state and event handling)
  * `*.html` = component structure (what gets drawn)
  * `*.css` = component design (how it looks)
  * `*.spec.ts` = safety net (automated checks via Vitest)
* **Key Angular 22 concepts to learn first** (in order):
  1. **Standalone components**: self-contained UI blocks that declare their own `imports` instead of needing `NgModule`.
  2. **Signals (`signal`, `computed`)**: reactive state boxes. When a signal's value changes (like `currentIndex`), Angular knows the exact template bindings to update without needing `zone.js` to scan the whole app.
  3. **Modern control flow (`@for`, `@if`)**: built-in template syntax for loops and conditions (replacing older `*ngFor` and `*ngIf`).
  4. **Component communication (`input()`, `output()`)**: how data flows down from parent to child (`ProjectsCarousel` -> `ImageLightbox`) and events bubble back up.
  5. **Scoped CSS (`ViewEncapsulation`)**: styles inside `navbar.css` stay inside `Navbar`, while shared theme tokens live in `src/styles.css`.
