# LAYOUT_COMPONENTS_GUIDE.md

## Purpose
This guide defines the shared layout and UI support components for Procitec Applications.

## Included Components
- `src/components/ui/SectionHeader.astro`
- `src/layouts/Layout.astro`
- `src/components/layout/Header.astro`
- `src/components/layout/Footer.astro`

## Usage Guidance

### SectionHeader
Use for section intros across pages:
- hero-adjacent section intros
- product section titles
- credibility / CTA lead-ins

Rules:
- keep eyebrow optional
- keep heading concise
- description should stay readable and scannable

### Header
Use as the global site header.

Rules:
- keep navigation clean
- preserve strong CTA
- maintain sticky behavior
- do not overload with links

### Footer
Use as the global site footer.

Rules:
- keep concise
- include product and platform links
- include corporate site link
- avoid dumping excessive content

## Implementation Reminder
These components depend on your design tokens and Tailwind theme classes being configured:
- `primary`
- `primary-foreground`
- `accent`
- `text-text-primary`
- `text-text-secondary`
- `text-text-muted`
- `border-border`
- `bg-surface`
- `bg-muted`
- `shadow-soft`
