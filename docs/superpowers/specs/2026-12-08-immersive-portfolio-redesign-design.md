# Immersive Portfolio Redesign

## Intent
Rebuild Rajath K's Next.js portfolio as a distinctive, project-first engineering portfolio inspired by the editorial pacing and intentional interactions of the supplied reference. Preserve Rajath's identity, project facts, screenshots, links, skills, education, contact details, and dark theme.

## Goals
- Open with Rajath's name, software engineering position, original portrait and RK mark, with deliberate typographic entrance and scroll cues.
- Make engineering capabilities explorable by discipline and connect each capability to real projects.
- Present all 13 existing project case studies in an interactive, non-grid showcase with relevant screenshots and detailed technical context.
- Tell Rajath's learning and work journey using only recorded education, assignments, projects, and credentials.
- End with working email, phone-copy, GitHub, LinkedIn, and existing résumé actions.
- Build a coherent responsive design system and restrained motion with reduced-motion support.

## Non-goals
- Copy the reference's source, text, brand, photos, or exact composition.
- Invent project features, GitHub URLs, employment, achievements, availability, or personality claims.
- Replace Next.js, React, local Inter, existing project routes, or existing project assets.
- Add a new UI or animation dependency.

## Approaches
1. Keep the current sections and restyle the cards. Fast, but it would retain the conventional portfolio information flow the request asks to rethink.
2. Build an original dark editorial experience with a cinematic identity opening, interactive capability navigator, project-by-project viewer, verified timeline, and contact finale. **Selected** because it changes the information hierarchy while reusing real project records and case-study routes.
3. Recreate the reference's exact multi-door and booking-form layout. Rejected because it would copy too much of the source site's structure and implies service/pricing details Rajath has not supplied.

## Design decisions
- Use graphite, warm-white, muted slate, and seafoam accents. Keep the uploaded RK mark's blue/teal artwork; avoid broad blue/purple gradients.
- Keep the dark theme and local Inter variable font.
- Keep the current portrait image in a clearly framed, stable aspect ratio.
- Build capability groups from technologies and project records already present in `lib/portfolio.ts` and `lib/case-studies.ts`.
- Use a filterable project navigator and a large selected-project canvas with feature-specific screenshots, project problem, implementation, engineering decisions, stack, and available live link. Only render project GitHub links if the data contains a verified URL.
- Use CSS and the installed Motion library only. Ensure meaningful content remains accessible without hover or motion.

## Constraints
- Work on `redesign/immersive-portfolio`; leave `main` and `scroll-animation` untouched.
- Keep all case-study routes and source-owned content.
- Respect reduced motion and keyboard operation.
- Verify navigation, project selection, image changes, responsive layout, console output, lint, and production build.
