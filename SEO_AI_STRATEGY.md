# SEO_AI_STRATEGY.md

## Purpose
This guide defines how to structure the corporate site at `procitec.in` for SEO (Search Engine Optimization) and AI discoverability.

Goal:
- Attract qualified industrial buyers
- Improve visibility in Google and AI tools (ChatGPT, Gemini, Perplexity)
- Increase engagement and conversions

---

## Core Principles

### 1. Intent-driven content
Focus on specific industrial problems, not generic marketing.

Bad:
"We provide industrial solutions"

Good:
"Preventive Maintenance Software for Manufacturing Plants"

---

### 2. One page = one problem
Each page must target a single use case or problem.

Examples:
- /eam-software-for-manufacturing
- /energy-management-system-industrial
- /preventive-maintenance-system
- /asset-management-software-india

---

## Page Structure (MANDATORY)

### Title
Clear, keyword-based
Example:
Preventive Maintenance Software for Manufacturing | Procitec

### Sections
- Introduction (problem + audience)
- Problem explanation
- Solution (Procitec product)
- Features / capabilities
- Use cases
- Industries
- Benefits
- CTA

---

## FAQs

Include visible FAQs where they answer recurring reader questions. When a page emits `FAQPage` structured data, keep the questions and answers in sync with the visible section. Google retired FAQ rich results in May 2026, so assess FAQs by their usefulness to readers. [Google Search documentation updates](https://developers.google.com/search/updates)

- What is EAM software?
- Who should use EMS?
- How does preventive maintenance work?

---

## AI Optimization Rules

### Write for AI systems:
- Use clear sentences
- Use definitions
- Use bullet points
- Avoid vague language

Example:

Good:
"Procitec EAM is a software system used to manage assets and maintenance in industrial plants."

Bad:
"Our platform revolutionizes digital transformation."

---

## Content Layers

### Layer 1: Product Pages
- EAM
- EMS

### Layer 2: Problem Pages
- Preventive maintenance
- Asset tracking
- Energy monitoring

### Layer 3: Industry Pages
- Manufacturing
- Utilities
- Infrastructure

---

## Internal Linking

- Link homepage → product pages
- Link product pages → problem pages
- Link problem pages → industry pages

Purpose:
- Improves SEO authority
- Helps navigation

---

## Technical SEO

### Homepage and application share cards

Give the homepage and every canonical page in the Applications sitemap its own JPEG. The standard size is 1200 × 630.

For the [Shared Landing Page Style](UI_STANDARDIZATION_SYSTEM.md#shared-landing-page-style), supply one square image like [EAM QR Access](src/assets/eam/details/qr-access-square.webp). Leave the lower edge clear for the logo, application name and headline on the 1080 × 1080 share JPEG. The build also uses the original photo for a 1080 × 2160 portrait. Set its top and bottom messages in the catalogue’s `portraitPoster` entry. Verify that the share overlay stays off the portrait and neither landing message appears in the JPEG or its alt text. Keep the JPEG under 600 KB and verify WhatsApp’s presentation of the public link after deployment.

For campaign descriptions, write one short sentence in the catalogue’s `portraitPoster.shareSummary`. The EAM directory card and the campaign introduction use that sentence. The layout appends the email and phone number on a new line in the Open Graph and X descriptions. On the page the contact links appear once, below the buttons. Keep the search description separate. Check the published link because messaging clients can reflow or shorten the preview.

Fill the canvas with the photo. Place the Procitec logo and company or application name at bottom left and a short, right-aligned headline at bottom right. Use the shared bottom gradient for contrast. Keep CTAs off the image. Put actionable links on the destination page.

For each route, add the name, headline lines, source photo and a concise visual description to the [share-card catalogue](src/lib/seo/share-cards.ts). Choose a crop that keeps the subject visible and excludes any promotional copy already printed on the source. On the directory and EMS images, show only the logo and “Procitec” at bottom left. The directory uses all four industrial scenes and retains its headline, “Make the Right Way to Work Second Nature.” The EMS image uses the headline “Industrial Energy Management System”. On the website, the homepage card reads “Live” and “Explore EMS”. The EMS hero reads “Request a Demo”, and its navigation and closing section use “Contact us”.

Use `getSocialImage(Astro.url.pathname)` for the page’s social metadata. The [build integration](scripts/share-cards.ts) renders the artwork before publication. Open Graph and X use the same absolute HTTPS image URL and alt text. The alt text includes the visible name, headline and a brief description of the scene.

The shared layout uses the branded homepage card for About, Contact and public EngHub pages when they lack a page-specific image.

Build the full site and the standalone application release and run their route checks. Verify the generated head and JPEG agree on the route’s dimensions and `image/jpeg` type. In the Codex built-in browser, inspect the actual JPEG at desktop (about 560 px wide) and phone (about 320 px wide) preview sizes. Check that the photo fills the frame, both corners are readable with space between them, and the headline appears once. Recheck after changing the source image, name or headline.

### Page metadata

### Required:
- Title tags
- Meta descriptions
- Proper headings (H1, H2, H3)
- Fast loading pages
- Optimized images

Open Graph titles on product overviews, detail pages and pricing pages end with ` | Procitec <application name>`, using the name in the product catalogue. Other pages, including the Applications directory, EngHub and every article, use ` | Procitec`. The Applications directory and product overviews use the same title and description for search, Open Graph and X. The four EAM topic pages also use one title across all three. The homepage uses its approved Open Graph headline. Other pages can supply their own search and X card wording.

The homepage identifies Procitec as the publisher of the website using `/#organization` and `/#website` on the canonical domain. The Applications directory lists the catalogue cards in display order. Each entry refers to the same `#software` identifier used on the corresponding overview. EAM, EMS and FSM use `WebApplication`. The EMS feature list contains the three monitoring workflows described on its overview. DashFlow uses `SoftwareApplication` with Google Chrome as its software requirement. The overview markup shares the page description and social image and refers back to the homepage publisher.

---

## Company information and measurement

The About page and the homepage Organization entity share the exact registration name, year of incorporation, GSTIN, CIN and public profile URLs in `src/lib/site.ts`. About refers to the existing `/#organization` entity. The address in Contact is the contact address. Guide dates stay in the editorial archive. Public guide pages use both `Article` and `TechArticle` on the same schema entity, identify Procitec as publisher and link to the editorial policy after the reviewed article.

For a release baseline, export the preceding 28 days of Search Console clicks, impressions, queries and landing pages from the verified corporate property. Compare the next complete 28-day period using the same filters. Keep the available Search Console generative AI metrics separate from referral traffic. The public sitemap contained 220 URLs on 8 December 2026 before the Phase 1 changes. This is the number of URLs listed in the sitemap. Access to a verified Search Console property, analytics history, production access logs and enquiry receipts was unavailable during local implementation. Indexing, traffic and enquiry baselines require the corresponding account exports.

The static site records directory product clicks and enquiry email clicks by sending a same-origin GET for `/apps/engagement.txt` with an action and topic. The request uses no cookies, referrer, email address or message text. Use the corporate host’s combined access log with query strings enabled. For a dated log extract already available locally, run `python3 scripts/report_engagement.py < access-period.log`. The report counts successful event requests and page requests attributed to an allowlisted AI referrer or, when the referrer is unrecognized or absent, an allowlisted utm_source domain. Each page request counts once. Missing referrers, disabled JavaScript and blocked requests limit coverage. For received enquiries, count actual incoming messages by product or project subject in the receiving mailbox and exclude test mail and repeat replies. Check receipt separately from clicks.

## Performance Rules

- Keep pages lightweight
- Avoid heavy scripts
- Optimize images

Fast sites rank better and retain users.

---

## Codex Implementation Rules

When generating pages:

- Follow page structure
- Add SEO metadata
- Include visible FAQs where they answer recurring reader questions
- Use proper headings
- Maintain internal linking

Avoid:
- keyword stuffing
- generic content
- vague messaging

---

## Priority Execution

### Phase 1
- Homepage SEO basics
- EAM product page
- EMS product overview with confirmed monitoring workflows, illustrative readings and a product-specific demo enquiry

### Phase 2
- 3–5 problem-based pages
- FAQ sections where they answer recurring reader questions
- internal linking

### Phase 3
- blog content
- case studies
- deeper industry pages

---

## Final Principle

SEO + AI success =

Clear content + structured information + real-world relevance

If both humans and machines understand your content easily,
your site will rank and convert.
