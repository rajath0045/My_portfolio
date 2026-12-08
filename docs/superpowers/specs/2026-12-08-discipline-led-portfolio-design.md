# Discipline-Led Portfolio Design

## Intent

Reshape Rajath K's portfolio around Web Development, Applied AI, and UI/UX & Product Design. Use the reference website as inspiration for an immersive, expressive portfolio experience while keeping all copy, biography, project details, screenshots, identity, and contact information specific to Rajath.

## Goals

- Make the three disciplines the primary way visitors discover the portfolio.
- Feature the relevant existing projects within each discipline and link each project to its detailed case study.
- Preserve the current portfolio's project facts, images, biography, education, skills, and contact details.
- Carry over broad visual cues from the reference: strong editorial type, an immersive introduction, clear section transitions, a personal story section, and an engaging contact invitation.
- Keep the design responsive, keyboard accessible, and respectful of reduced-motion preferences.

## Non-goals

- Copy the reference site's source code, text, photographs, artwork, branding, or exact component implementations.
- Remove or rewrite Rajath's existing project case studies or invent project outcomes.
- Add new service claims, client history, availability, or pricing that Rajath has not supplied.

## Constraints

- Keep the current Next.js and React stack and existing dark palette, Inter typography, RK mark, and anchored portrait unless implementation details require small layout changes.
- Keep the work on the current `scroll-animation` branch.
- Preserve all project case-study routes and their links.
- Use the existing project screenshot assets and portfolio data as the content source.

## Approaches

1. Keep the current general portfolio sections and apply a visual refresh. This preserves the current structure but does not make disciplines the primary discovery path.
2. Reshape the home page around three discipline-led sections, with related projects shown in each and linked to their existing case studies. This better reflects the selected reference direction while retaining project detail and Rajath's content. **Selected.**

## Proposed structure

1. A distinctive hero that introduces Rajath with his existing portrait, role, and introduction.
2. Three discipline showcases: Web Development, Applied AI, and UI/UX & Product Design. Each introduces the discipline in original Rajath-specific language and displays matching project previews.
3. A story/experience section using existing education and experience data.
4. About/skills content based on the current portfolio data.
5. A contact section using Rajath's existing email, phone, GitHub, and LinkedIn destinations.

Projects may appear in more than one discipline when their existing scope supports it. All project copy, images, and case-study pages remain Rajath's own portfolio material.

## Interaction and accessibility

- Use restrained scroll-linked transitions and hover/focus emphasis to make discipline sections feel connected.
- Keep project previews operable by keyboard and preserve direct case-study navigation.
- Provide responsive layouts and reduced-motion behavior.
- Avoid requiring sound, hover, or animation to understand or access content.

## Open implementation choices

- Final project-to-discipline mapping will be derived from the existing project metadata and case studies.
- The visual treatment will be chosen after inspecting the reference and current design tokens, using existing project primitives where practical.
- No reference-site assets or copy will be imported.
