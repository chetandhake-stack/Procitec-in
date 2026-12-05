# DESIGN_TOKENS.md

## Purpose
Provide a concrete, implementation-ready design token system for Procitec.io.

Use these tokens consistently across all components.
Do NOT introduce arbitrary values outside this system.

---

## Color Tokens

### Page colors

| Scope | Primary color | Filled button on hover |
| --- | --- | --- |
| Home, About and Contact pages, plus header and footer branding | `#8B3DFF` | `#7a2fe0` |
| EAM application pages, including pricing | `#1a73e8` | `#185abc` |
| EAM pricing card’s Email us and WhatsApp buttons | `#90CAF9` | EAM blue `#1A73E8` with white text and icons |
| EMS application pages | `#BD0084` | `#99006B` |
| FSM application pages | `#0084bd` | `#2195c7` |
| DashFlow application pages | `#66D1FF` | `#38BDF8` |
| Other pages without a dedicated palette | Slate `#475569` | Dark slate `#0f172a` |

On the Applications directory (`/apps/`), pair the green uppercase labels “Procitec Applications” and “Applications” (`text-directory-title`, `#287500`) with dark slate headlines (`text-text-primary`, `#0F172A`). The standalone “Why this platform works” heading uses directory green. Use each product’s theme on its directory card and on standalone actions for that product, such as **Open EAM**. Card top borders and primary button fills use the product’s primary color. The “Features & Benefits” heading uses 1rem semibold type (`text-base font-semibold`) and the same text color as the product name (`text-primary-ink`).

Text links in page content and the footer use the darker orange text token `#b84115` on hover. Buttons use their variant’s hover treatment. Filled FSM buttons use dark labels, and small blue text on light surfaces uses `#006f9f` for contrast. Preserve the [EngHub palette](#enghub-and-its-subpages) when updating shared or application colors.

EMS uses white labels on filled buttons and magenta for text links and small icons on light surfaces. DashFlow uses navy `#0F172A` labels on sky-blue buttons and deep blue `#006B8F` for text links, small icons and thin chart lines on light surfaces.

### Neutrals
--color-background: #ffffff;
--color-surface: #f8fafc;
--color-muted-surface: #f1f5f9;

--color-text-primary: #0f172a;
--color-text-secondary: #475569;
--color-text-muted: #64748b;

--color-border: #e2e8f0;
--color-border-strong: #cbd5f5;

### EngHub and its subpages

Preserve the existing colors throughout `/enghub/` on desktop and mobile. The resource palette covers the EngHub landing page, the Guides directory, articles, category and subcategory listings, original tag listings, the Tools directory, individual calculators, and the Insights and Resources landing pages. Engineering article previews also use this palette.

| Role | Color |
| --- | --- |
| Page, section, article and card titles | `#43464C` |
| Summaries, Tags, Categories, captions and helper text | `#70757A` |
| Article body, tables, worked examples, calculator inputs and results | `#212121` |
| Page background, cards and input fields | `#FFFFFF` |
| Calculator panels, table headers and callout surfaces | `#FDFDFD` |
| Muted surfaces and tag badges | `#FCFCFC` |
| Standard dividers and borders | `#DEDEDE` |
| Strong borders, including input borders | `#B4B4B4` |
| Link, enabled button and summary text on hover or keyboard focus | `#B84115` |
| Keyboard-focus outline | `#43464C` |

The shared layout scopes the resource colors to the main content through `data-resource-theme`. The favicon uses the monochrome mark. The header and footer retain their shared branding and navigation states. The EngHub menu panel uses `#FCFCFC` for its background, `#0D0D0D` for labels, `#5D5D5D` for icons and descriptions, and `#E2E2E2` for dividers. The current submenu label uses navigation green `#287500`.

On the EngHub landing page, the directory card titles and borders turn orange on hover or keyboard focus. Calculator launch buttons use a neutral border. Keep backgrounds behind small secondary text at least as light as `#FCFCFC`. The resource interaction styles are defined in [resources.css](src/styles/resources.css).

#### Guides and Tools

The Guides home clouds scale by article count from 0.875rem to a maximum of 1.75rem. Equal counts use the same font size. Cloud links have no underline. Use compact rows on desktop and a 44px minimum touch height for Categories and for Tags on larger touchscreens.

Below 40rem, use Tag links at least 2.75rem wide and 2rem high. Allow rows to grow with larger text. Size Tag labels relative to the most-used Tag and give more frequent Tags heavier type. Show the parenthesized article counts in regular 0.75rem type. Keep the full alphabetical list visible.

### Navigation

The header’s linked Procitec icon and wordmark and the footer’s linked logo use brand purple at rest and orange `#B84115` on hover and keyboard focus. The footer company name also turns orange on hover. These colors apply across the portal. [Shared header and footer](UI_STANDARDIZATION_SYSTEM.md#shared-header-and-footer)

Preserve the existing desktop and mobile header menu colors independently of the page palette. Top-level links use slate at rest and green `#287500` for the active section. Menu labels use orange `#b84115` on hover and keyboard focus. The current submenu label stays green through both states, and descriptions retain their secondary text color.

The EAM and FSM secondary menus use `text-product-navigation-active` (`#287500`) for the current page or section and its name in the compact toggle.

---

## Typography Tokens

--font-family-base: ui-sans-serif, system-ui, -apple-system, sans-serif;

--font-size-xs: 12px;
--font-size-sm: 14px;
--font-size-md: 16px;
--font-size-lg: 18px;
--font-size-xl: 20px;
--font-size-2xl: 24px;
--font-size-3xl: 30px;
--font-size-4xl: 36px;
--font-size-5xl: 48px;

--line-height-tight: 1.2;
--line-height-normal: 1.5;
--line-height-relaxed: 1.7;

--font-weight-normal: 400;
--font-weight-medium: 500;
--font-weight-semibold: 600;
--font-weight-bold: 700;

---

## Spacing Tokens

--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-5: 20px;
--space-6: 24px;
--space-8: 32px;
--space-10: 40px;
--space-12: 48px;
--space-16: 64px;
--space-20: 80px;

---

## Radius Tokens

--radius-sm: 6px;
--radius-md: 10px;
--radius-lg: 16px;

---

## Shadow Tokens

--shadow-soft: 0 1px 3px rgba(0,0,0,0.06);
--shadow-medium: 0 4px 10px rgba(0,0,0,0.08);
--shadow-elevated: 0 10px 25px rgba(0,0,0,0.12);

---

## Button Tokens

### Sizes
--button-height-sm: 32px;
--button-height-md: 40px;
--button-height-lg: 48px;

--button-padding-x: 16px;

### Variants

Primary:
- background: var(--color-primary)
- color: var(--color-primary-foreground)

Secondary:
- background: transparent
- border: 1px solid var(--color-border)

---

## Container Tokens

--container-sm: 640px;
--container-md: 768px;
--container-lg: 1024px;
--container-xl: 1280px;

---

## Z-index Tokens

--z-header: 50;
--z-modal: 100;
--z-dropdown: 60;

---

## Motion Tokens

--transition-fast: 150ms ease;
--transition-normal: 250ms ease;

---

## Implementation Rules

- Map these tokens into Tailwind config (theme.extend)
- Or use CSS variables in globals.css
- Do NOT hardcode values in components
- Always use tokens

---

## Final Principle

Tokens = consistency

If tokens are followed strictly:
- UI becomes predictable
- Design becomes scalable
- Codex output becomes clean
