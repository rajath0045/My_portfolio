# Discipline-Led Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reorganize Rajath K's portfolio homepage into three discipline-led showcases while preserving his original content and case studies.

**Architecture:** Derive each discipline's project list from existing case-study records, then render reusable showcase sections on the homepage. Keep the current case-study route and shared card primitives, updating their presentation and global styling only where needed to support the new hierarchy and responsive transitions.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Motion, Tailwind CSS 4, existing global CSS.

**Spec:** `docs/superpowers/specs/2026-12-08-discipline-led-portfolio-design.md`

## Global Constraints

- Keep the redesign on branch `scroll-animation`.
- Use Rajath's existing biography, project descriptions, screenshots, education, experience, and contact details.
- Do not import or reproduce the reference site's copy, source code, branding, or imagery.
- Preserve all project detail URLs and links.
- Keep keyboard access, responsive layouts, and reduced-motion support.
- Do not add automated tests; verify with typecheck, lint, build, and targeted browser checks.

## Review Focus

- Projects appear under the correct disciplines and no existing project is accidentally omitted.
- Projects with no screenshot remain discoverable as text-led links.
- Multiple project placements do not create duplicate DOM IDs.
- Motion remains usable with reduced motion and keyboard navigation.
- The discipline layout does not clip or overflow on narrow viewports.

---

### Task 1: Define discipline groupings and shared showcase interface

**Files:**
- Create: `lib/disciplines.ts`
- Consume: `lib/case-studies.ts`
- Test: none (repository has no configured test suite; covered by typecheck and rendered page inspection)

**Interfaces:**
- Consumes: `caseStudyProjects: Project[]`
- Produces: `disciplines`, a typed list of discipline records with stable `id`, heading, original portfolio-specific intro, and `projects: Project[]` drawn from `caseStudyProjects`.

- [x] Add a typed discipline model and map all projects, including the Lead CRM and Figma assignment records in `caseStudyProjects`, into Web Development, Applied AI, and UI/UX & Product Design based on their existing metadata and descriptions.
- [x] Preserve all projects without screenshots in the appropriate group so they remain discoverable.
- [x] Run `npm run typecheck`; expect exit 0.

### Task 2: Restructure the homepage around disciplines

**Files:**
- Modify: `app/page.tsx`
- Modify if needed: `components/ui/project-card.tsx`

**Interfaces:**
- Consumes: `disciplines` from Task 1, current project card and case-study routes.
- Produces: homepage with hero, three discipline showcases, experience/story, about/skills, contact, and footer.

- [x] Replace the single all-projects grid and separate uncategorized project list with three discipline-led sections.
- [x] Give each discipline an original intro and render its projects as links to the existing `/projects/[id]` case studies.
- [x] Keep the hero portrait, greeting, tech marquee, experience, education, skills, and contact actions using the current Rajath-owned data.
- [x] Keep a visible path to every project with or without preview imagery.
- [x] Run `npm run typecheck`; expect exit 0.

### Task 3: Style discipline sections and motion accessibly

**Files:**
- Modify: `app/globals.css`
- Modify: `components/ui/project-transition.tsx` only if existing behavior cannot support the new layout accessibly.

**Interfaces:**
- Consumes: discipline section markup from Task 2 and existing CSS tokens.
- Produces: coherent editorial rhythm, category navigation cues, polished project preview grouping, and responsive motion.

- [x] Style the three sections as distinct, editorial showcases using existing colors, type, and reusable project cards.
- [x] Add hover and focus emphasis to project previews without making hover necessary for navigation.
- [x] Ensure scroll-linked transforms stop or reduce when `prefers-reduced-motion: reduce` applies.
- [x] Check the mobile layout in the browser and inspect tablet/desktop breakpoints in CSS for clipping and horizontal overflow.
- [x] Run `npm run typecheck`, `npm run lint`, and `npm run build -- --webpack`; expect exit 0 for each.

### Task 4: Final review

**Files:**
- Review all changed files against the approved design and current project data.

- [x] Confirm every project is present at least once and every project card points to its existing detail page.
- [x] Confirm no third-party reference copy or imagery has been introduced.
- [x] Confirm reduced-motion and keyboard-focus behavior from the rendered page.
- [x] Record any deferred visual issue rather than making unrelated content changes.
