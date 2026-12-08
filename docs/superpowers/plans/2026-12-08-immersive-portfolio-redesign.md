# Immersive Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create a distinctive, responsive, dark engineering portfolio that presents Rajath's real capabilities, projects, journey, and contact details.

**Architecture:** Keep the homepage as a server-rendered composition. Add small client components for sticky section navigation, accessible capability selection, and project/screenshot selection. Consume the existing typed portfolio and case-study records so the new design never forks project facts or screenshot captions.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, local Inter, Motion 12, Tailwind CSS 4, global CSS.

**Spec:** `docs/superpowers/specs/2026-12-08-immersive-portfolio-redesign-design.md`

## Global Constraints
- Keep the branch `redesign/immersive-portfolio` and leave `main` and `scroll-animation` untouched.
- Keep all of Rajath's verified content, existing detail routes, assets, and dark theme.
- Do not copy reference content, branding, images, exact layout, or code.
- Do not invent project GitHub links, project features, employment, achievements, or personal biography.
- Add no dependency; use the installed Motion package and local fonts.
- Respect keyboard access and `prefers-reduced-motion`.

## Review Focus
- Every current project appears exactly once in the project navigator, with no case-study route lost.
- Projects without screenshots remain understandable through factual descriptions and documented steps.
- Projects with multiple snapshots show the right caption and image when selected.
- Mobile navigation, project filters, stack details, and contact actions remain usable without horizontal overflow.
- Dynamic interactions render without hydration mismatches; reduced-motion users receive the same content.

---

### Task 1: Establish design tokens, hero, and navigation

**Files:**
- Modify: `app/globals.css`, `app/page.tsx`, `app/layout.tsx`, `lib/portfolio.ts`
- Create: `components/ui/portfolio-nav.tsx`

**Interfaces:**
- Navigation consumes `{label, href, id}` records for Home, Capabilities, Work, Journey, About, Contact.
- Homepage remains a server component and owns section composition.

- [ ] Establish semantic dark graphite, seafoam, warm-white, type, spacing, and focus tokens.
- [ ] Build sticky, responsive section navigation with active section state and the existing RK mark.
- [ ] Recompose the hero with uppercase Rajath K, role, intro, stable multilingual greeting, framed portrait, work/contact actions, and scroll cue.
- [ ] Keep the local variable Inter font and verify metadata describes Rajath accurately.

### Task 2: Add interactive engineering capabilities

**Files:**
- Create: `lib/capabilities.ts`, `components/ui/capability-explorer.tsx`
- Modify: `app/page.tsx`, `app/globals.css`

**Interfaces:**
- `capabilities` exports typed groups with id, label, description, tools, and related project IDs.
- `CapabilityExplorer` consumes the typed groups and links related work to project details.

- [ ] Group verified tools into Frontend, Backend, Database, Applied AI/RAG, and Tools/Technologies.
- [ ] Add an accessible tab interaction with arrow-key navigation and a clear active panel.
- [ ] Link related projects using existing project IDs and preserve keyboard-visible focus.

### Task 3: Create the project-first viewer

**Files:**
- Create: `components/ui/project-explorer.tsx`
- Modify: `lib/case-studies.ts`, `app/page.tsx`, `app/projects/[id]/page.tsx`, `app/globals.css`

**Interfaces:**
- Export the existing feature type for typed use in the project viewer.
- `ProjectExplorer` consumes the complete `caseStudyProjects`, `disciplines`, and `caseStudyFeatures` records.

- [ ] Add discipline filters and a keyboard-operable project navigator for all case studies.
- [ ] Show the selected project's factual summary, challenge, build, decision, stack, live link when available, and case-study route.
- [ ] Render feature-specific screenshots and captions with clickable thumbnails; for screenshot-free projects show their documented workflow steps.
- [ ] Give each project a distinctive composition through image/copy balance and discipline accents rather than repeated identical cards.
- [ ] Restyle the project detail route to share the new design system and return to `#work`.

### Task 4: Complete the story, about, and contact finale

**Files:**
- Modify: `app/page.tsx`, `components/ui/contact.tsx`, `app/globals.css`

- [ ] Build a timeline from actual education, experience/assignments, credentials, and dated work only.
- [ ] Write a concise, project-grounded engineering approach using existing profile and project facts.
- [ ] End with working email, phone-copy, GitHub, LinkedIn, and résumé links.
- [ ] Add restrained scroll reveals and hover emphasis with a reduced-motion path.

### Task 5: Verify the complete experience

**Files:**
- Review all changed UI, portfolio records, and routes.

- [ ] Run `npm run typecheck`, `npm run lint`, and `npm run build -- --webpack`.
- [ ] Run the development server and inspect 375px, 768px, and 1440px plus 200% zoom.
- [ ] Exercise section links, discipline filters, project selection, thumbnails, detail routes, mail, and phone copy.
- [ ] Check the browser console for hydration and runtime errors; fix any redesign regressions.
