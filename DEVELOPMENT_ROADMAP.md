# DEVELOPMENT_ROADMAP.md

## Corporate portal status

The corporate homepage, About, Contact, EngHub, application directory and flat product pages are served at `procitec.in`. EngHub at `/enghub/` links to engineering guides at `/enghub/guides/` and calculators at `/enghub/tools/`. Dedicated Products and Services pages are deferred. Corporate releases follow the [Hostinger deployment guide](ARCHITECTURE.md#hostinger-corporate-deployment). The phases below describe the application platform roadmap.

## Phase 1 – Foundation
- Use the local Astro static build for the product directory
- Configure Tailwind CSS
- Create layout (header, footer)
- Build the directory landing page

## Phase 2 – Core Pages
- Applications page
- Platform page
- Support page
- Contact page

## Phase 3 – UI Refinement
- Improve spacing and typography
- Enhance responsiveness
- Add subtle animations

## Phase 4 – Content & SEO
- Add SEO metadata
- Improve content clarity
- Optimize performance

## Phase 5 – Deployment
- Build static export
- Configure VPS (nginx)
- Verify origin routing and certificates using the release sequence in `ARCHITECTURE.md`

## Phase 6 – Expansion
- EMS product page
- Documentation system
- Case studies and content
