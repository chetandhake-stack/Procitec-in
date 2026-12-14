# MOBILE_HOMEPAGE_LAYOUT.md

## Purpose
The local corporate homepage at `/` places the tagline and full-width headline at the top of the hero. The capability highlights, supporting copy, “Explore applications” and “Discuss your project” actions, and plant image are centred in the remaining space. The actions sit above the image on phones. The content and image stack in portrait or below 64rem and sit side by side in wider landscape viewports. The hero can grow beyond the first screen on short viewports so the content remains scrollable. The 44 px hamburger button opens the scrollable mobile menu. Escape closes it and restores focus. The Contact page provides 44 px tap targets for the corporate email and phone links. On a 320 × 568 screen, the EAM hero keeps Open EAM visible and the EMS hero keeps Request a Demo visible. The product-platform layout below applies to `/apps/`.

The plant image is cropped to 5:4 on portrait phones and 4:3 on portrait tablets and wide landscape screens. In other landscape viewports it stays 3:2.

Only the hero fills the viewport below the sticky header. The remaining sections share the same content gutters but size to their content with standard vertical padding. All homepage sections use native scrolling without snapping or custom gesture handling.

The [Engineering Connected Intelligence workflow](src/components/sections/home/ConnectedIntelligenceWorkflow.astro) sits on white between the hero and the application cards. Centre the single card with 24 px above and below it on phones and 32 px from 768 px. The homepage enables [one-time autoplay](UI_STANDARDIZATION_SYSTEM.md#shared-illustrative-animation-style) in place when the entire card fits below the sticky header. Visitors can also press Play or Replay to align the card 8 px below the header before the animation begins.

Goal:
- Fast understanding
- Clear structure
- High conversion
- Minimal friction

---

## Layout Overview (Top to Bottom)

### 1. Header (Sticky)

- Logo (left)
- Hamburger menu (right)

Rules:
- Keep height small
- Ensure easy thumb reach

---

### 2. Directory Hero

At every width, the full-width factory image appears first and keeps its native aspect ratio. The directory headline sits directly below the image. The EAM, FSM, EMS and DashFlow workflow summaries follow in image order, stacking on phones. Each workflow heading links to its application page.

---

### 3. Applications Section

Structure:
- Vertical cards

Each card:
- Title (EAM / EMS)
- Short description
- Key benefit
- CTA button

Rules:
- One card per row
- Large touch targets

---

### 4. Problem → Solution Section

Structure:

Problem:
Short, relatable issue

Solution:
How Procitec solves it

Outcome:
Clear benefit

Rules:
- Keep text short
- Use spacing

---

### 5. How It Works

Steps (vertical list):

1. Connect assets  
2. Monitor data  
3. Analyze insights  
4. Take action  

Rules:
- Use simple icons if needed
- Keep steps concise

---

### 6. Credibility Section

Include:
- Industries served
- Use cases
- Key strengths

Rules:
- Bullet points preferred
- Avoid long paragraphs

---

### 7. CTA Section

Strong action:

[ Open EAM ]  
[ Book Demo ]

Rules:
- Full-width buttons
- High contrast

---

### 8. Footer

Include:
- Navigation links
- Contact info
- Minimal text

---

## Mobile Design Rules

### Layout
- Single column
- Clear spacing between sections

### Typography
- Large readable text
- Strong hierarchy

### Buttons
- Full width or large size
- Minimum height ~44px

### Spacing
- Use padding generously
- Avoid cramped layouts

---

## Performance Rules

- Fast loading
- Optimize images
- Avoid heavy JS

---

## Codex Implementation Rules

When building:

- Use Tailwind responsive classes
- Start with mobile layout first
- Then enhance for desktop

Do NOT:
- Design desktop first
- Add unnecessary UI elements

---

## Final Principle

Mobile homepage must feel like:

- fast
- clear
- actionable

User should:
- understand instantly
- take action quickly
