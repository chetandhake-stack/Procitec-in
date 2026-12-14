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

Portal pages use the homepage header and footer, including application pricing, EngHub articles and tools, and both 404 pages. The [shared layout](src/layouts/Layout.astro) renders each component once, outside the themed main content. [Campaign landing pages](#shared-landing-page-style) are the exception. Make site-wide changes in the shared components and maintain menu labels, order and destinations in the [navigation definitions](src/lib/navigation.ts).

**Header.** The sticky header links the Procitec logo and wordmark to Home. On desktop, Applications and EngHub open their directories, and their adjacent arrow buttons toggle the submenus. Below 48rem, the Menu button exposes the same navigation. The EngHub submenu has four icon rows with descriptions and dividers in a 20rem desktop panel. The current page or section is identified by `aria-current`. In the applications-only build, the header and footer omit EngHub and application demo links open a prefilled email. Apply the [shared navigation colors](DESIGN_TOKENS.md#navigation) on every page. [Header component](src/components/layout/Header.astro)

**Product navigation.** The EAM, EMS, FSM and DashFlow pages share a sticky product menu below the site header. Desktop links align with the right edge of the main navigation. Section jumps clear both bars. The EAM and FSM menus link to the overview, four topic pages and their pricing pages, labelled “EAM Pricing” and “FSM Pricing”. An adjacent chevron toggles the linked page’s section links by click, tap, or keyboard. At 64rem and above, hovering the parent link with a mouse also opens its dropdown. It stays open while the pointer is in the item or dropdown, or while a child link has keyboard focus. Escape dismisses it. Activating the parent link goes to its destination. Each overview tracks its own submenu sections and keeps the page link current. EMS links jump to sections and individual features on the overview. DashFlow links jump to sections on its overview, including “Book a demo” under FAQ. The current page or section uses semibold green text at rest and follows the shared link treatment on hover and keyboard focus. Below 64rem, the button shows the app name in its app color beside a chevron, with the current location on the right. All four landing views use “Overview” at the top and show the active tracked section as visitors scroll. Other pages use their own names. The screen-reader label includes “menu”. The button opens a scrollable vertical list. [Product navigation component](src/components/layout/ProductNavigation.astro)

**Footer.** Place the right-aligned copyright notice above the footer. Place the linked square logo to the left of the contact block and match its height. Keep the company name, email and phone on separate, unbroken lines. Scale the bold company name to the available width. Its text uses corporate purple at rest and `#E1511B` on hover. At tablet widths, use 0.5rem between each contact row. [Footer component](src/components/layout/Footer.astro)

Group Applications, EngHub and Company at the right edge with left-aligned headings and links. Use a 1rem column gap below the small breakpoint and 1.5rem above it. Place the brand and contact block above the navigation on mobile and to its left on desktop.

Both navigation bars use the same dropdown focus boundary. While a submenu link has focus, hover on either bar keeps that submenu in view.

`npm run build` followed by `npm run check:routes` checks the generated header and footer against the homepage on standard routes and both 404 pages, allowing the header’s current-link state to follow the route. Campaign checks verify their absence.

### Shared Landing Page Style

Use [CampaignLandingPage](src/components/layout/CampaignLandingPage.astro) for standalone application marketing campaigns. [EAM QR Access](src/pages/apps/eam/qr-access.astro) is the reference. Application overviews, topic pages and pricing retain their own layouts.

Keep the [portrait frame](src/assets/campaigns/portrait-frame.svg), type hierarchy, spacing and icon treatment consistent. Choose the heading, message or steps, icons, photograph and benefits for each campaign in the [catalogue](src/lib/seo/share-cards.ts). QR Access uses **Scan Sequence** to explain a three-step workflow. A campaign with a single takeaway can use a short supporting line in the same space.

| Element | Standard |
| --- | --- |
| Page | One full-height section on the product’s hero surface. Omit the site header, sticky menus, footer and copyright strip at every width. Keep campaign links out of the navigation menus. |
| Artwork | Show one complete 1080 × 2160 portrait at every width. Keep the 25% / 50% / 25% proportions. Use a subtle grid over navy, white text, cyan outline icons and a fine glow where the photo meets each panel. Match the mobile background at both ends. |
| Top 540 px | Centre a short heading above three labelled circles linked by arrows, or above one short supporting line. In Scan Sequence, keep the labels to one line each and order the actions from left to right. |
| Centre 1080 × 1080 px | Fade the upper and lower edges into the frame. Keep the subject sharp and clear of both transitions. Reserve the logo, application name and headline overlay for the separate [share image](SEO_AI_STRATEGY.md#homepage-and-application-share-cards). |
| Bottom 540 px | Pair four benefit labels with outline icons in two rows and two columns. Keep the fine dividers, use up to two lines per label and leave the lower edge clear for the chevron. |
| Below 640 px | Reserve the first screen for the portrait. Fit it on a dark background without cropping or stretching. A bottom-centred chevron with a 44 px target jumps to the same details as scrolling. Centre the copy and stack both buttons at full width. |
| From 640 px | Centre two equal columns in a 64rem container. Place left-aligned copy and actions on the left and the portrait on the right. Keep the portrait within the viewport with 2rem above and below. Use the shared large radius and soft shadow. |
| Copy | Show the application name from the share title as a small uppercase label in the product colour. Use the headline as the H1 and the first line of the share description as the paragraph. Use the existing heading and secondary text tokens. |
| Actions | Use the large shared buttons. Place “Request a Demo” first and “Explore [application name]” second. Stack below 1024 px and use a wrapping row from 1024 px. Link to the product enquiry destination for the current build and the public product overview. |
| Contact | Below the buttons, show the company email and phone number as separate links with 44 px tap targets. On EAM campaigns, prefill the standard EAM enquiry subject while displaying the email address. Keep the local number visible and use the international number for dialling. Allow the links to wrap on narrow screens. |
| Accessibility | Describe the scene in the image alt text. The layout provides the top and bottom messages as screen-reader text. Give the chevron and contact links descriptive names and keep keyboard focus visible on all links. |

For each new campaign, follow the [route setup](ARCHITECTURE.md#campaign-landing-pages). Check the complete portrait on short and tall phones, the two-column layout on tablet and desktop, the scroll target, both CTA destinations and both contact links. Verify the [share previews](SEO_AI_STRATEGY.md#homepage-and-application-share-cards) separately.

### EAM Landing Pages directory

Only the Use Cases page adds a fifth secondary **Landing Pages** button to the related EAM pages row. The [directory](src/pages/apps/eam/applications/landing-pages.astro) keeps the site header, footer and EAM menu with Use Cases as the current location. It includes a direct link back to Use Cases.

Show one card per campaign, with one column on phones, two from 640 px and three from 1024 px. Use a responsive WebP thumbnail of the square share artwork. Load the first thumbnail eagerly and the rest lazily. When there is just one campaign, place its thumbnail beside its details from 640 px. Use the shared primary button for Open Landing Page and secondary buttons for Copy Link and Share on WhatsApp. Confirm successful copies on the button. If the clipboard is blocked, select the public URL for manual copying. Keep the URL available without JavaScript.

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

Use [IllustrativeAnimation](src/components/sections/products/IllustrativeAnimation.astro) for layout, controls, timing and accessibility. Use [IllustrativeBrand](src/components/sections/products/IllustrativeBrand.astro) for the corner symbol and brand transitions. Keep each workflow’s artwork, copy and step durations together.

#### Reference workflows and timing

| Workflow | Before Play | Timed steps | Brand transitions | Total |
| --- | --- | --- | --- | --- |
| [Homepage](src/components/sections/home/ConnectedIntelligenceWorkflow.astro) | Centred Procitec brand | 3 in 12.6 s | Opening and closing | **15.0 s** |
| [EAM switchboard](src/components/sections/products/EamSwitchboardWorkflow.astro) | Asset breakdown | 5 in 14 s | Closing only | **15.2 s** |
| [EAM transformer](src/components/sections/products/EamTransformerInstallation.astro) | Install the transformer | 7 in 18 s | Closing only | **19.2 s** |
| [EMS](src/components/sections/products/ems/EmsWorkflow.astro) | EMS Dashboard preview | 6 in 17 s | Closing only | **18.2 s** |

The build enforces **one to seven steps** and **20 seconds maximum**, including each brand transition. Give each step a positive integer `duration` in milliseconds. Use a non-negative integer for `brandDuration` (default 1,200 ms per transition). Group related actions to stay within these limits. Totals exclude scrolling, the autoplay delay, pauses and the untimed EMS preview. EMS playback starts with “Collect meter readings”.

#### Brand reveal

| Where | Wordmark beside the symbol | Centred line below |
| --- | --- | --- |
| Homepage opening and closing | Procitec | Engineering Connected Intelligence |
| Both EAM closings | Procitec EAM | Enterprise Asset Manager |
| EMS closing | Procitec EMS | Energy Management System |

Use the [site logo and short name](src/lib/site.ts). Keep Procitec purple and the line below dark slate. For products, use `productSlug` to read the abbreviation and full name from the [catalogue](src/lib/content/catalogue.ts). Show EAM in blue and EMS in magenta.

During previews and steps, reserve space beside the caption for the decorative full-color symbol at the top right. Below 768 px, use a 20 px corner symbol and enlarge it to 48 px on product pages or 64 px on the homepage. From 768 px, use 24 px in the corner and 64 px in the centre.

After the final timed step, clear the active step and run the default 1.2-second reveal inside the scene panel. Keep the controls in place.

1. **0–300 ms** — Fade out the scene and caption while the symbol stays in the corner.
2. **300–900 ms** — Enlarge the symbol as it moves to the centre.
3. **900–1,200 ms** — Shift the symbol left to reveal the wordmark beside it, then fade in the line below.

On product pages, keep the completed asset visible throughout the reveal, including above the scene on phones. ELE-001 stays “Back in service”, TRF-01 keeps its QR tag and completion check, and SWB-01 shows “Energy saved”. The EMS data flow indicators continue after playback when motion is allowed.

Hold the closing screen until Replay or step selection. The homepage starts on that same screen and reverses the reveal before Connect. Product workflows start directly with step one.

#### Layout and controls

| Area | Shared standard |
| --- | --- |
| Homepage | Centre one card below the hero and above the application cards. Match the product scene width (three fifths from 768 px, full width below). Put Play after the steps in the row below the artwork. Keep the H2 and live descriptions available to screen readers. |
| Product pages | Use the shared section heading with 4 px between the label and title. From 768 px, place Play beside the heading and split the bordered stage into 40% for the asset on the left and 60% for the scene on the right. Below 768 px, stack the heading, optional description, Play, asset, scene and steps in that order. |
| Asset sizing | From 1024 px, reserve at least 64 px for the asset heading and optional location and use a 420:246 asset SVG box. On phones shorter than 640 px, tighten spacing and limit only the asset illustration height. Keep the active scene and Pause button at full size. |
| Steps | Keep targets at least 44 px high. From 1024 px, show numbers and full titles. Below that, use short labels, allow product steps to wrap and fill the active step with the page color. Below 768 px, the homepage active step stays white with purple text and border. |
| Play and Pause | Use a single icon-only button with a 20 px triangle for Play or Resume and two bars for Pause. Use the [page color](DESIGN_TOKENS.md#page-colors) for Play and Resume, green for Pause. Below 768 px, use a 48 × 48 px white button with matching icon and border. From 768 px, use a 44 × 44 px filled button with a white icon. |

#### Playback and accessibility

- **Autoplay** — All four workflows enable `autoplayOnView`. Start once per page visit, in place, after the entire heading, artwork and controls remain visible below the sticky navigation for 300 ms. Count both product navigation bars and exclude outer section padding. If the workflow cannot fit, wait for Play. Manual Play or step selection cancels pending autoplay.
- **Play and Replay** — Align the homepage card or product heading 8 px below the sticky navigation. Wait for scrolling to finish. On short screens, scroll farther when needed to show the product scene. Keep it visible across step changes unless the viewer scrolls away.
- **Pause and Resume** — Freeze the frame and remaining time, including indicators and brand transitions. Resume in place. A manual pause persists across scrolling and tab changes. Pause automatically when fully offscreen or the tab is hidden. Resume automatically only after an automatic pause, with the full workflow visible and motion allowed. Otherwise keep Resume available.
- **Step selection** — Stop timing and show the selected step’s settled illustration. Selecting the last step directly leaves the illustration visible. The next Play starts from the beginning.
- **Keyboard and screen readers** — Always keep the focused step visible. Show the caption too when both fit. Link controls to the stage with `aria-controls`. Use `aria-current="step"` only for the active step. Update the button name to “Play animation”, “Pause animation” or “Resume animation”. Announce step descriptions and “Animation complete.” through `role="status"`.
- **Reduced motion** — Disable autoplay and automatic resume. Align instantly on Play, show settled artwork for each timed step and switch directly to the closing brand.
- **Without JavaScript** — Keep the initial frame visible, hide Play and disable step controls.

#### Artwork and authoring

Supply `id`, `title`, `stageLabel`, `stepsLabel` and `steps`. Give each step a unique `id` matching the artwork, a `title`, a short `description` and a `duration`.

Use the [shared illustration stylesheet](src/styles/illustrative-animation.css) for consistent neutral surfaces, strokes and text. Show actions and handoffs in the product color, scans and warnings in orange, and completion in green with a check or label. Reveal results after the triggering action. For example, the switchboard arrow and request card appear together after Submit.

**Product workflows** supply `productSlug`, `eyebrow`, `asset` and an optional `preview`. Keep the asset tag consistent. Use `illustrative-art asset-art` and `illustrative-art scene-art` on the SVGs in the `asset` and `scene` slots respectively. Include `shortTitle` and `actor` for every step. Use `status` and `statusTone` for asset warnings and outcomes.

For the **homepage**, supply `tagline` and the [factory illustration](src/components/sections/home/ConnectedIntelligenceArt.astro) in the `scene` slot. Show independent EAM and EMS activities in one factory, with short application labels and no explanatory caption below. Keep the engineer’s feet planted and let the gaze lead the head and shoulders. Times below are relative to each 4.2-second step.

| Step | EAM | EMS |
| --- | --- | --- |
| Connect | Steady the tablet with both hands and scan the robot’s QR code once from 1.4 to 2.6 s. | Collect energy meter readings through the GSM gateway. |
| Monitor | Check the fans and scroll the tablet to review the inspection reminder. | Show the demand peak when both fans start together. |
| Manage | Select, swipe and tap to confirm. Show the inspection check at 2.6 s, then nod and lower the tablet. | Stagger fan starts and show lower peak demand at 1.7 s. |

#### Verification

- Compare each opening frame, step count, duration and closing label with the [route checks](scripts/check_routes.py).
- In the Codex built-in browser, check all four workflows on desktop, tablet, phone and a short phone. Verify both layouts, readable labels, visible focus and unobstructed controls through the reveal.
- Check one-time autoplay, partial visibility, manual Play, offscreen and hidden-tab pause, manual pause during a reveal, Resume, Replay, direct final-step selection and reduced motion. Confirm that each product retains its completed asset.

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
