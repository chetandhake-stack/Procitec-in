# UI_STANDARDIZATION_SYSTEM.md

## Purpose
Use the shared design system across the Procitec portal, including corporate, application and EngHub pages.

Goal:
- Consistent UI across the website
- Faster development with Codex
- Better trust and professionalism
- Easier maintenance and future scaling

This file should be treated as a mandatory implementation guide.

---

## Core Principle

A good website should feel like one system, not a collection of unrelated sections.

Users should feel:
- visual consistency
- predictable interactions
- stable hierarchy
- professional polish

Every UI decision must support:
- clarity
- trust
- usability
- brand identity

---

## Standardization Strategy

### 1. Create a Design Token System
All core UI values must be standardized as reusable tokens.

Standardize:
- colors
- typography
- spacing
- border radius
- shadows
- button styles
- card styles
- form styles
- table styles
- icon sizing
- layout widths
- section spacing
- transitions

Do NOT hardcode random values repeatedly in components.

---

## Brand Tokens

### Primary Colors

- Use brand purple `#8B3DFF` on Home, About and Contact and for header and footer branding.
- Use EAM blue `#1A73E8`, EMS magenta `#BD0084`, FSM teal `#0F6B6F` and DashFlow blue `#0076A8` on each product’s pages and its section in the Applications directory.
- On `/apps/`, use a green uppercase label above a dark slate headline in both the hero and the application listing. Scope each product’s colors to its own card or action. [Directory color tokens](DESIGN_TOKENS.md#page-colors)

Use each brand and application color at full opacity wherever it appears, including pricing actions, charts, icons and diagrams. Use neutral tokens for secondary surfaces and for text that needs more contrast. Photographs and application screenshots retain their original colors. Use solid palette colors for branding, map pins and diagram annotations over photographs. Export these graphics as SVG or a lossless image so compression preserves the approved fills.

### Orange accent

Use `#E1511B` for orange accents and `#8B3DFF` for brand purple. Reference `--color-accent-base` and `--color-corporate-base` in styles and inline SVGs. Standalone SVGs and intentional brand elements in graphics use the exact hex values. Apply both colors at full opacity and switch them immediately on entry and exit. [Shared stylesheet](src/styles/global.css) · [Color tokens](DESIGN_TOKENS.md#page-colors)

#### Text control states

Use the shared text interaction rule for ordinary links, menu and section-index links, and disclosure labels. Use semibold type for inline article links.

| State | Treatment |
| --- | --- |
| Rest | Use the control’s resting text color. Use `#287500` green when the menu link identifies the current page or section. |
| Pointer hover | Change the label text immediately to pure `#E1511B`. |
| Keyboard focus | Use the same pure `#E1511B` text and keep a visible focus outline. |
| Interaction ends | Restore the resting text color when neither hover nor keyboard focus applies. Current links return to green. |

Keep every state free of underlines and bottom-edge accents. Retain label backgrounds, descriptions, arrows and disclosure triangles. Use the existing component treatments for buttons and linked cards. The Procitec brand links switch the header icon and wordmark and the footer icon from pure purple to pure orange. The route checks verify that each page loads the shared stylesheet and check for conflicting hover colors and focus resets in both releases. [Shared stylesheet](src/styles/global.css) · [Route checks](scripts/check_routes.py)

Orange has 3.89:1 contrast on white and 3.55:1 on the muted surface. The orange interaction text on light surfaces falls below the 4.5:1 WCAG AA minimum for normal text. [WCAG contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

### Neutral Palette
Use a professional neutral scale for:
- backgrounds
- text
- borders
- muted content
- cards

Suggested neutral usage:
- Background: white / very light neutral
- Primary text: dark slate
- Secondary text: muted slate
- Borders: light gray/slate
- Surface cards: white
- Alternate section background: very light neutral

### Usage Rules

Preserve the [existing EngHub colors](DESIGN_TOKENS.md#enghub-and-its-subpages) on the landing page and every page under `/enghub/` when changing portal or application themes.

- Use the [page color tokens](DESIGN_TOKENS.md#page-colors) for button fills, icons, chart accents and emphasis.
- Neutrals = default foundation
- Do not use many random colors
- Do not visually overload the UI

---

## Typography System

### Font Behavior
Use one clean, modern sans-serif font system across the site.

### Heading Scale
Define standard heading sizes:

- H1: Homepage hero titles
- H2: Section titles
- H3: Card titles / subsection titles
- H4: Minor subheadings

### Body Text
Standardize:
- primary body text
- secondary body text
- small helper text
- label text

### Rules
- Maintain consistent line-height
- Avoid very long paragraphs
- Keep strong visual hierarchy
- Use consistent font weights
- Do not invent ad hoc text styles per section

---

## Spacing System

Create one spacing scale and reuse it everywhere.

Example spacing rhythm:
- xs
- sm
- md
- lg
- xl
- 2xl
- 3xl

Use spacing tokens for:
- section padding
- card padding
- grid gaps
- button padding
- margins between headings and text
- form spacing

### Rules
- Bigger sections need bigger vertical spacing
- Keep internal spacing consistent within components
- Avoid cramped layouts
- Avoid arbitrary margin values

---

## Border Radius System

Define fixed corner styles:
- small radius for inputs and small elements
- medium radius for cards and buttons
- large radius only for major visual surfaces if needed

### Rules
- Do not mix many random corner styles
- Avoid excessive roundness
- Maintain industrial, professional feel

---

## Shadow System

Shadows must be subtle and consistent.

Define shadow levels:
- none
- soft
- medium
- elevated

### Rules
- Use soft shadows for cards and dropdowns
- Keep shadows understated
- Avoid heavy “floating app” shadows
- Use shadow changes for hover only when useful

---

## Layout System

### Shared header and footer

Every portal page uses the homepage header and footer, including application pricing, EngHub articles and tools, and both 404 pages. The [shared layout](src/layouts/Layout.astro) renders each component once, outside the themed main content. Make site-wide changes in the shared components and maintain menu labels, order and destinations in the [navigation definitions](src/lib/navigation.ts).

**Header.** The sticky header links the Procitec logo and wordmark to Home. On desktop, Applications and EngHub open their directories, and their adjacent arrow buttons toggle the submenus. Below 48rem, the Menu button exposes the same navigation. The EngHub submenu has four icon rows with descriptions and dividers in a 20rem desktop panel. The current page or section is identified by `aria-current`. In the applications-only build, the header and footer omit EngHub and application demo links open a prefilled email. Apply the [shared navigation colors](DESIGN_TOKENS.md#navigation) on every page. [Header component](src/components/layout/Header.astro)

**Product navigation.** The EAM, EMS, FSM and DashFlow pages share a sticky product menu below the site header. Desktop links align with the right edge of the main navigation. Section jumps clear both bars. The EAM and FSM menus link to the overview, four topic pages and their pricing pages, labelled “EAM Pricing” and “FSM Pricing”. An adjacent chevron toggles the linked page’s section links by click, tap, or keyboard. At 64rem and above, hovering the parent link with a mouse also opens its dropdown. It stays open while the pointer is in the item or dropdown, or while a child link has keyboard focus. Escape dismisses it. Activating the parent link goes to its destination. Each overview tracks its own submenu sections and keeps the page link current. EMS links jump to sections and individual features on the overview. DashFlow links jump to sections on its overview, including “Book a demo” under FAQ. The current page or section uses semibold green text at rest and follows the shared link treatment on hover and keyboard focus. Below 64rem, the button shows the app name in its app color beside a chevron, with the current location on the right. All four landing views use “Overview” at the top and show the active tracked section as visitors scroll. Other pages use their own names. The screen-reader label includes “menu”. The button opens a scrollable vertical list. [Product navigation component](src/components/layout/ProductNavigation.astro)

**Footer.** Place the right-aligned copyright notice above the footer. Place the linked square logo to the left of the contact block and match its height. Keep the company name, email and phone on separate, unbroken lines. Scale the bold company name to the available width. Its text uses corporate purple at rest and `#E1511B` on hover. At tablet widths, use 0.5rem between each contact row. [Footer component](src/components/layout/Footer.astro)

Group Applications, EngHub and Company at the right edge with left-aligned headings and links. Use a 1rem column gap below the small breakpoint and 1.5rem above it. Place the brand and contact block above the navigation on mobile and to its left on desktop.

Both navigation bars use the same dropdown focus boundary. While a submenu link has focus, hover on either bar keeps that submenu in view.

`npm run build` followed by `npm run check:routes` checks the generated header and footer against the homepage across all published routes and both 404 pages, allowing the header’s current-link state to follow the route.

### Max Width
Define standard content widths:
- narrow content
- standard content
- wide content

### Grid Rules
Use consistent layout patterns:
- 1-column mobile
- 2-column tablet where needed
- 3-column desktop for cards/grids only when useful

### Section Structure
Each section should follow:
- section wrapper
- container
- heading block
- content block

### Rules
- Keep alignment consistent
- Avoid changing layout logic randomly between sections
- Use repeatable section patterns

---

## Button System

In application page content, every button variant uses the [product-page hover and keyboard-focus colors](DESIGN_TOKENS.md#page-colors). The shared header, footer and navigation use their own interaction styles.

### Button Variants
Create standard variants only:

#### 1. Primary Button
Use for:
- Open EAM
- Book Demo
- Talk to Expert

Style:
- Use the page or product fill and its contrasting label color at rest. Outside product pages, keep these colors on hover and keyboard focus.
- Use the medium neutral shadow on hover and a visible offset outline on keyboard focus.

#### 2. Secondary Button
Use for:
- View Applications
- Learn platform details

Style:
- Use a neutral border and background. Outside product pages, use a subtle neutral surface with the same label color on hover or keyboard focus.

#### 3. Ghost/Text Button
Use for low-emphasis actions. Follow the secondary button’s hover and focus treatment.

#### 4. Accent Button

Reserve this variant for a highlighted CTA. Use the shared orange fill with a dark label and the same shadow and focus treatment as a primary button.

### Button Size Variants
- small
- medium
- large

### Button Rules
- Consistent height
- Consistent padding
- Consistent radius
- Consistent font weight
- Clear disabled state
- Keep button labels free of underlines in every state. Apply button styles to button-shaped links, including calculator launch and pricing actions.
- No random button styles per page

---

## Card System

Cards should feel part of one family.

### Standard Card Structure
- title
- supporting text
- optional icon
- optional CTA
- consistent padding
- consistent border/shadow

Card borders turn `#E1511B` on hover. When the whole card is a link, its border also turns orange on keyboard focus and the link retains its visible outline. EngHub vector chart frames use the same hover border.

### Card Types
- application cards
- feature cards
- stats/info cards
- credibility cards

### Rules
- Same spacing rhythm
- Same radius family
- Same shadow language
- Same heading/body ratio
- Avoid decorative clutter

---

## Form System

All forms must be standardized.

### Standard Elements
- input fields
- textareas
- selects
- checkboxes/radios if needed
- labels
- helper text
- error states
- success states

### Rules
- Same height for similar inputs
- Same border style
- Same focus style
- Same label style
- Clear validation feedback
- Clear button alignment

---

## Table System

Even if tables are minimal on the public site, define them now for consistency.

### Table Style
- clean header row
- subtle borders
- comfortable cell padding
- readable text alignment
- optional zebra striping only if useful

### Rules
- No dense cramped rows
- Keep actions aligned
- Maintain same typography scale
- Use responsive behavior on mobile
- Convert complex tables into stacked cards on smaller screens if needed

---

## Icon System

### Rules
- Use one icon family only
- Keep consistent stroke weight/style
- Standard icon sizes:
  - small
  - medium
  - large
- Align icons consistently with text and cards
- Do not mix random icon packs

---

## Motion System

Motion should reinforce polish, not distract.

### Standard Motion
- button hover transitions
- card hover transitions
- menu open/close transitions
- section reveal transitions if used

### Rules
- Keep durations consistent
- Use subtle motion only
- Avoid over-animation
- Avoid animation that delays access to content

### Text rotation

Do not add Pause or Resume buttons, a motion checkbox, or any replacement control for text rotation on the Procitec website. The homepage and both pricing heroes advance every three seconds. The EAM overview advances every five seconds. Each rotation loops automatically. Reserve room for the longest wrapped message to keep the following content steady.

The homepage and pricing heroes use the [shared callout style](src/components/sections/products/ProductMessageRotation.astro) with semibold text, a 4 px left rule and a 16 px inset. The homepage uses Procitec purple for the text and rule. Each pricing page uses its product color.

With reduced motion, keep the first message visible and hide the decorative homepage ripples. The first message also remains visible when JavaScript is disabled.

### Shared Illustrative Animation Style

Use this approved style for step-by-step product animations built with [IllustrativeAnimation](src/components/sections/products/IllustrativeAnimation.astro). The [EAM switchboard workflow](src/components/sections/products/EamSwitchboardWorkflow.astro), [EAM transformer installation](src/components/sections/products/EamTransformerInstallation.astro) and [EMS workflow](src/components/sections/products/ems/EmsWorkflow.astro) are the reference implementations.

| Area | Standard |
| --- | --- |
| Steps and duration | Use one to seven steps. Give each step a positive duration in milliseconds. The full sequence may run for up to 20 seconds. The component checks both limits during the build. Group closely related actions if the story needs more steps. |
| Heading | Use the shared section heading with a 4 px gap between the section label and title. |
| Stage | Use the shared bordered stage. From 768 px, show the asset on the left and the active scene on the right. Stack both panels at narrower widths. From 1024 px, reserve space for the optional asset location and use the transformer reference aspect ratio (420:246) for the asset SVG box so the panels align across workflows. |
| Scene branding | Show the full-color Procitec symbol at the top right of the scene panel in the preview and every step. Use a 20 × 20 px symbol below 768 px and a 24 × 24 px symbol from 768 px. Treat it as decorative and leave space beside the caption. |
| Step controls | Show only the step number and full title from 1024 px. Use short labels below that width. Keep each tap target at least 44 px high, let the controls wrap, and use `aria-current="step"` for the active step. |
| Playback | Start on demand. Frame the workflow heading and active artwork below the sticky navigation before starting. On short screens, scroll farther to bring the artwork into view. Keep it in view when a step changes the layout, unless the viewer has scrolled away. Below 768 px, place a 48 × 48 px icon-only button after the workflow heading and any description, above the asset panel. Use a Play triangle in the product color button and a Stop square in the green button during playback. Use accessible “Play animation” and “Stop animation” labels on mobile. From 768 px, show the “Play” and “Playing” text beside the corresponding icons. The same button stops playback. Selecting a step shows its settled state. |
| Accessibility | Supply a short description for each step in the live caption. After keyboard selection, keep the focused step button visible and show the caption when both fit. With reduced motion, skip smooth scrolling and show settled SVG frames. |
| SVG style | Use the shared [illustration stylesheet](src/styles/illustrative-animation.css) on the asset and scene SVGs. Use neutral surfaces and consistent strokes and text sizes. Use the product color for actions and handoffs, orange for scans and warnings, and green with a check or label for completion. |

Supply the SVGs through the `asset` and `scene` slots. Use `illustrative-art asset-art` for the asset SVG and `illustrative-art scene-art` for the scene SVG. Give each step a distinct scene ID used by the SVG and provide a title, short title, actor, description and duration. Keep scene-specific artwork and timing with the workflow. Keep the asset identifier consistent throughout the story, and reveal each result after the action that triggers it. For example, the switchboard’s arrow and request card appear together after Submit.

Check both panel layouts, keyboard access, playback and direct step selection at desktop, tablet and phone widths. The reference workflows run for 14 seconds across five steps and 18 seconds across seven steps.

---

## Interaction States

Every interactive element must define:
- default
- hover
- focus
- active
- disabled

### Rules
- Focus states must be visible
- Hover should feel responsive but not flashy
- Active states should feel intentional

---

## Section Design Language

Every homepage or page section should visually belong to the same brand system.

Standardize:
- heading pattern
- subheading width
- section spacing
- CTA placement
- background treatment
- card presentation
- divider logic

### Rules
- Do not redesign every section from scratch
- Build sections from reusable primitives
- Maintain a recognizable Procitec visual language

---

## Tailwind and Astro components

Define Tailwind theme tokens in `src/styles/global.css`. Reuse the existing Astro components for shared styles and interactions.

- Button-style links use `src/components/ui/Button.astro`. Ordinary text links use the interaction rule in the shared stylesheet.
- Cards use `src/components/ui/Card.astro` and the card content components in the same directory.
- Section headings use `src/components/ui/SectionHeader.astro`.
- All four application overviews use the [shared product hero](src/components/sections/products/ProductOverviewHero.astro) on `bg-surface`. Use DashFlow as the alignment reference for the title, “Request a Demo” button, 16:9 image frame and start of the highlights area. EAM and FSM also show “Open EAM” and “Open FSM” respectively beside the demo button. Both open the shared tenant sign-in. The EMS hero omits the catalogue status.
- Below 640 px, show the 16:9 image directly under the product menu, followed by the product label, headline, action buttons and supporting copy. From 640 px, place the copy and actions above the image. From 1024 px, place the copy and actions beside the top-aligned image. Start the following section with a short label above its heading and the same section padding on every overview.
- The current EAM overview cycles through five supporting messages every five seconds using the [same transition as Pricing](src/components/sections/products/ProductMessageRotation.astro). Use the application text color on the hero surface and reserve space for the longest wrapped message. The machine-tag message appears first and stays static with reduced motion or JavaScript disabled. Follow the [site-wide text rotation rule](#text-rotation) when changing this hero.
- Place the highlights below the image and copy. EAM uses four icon-and-label items beneath a top rule, in one column below 640 px and two columns from 640 px. The other overviews use four text highlights in two columns below 1024 px and four columns from 1024 px.
- Page widths and gutters use `src/components/layout/Container.astro`.
- The Guides and Tools landing pages use `src/components/layout/ResourcePage.astro` for the full-width banner, page title, and content gutters.

Use the form and table standards in this guide when adding a shared input or table.

### Shared section style for applications

Use this standard for the main content sections on the EAM, EMS, FSM and DashFlow overviews and the EAM and FSM topic pages. Start with the small section title, then a descriptive H2. Align both with the left edge of the content below. Use a semantic section with a stable anchor and `aria-labelledby` pointing to the H2. Use H3s for cards and subsections. The [shared content section](src/components/sections/products/ProductContentSection.astro) combines `Container` and `SectionHeader` and leaves the layout of the body to each section.

| Element | Standard |
| --- | --- |
| Section title | 14 px, semibold, uppercase, with wide tracking and the [app color](DESIGN_TOKENS.md#page-colors). |
| Section heading | 30 px below 640 px and 36 px from 640 px. Use semibold, tight leading and `#43464C` on light surfaces. Give the heading the full container width above any columns. |
| Heading wrap | Aim for one line on desktop and at most two on phones. Use concise wording and allow natural reflow at narrow widths and when zoomed. |
| Spacing | Keep 16 px between the small title and H2. Begin the section body 24 px below the header on phones and 32 px from 640 px. Use 40 px top and bottom padding on phones and 64 px from 640 px. |
| Container | Use the centered shared container at up to 1280 px wide, with 16 px side gutters below 640 px, 24 px from 640 px and 32 px from 1024 px. |
| Body | Keep cards, illustrations, tables and disclosures below the header. Each section uses the responsive layout suited to its content. |

Keep each submenu to five entries or fewer. A link to an individual section uses its section title. A group link uses a broader label and opens the first section in the group. EAM uses four group links. Keep individual section titles, anchors, and page order, including the QR walkthrough anchor within Asset lifecycle.

EAM and FSM topic pages use the same section label in the app submenu, the “On this page” index, and the section header. The EAM and FSM indexes and the EMS Feature index use the product menu's color-only hover and keyboard-focus treatment with a visible focus outline. Allow descriptive headings to wrap at narrow widths.

FAQs use the content section style. The closing enquiry uses the shared dark panel with a white heading, copy and buttons beside the image on desktop, and above it on mobile. On the EAM overview, FAQs and the enquiry panel are available in the page flow and through their direct anchors.

Review heading wrap at 320 and 390 px on phones and 1024 and 1130 px on desktop. Check that section jumps clear the sticky headers and keyboard focus stays visible.

---

## Codex Implementation Rules

When generating UI, Codex must:

- use existing design tokens
- reuse existing components
- avoid introducing new colors casually
- avoid inventing one-off shadows, radius, or spacing values
- maintain consistency across pages

Before creating a new style pattern, Codex should ask:
- does a reusable component already exist?
- does this follow the established system?
- can this be solved with an existing variant?

---

## Quality Checklist

Before approving a page, check:

### Visual Consistency
- Are colors consistent?
- Are shadows consistent?
- Are radii consistent?
- Are headings consistent?
- Are buttons consistent?

### Component Consistency
- Are cards from the same family?
- Are forms standardized?
- Are tables aligned with the system?

### Interaction Consistency

- Hover a text link and a disclosure, then reach each with Tab. Check pure `#E1511B` label text and a visible keyboard outline. Check for underlines and bottom-edge accents in both states. Check the orange border on linked cards and the exact purple and orange states on the Procitec logo links.
- Open the header and product menus with the pointer and keyboard. On desktop, hover a product menu link and move into its dropdown. Check pointer exit and Escape, chevron activation, and visible focus indicators. Tab to a submenu link, then hover the other navigation bar and check that the focused link stays visible. At phone widths, open the menu and its chevrons by tap. Check the `#E1511B` label color on menu links and in-page product section indexes.
- Verify a visible keyboard focus outline on links and buttons.
- Compare product buttons at rest, on hover and on keyboard focus. Verify the product fill and white foreground on resting primary buttons, then verify green fill, white text and white icons on every button variant in both interaction states.

### Layout Consistency
- Are containers aligned?
- Is spacing rhythm maintained?
- Are section patterns repeatable?

---

## Recommended Process

### Step 1
Build the design system first:
- tokens
- button
- card
- input
- section header
- container

### Step 2
Refactor homepage to use only system components

### Step 3
Build all future pages using these primitives

### Step 4
Audit every page for inconsistency

---

## Final Principle

Consistency builds trust.

A standardized interface helps the product website feel

- more premium
- more reliable
- easier to use
- easier to scale

If every button, card, table, form, and section speaks the same design language,
the entire website will feel intentional and professional.
