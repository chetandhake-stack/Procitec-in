# Procitec Applications — Agent Instructions

## Purpose and boundaries

This repository builds the corporate website at `procitec.in` and the Procitec application directory at `procitec.in/apps/`. Help industrial buyers, plant heads, maintenance and energy managers, and technical decision-makers understand products and reach product pages, application entry points, support or demos.

Preserve domain roles:
- `procitec.in`: Astro corporate website and corporate SEO on Hostinger.
- `procitec.in/apps/`: Astro directory and product pages.
- `procitec.io`: retired website. Both the apex and www permanently redirect to `https://procitec.in/apps/`.
- `eam.procitec.io`: EAM application/product entry.
- `procitec.in/apps/ems/`: public EMS product page. Direct enquiries to the EMS section on Contact, or to its enquiry email in the standalone build. Do not link to the EMS application host.

Application backends belong outside this repository.

## Read according to the task

Before changes, read the relevant sections below and inspect affected code and an existing matching implementation. Reuse unchanged context already available; expand reading when dependencies or uncertainty require it. Apply linked guidance to the affected work without turning roadmap items into additional scope.

| Task | Guidance |
| --- | --- |
| Product scope, audience or orientation | `PROJECT_BRIEF.md`, `AI_CONTEXT.md` |
| Code, architecture or deployment | `ARCHITECTURE.md`, `CODEX_RULES.md` |
| UI, components or styling | `DESIGN_TOKENS.md`, `UI_STANDARDIZATION_SYSTEM.md`, `DESIGN_RULES.md` |
| Responsive UI or mobile interaction | `MOBILE_EXPERIENCE_STRATEGY.md` |
| Content, public pages or conversion | `CONTENT_GUIDE.md`, `ENGAGEMENT_STRATEGY.md`, `SEO_AI_STRATEGY.md` |
| Homepage layout | `PROJECT_BRIEF.md`, `MOBILE_HOMEPAGE_LAYOUT.md`, applicable UI/content guides above |
| Planning or delivery phases | `DEVELOPMENT_ROADMAP.md` |

Within project guidance, resolve conflicts in this existing order: `AGENTS.md`, `PROJECT_BRIEF.md`, `DESIGN_TOKENS.md`, `UI_STANDARDIZATION_SYSTEM.md`, `DESIGN_RULES.md`, then other guides.

## Implementation and design

Use static Astro pages, TypeScript and Tailwind CSS. Generate page and product content at build time. Use small browser scripts for interactions. Keep components small and composable; avoid unnecessary dependencies and broad refactors.

Use the shared design system and existing component variants before adding patterns. Reuse tokens for colors, typography, spacing, radius, shadows and motion; avoid arbitrary values. Primary brand is `#8b3dff`; use accent `#e1511b` sparingly. Keep the industrial B2B presentation clean, credible and restrained, with strong hierarchy, subtle motion, semantic HTML, accessibility and visible focus states.

## Mobile, content and discoverability

Design mobile first: concise hero, CTA above the fold, usable tap targets, appropriate single-column layouts and lightweight pages. Homepage priorities are immediate clarity, product positioning, clear application entry points, usability and trust.

Write clear, direct, engineering-led and business-friendly content. Prefer problem → solution → outcome, short paragraphs, structured headings and specific CTAs. Avoid hype, buzzwords and generic filler.

Important public pages need clear titles, meta descriptions, H1/H2/H3 structure, meaningful internal links and FAQs where useful. Make content easy to scan and extract answers from; avoid keyword stuffing.

For new or revised homepage and application routes, follow the [share-card authoring and verification checklist](SEO_AI_STRATEGY.md#homepage-and-application-share-cards).

## Completion checks

For affected work, verify design/token consistency, mobile readability and navigation, CTA visibility, accessibility, component reuse, performance and relevant SEO metadata, headings and links. Keep changes focused and reviewable; explain the result, executed checks and material gaps. Follow inherited collaboration, authorization, Git and browser-testing rules.
