# Procitec.in portal

## Website implementation

Astro builds the corporate portal at the domain root using TypeScript, Tailwind 4 through Vite and build-time image optimization. The shared header has a mobile menu. Each calculator loads its script on its own tool page. Hostinger Nginx serves the static corporate site. The Contact page directs enquiries to Procitec by email. Application subdomains have independent hosting and release cycles.

`src/pages/index.astro` contains the corporate homepage. `src/pages/[section].astro` renders About from `src/lib/content/portal.ts`. The corporate Contact page handles corporate and application enquiries. The shared header and footer logos link to the corporate homepage. The shared menu groups pages under Applications and EngHub. Each parent name opens its directory. The adjacent arrow toggles the submenu on desktop and mobile, and hovering over the parent link opens it on desktop. The EngHub submenu, directory cards and corporate footer link to Guides, Tools, Insights and Resources. The static Insights and Resources pages use the selections in `src/lib/content/enghub.ts` and read article titles and descriptions from the published Guides catalogue. The application directory and EAM page both offer Open EAM in the hero.

`src/pages/apps/index.astro` contains the application directory. The EAM and FSM comparison follows the product cards at `/apps/#ecosystem`. The former `/apps/fsm/#ecosystem` bookmark opens that section. `src/pages/apps/[slug].astro` builds flat product URLs from `src/lib/content/catalogue.ts`, including `/apps/eam/`. The catalogue supplies product cards, statuses, CTAs and product sitemap entries. The directory links to the four application pages, whose enquiry CTAs point to corporate Contact or email.

The EAM overview at `/apps/eam/` follows CNC-01 from its QR tag to a completed job. Immediately after the walkthrough, “Explore Procitec EAM” pairs one CNC-01 production-cell illustration with the four topic buttons. The hero’s “Explore EAM features” link jumps to this section. The shared layout places the [product navigation](src/components/layout/ProductNavigation.astro) between the site header and main content on the overview, four topic pages and Pricing. Its page order comes from `eamNavigation`; each topic’s section list also supplies its “On this page” links. Each static topic page uses `EamTopicLayout.astro`, has contextual actions, links back to the overview and across to the other three topics, and publishes the same FAQ answers in HTML and structured data. The hero and closing section offer Open EAM and Request an EAM demo. The [content and artwork record](docs/eam/coverage.md) maps the two supplied briefs to their pages and identifies product evidence and illustrative data.

EAM and FSM share a [pricing layout](src/components/layout/ProductPricingPage.astro). Each product has its own [annual plan and add-on rates](src/lib/content/pricing.ts), which supply the visible prices, metadata and per-asset equivalent for a 365-day year. At `/apps/fsm/pricing/`, the headline shows the daily price per asset in rupees, based on the full annual asset allowance. The plan lists a site allowance shared across all included customers. FSM add-ons are priced per additional asset and per additional 5 GB of storage. The page also includes installed-equipment examples and FSM pricing enquiry links for email and WhatsApp. Both pricing pages use the [same hero](src/components/sections/products/ProductPricingHero.astro). Each shows its daily per-asset price above six product-specific messages that rotate every three seconds. The first message stays visible with reduced motion or JavaScript disabled. Beside the headline on desktop and below the messages on smaller screens, `EamLoginSequence.astro` embeds the EAM login page’s three-icon sequence, with its mobile geometry and four-second loop. EAM shows a wrench in the center circle. On FSM, the [Support Sprint icon](src/assets/fsm/support-sprint.svg) turns green while the orange pulse crosses the center circle, then returns to dark blue. It stays dark blue in reduced-motion mode. As the orange line reaches the final circle, the checkmark grows by 30% for half a second and turns green on FSM or orange on EAM. It returns to dark blue as the loop restarts. Reduced-motion mode shows a static checkmark in the product’s completion color. Its assets are bundled with the pricing page. The pricing card offers an Email us button for the EAM demo email and a WhatsApp button for chat enquiries. Both pricing pages appear in the portal and application sitemaps.

CI archives the full portal from `dist/` as `procitec-portal-<commit SHA>-<run attempt>`. It separately builds and checks `build/apps-release/apps/` for the `procitec-apps-<commit SHA>-<run attempt>` artifact, whose root has the application index, error document and sitemap. The application-only variant omits EngHub from the shared menu and footer and sends application enquiries directly to the contact email. Its Home, About and Contact links lead to the corporate site. Generated assets use `/apps/_astro/` and existing public files use `/apps/icons/`, `/apps/images/` and the original DashFlow image paths. The root sitemap covers the portal and applications. The application sitemap remains at `/apps/sitemap.xml`.

Engineering Guides uses `/enghub/guides/` for the index and `/enghub/guides/{slug}/` for articles. New guides are Markdown (`.md`) or MDX (`.mdx`) entries in `src/content/knowledge/`. Both formats use the frontmatter schema in `src/content.config.ts` and share the same article template. Use MDX when an article needs Astro components, and use a distinct filename stem for each article. Each collection entry declares a Category, can supply Tag labels in `tags`, and links a related tool or application. The published guide list combines the collection with the approved entries in the editorial catalogue. Each approved article shares its Markdown and illustrations with its Proposed edition. The index, article routes and sitemap read the same published list. The static build emits only the referenced guide illustrations under `/media/figures/`. Guides home shows the 46 Tags selected in `src/lib/content/guide-home-tags.json` in alphabetical order. Each Tag is an original WordPress label. Its visible count and font size come from the number of published articles carrying it. A second cloud lists all parent Categories with their published article counts. Tags link to `/enghub/guides/tags/original/{slug}/`. Imported articles take their Tag assignments from the archived `source.tags`. The same results template serves Tags, parent Categories at `/enghub/guides/categories/{category}/` and multi-article subcategories at `/enghub/guides/categories/{category}/{subcategory}/`. A middle dot separates a parent and subcategory in the Category field. Former Topic paths and saved `/guides/?tag=<slug>` bookmarks use the destinations in `src/lib/content/legacy-guide-topics.json`. The former Topics directory opens the Categories section on Guides home.

Engineering Tools uses `/enghub/tools/` for its directory and one static page per tool. The tool catalogue in `src/lib/content/tools.ts` supplies the directory cards and sitemap entries. The directory offers energy consumption, shift energy comparison, electricity cost estimation, peak demand, and compressed air leak cost estimation. The calculator at `/enghub/tools/energy-consumption-calculator/` uses average real power and the matching interval duration. Related guides link directly to the relevant tool. Case studies belong on the relevant application page.

The local preview sends a single HTTP 301 from each former public `/guides/`, `/tools/` and `/knowledge/` URL to its EngHub destination. It also normalizes repeated slashes on EngHub resource pages. The static build includes HTML redirect pages for the former URLs. The legacy Guides directory reads saved tag queries in the browser, preserves other URL parameters and offers the directory as a fallback when JavaScript is disabled. The sitemap and public links use the canonical EngHub paths.

The directory and each product publish a breadcrumb trail from Home through Applications. The preview resolves directory pages from the current `dist/` output on each request, so a completed rebuild can add or remove routes while the preview stays running. The preview serves the corporate 404 for missing portal URLs and the application 404 for missing URLs under `/apps/`. The latter uses the shared header, serves its assets from the application mount and links back to the application directory.

The field service product page at `/apps/fsm/` replaces Installed Base Manager at `/apps/ibm/`. The sticky product menu uses the section links in `fsmNavigation` for the overview and includes a direct link to FSM Pricing after FAQ. It tracks the section in view as visitors scroll or follow a fragment link. Navigation, directory cards and both sitemaps use the FSM route. The static build supplies an HTML redirect for the old page. The preview and the standalone application mount redirect both spellings of the old IBM URL to FSM when the FSM release is active. When a standalone mount rollback restores an IBM-only release, its Nginx configuration serves the restored IBM page at both the IBM and FSM URLs so visitors with cached redirects still reach the product. Former application Platform, Support and Contact URLs redirect to the directory or corporate Contact.

The FSM page follows the [field service brief](https://chatgpt.com/s/t_6b129386fb7881919219fb67b3f2ad80). It displays 25 AI-generated photographs and an original installed-base diagram inline. A second, static diagram below Platform Highlights connects service roles to customer equipment through FSM. It flows horizontally on desktop and vertically on mobile. Astro builds responsive photographs from local files. The [image sources and prompts](src/assets/fsm/README.md) document the approved hero and the supporting scenes. The product catalogue and page share the features, FAQ and demo destination. The page uses the preferred headline and completes the six unanswered FAQ entries from the supplied product scope. The service reporting copy asks buyers who need on-device signature capture to confirm availability for their workflow.

The generated `robots.txt` points to the full portal sitemap.

The local Vite preview serves the pending Editorial review queue and its Original and Proposed comparisons under `/guides/review/`. A separate Astro build reuses the guide and EAM layouts outside the production artifact. Decisions are local records keyed by subject and content revision. The [editorial workflow](docs/editorial-pilot/README.md) documents approval and verified deployment.

## Hostinger corporate deployment

GitHub Actions runs checks on a push and uploads the full contents of `dist/` as `procitec-portal-<commit SHA>-<run attempt>`. The operator activates that artifact separately. The VPS serves the directory targeted by `/var/www/procitec-in/current`. Each version lives under `/var/www/procitec-in/releases/`. The separate `procitec-apps` artifact contains only the application mount.

### Prepare and verify a release

Run each command separately and verify its result before continuing.

1. On the workstation, download the **procitec-portal** artifact from the successful run for the intended commit. Extract it into an empty directory named `portal-artifact`. Verify that `index.html`, `apps/index.html`, `enghub/index.html`, `contact/index.html`, `sitemap.xml`, `404.html` and `apps/404.html` are directly under that directory at those paths.
2. In both the workstation and VPS shells, set `release_id='portal-<commit SHA>-<run attempt>'` using the actual SHA and run attempt. On the VPS, run `readlink -e /var/www/procitec-in/current` and record the full path of the active release for rollback.
3. On the VPS as `procitecvps`, create a fresh directory with `mkdir -m 0755 "/var/www/procitec-in/releases/$release_id"`. If it already exists, inspect it before resuming an interrupted upload. Upload only to an inactive release directory.
4. From the workstation, with `portal-artifact/` in the current directory, upload its contents:

   ```sh
   rsync -rt portal-artifact/ "procitecvps@147.93.27.88:/var/www/procitec-in/releases/$release_id/"
   ```

5. From the workstation, compare the uploaded files with the extracted artifact. The dry run below compares checksums and reports extra destination files. Expect a successful exit with no listed differences before activation.

   ```sh
   rsync -rcni --delete portal-artifact/ "procitecvps@147.93.27.88:/var/www/procitec-in/releases/$release_id/"
   ```

### Activate, verify and roll back

On the VPS, prepare a sibling symlink for the verified release. Coordinate switches with other operators so the recorded rollback target stays valid.

```sh
sudo ln -sT "/var/www/procitec-in/releases/$release_id" "/var/www/procitec-in/next-$release_id"
```

Activate it with a single rename on the same filesystem.

```sh
sudo mv -Tf "/var/www/procitec-in/next-$release_id" /var/www/procitec-in/current
```

Confirm the active target with `readlink -e /var/www/procitec-in/current`. A content-only switch takes effect through this symlink. Verify the changed page, its assets and the following public responses:

| Request | Expected response |
| --- | --- |
| HTTPS on `procitec.in` for `/`, `/apps/`, `/enghub/`, `/contact/` and `/sitemap.xml` | 200 from the corporate release |
| HTTP on either corporate name or HTTPS on `www.procitec.in` for `/apps/?check=1` | 301 to `https://procitec.in/apps/?check=1` |
| A missing path on the corporate site and another under `/apps/` | 404 with the corresponding error page |
| HTTP and HTTPS on `procitec.io` and `www.procitec.io`, including a deep path with a query | 301 directly to exactly `https://procitec.in/apps/` |
| `https://eam.procitec.io/` and a known tenant hostname | The existing EAM response on its own hostname |

For rollback, set `release_id` to the directory name of the **recorded previous release**. Confirm that its full directory still exists, then repeat the symlink creation, atomic rename and verification above. Keep the previous release intact during deployment.

### DNS, Nginx and certificates

GoDaddy points the corporate apex to `147.93.27.88` and aliases `www` to the apex. Content releases use the existing DNS and TLS setup. The `.in` certificate covers both names and renews with HTTP-01 using `/var/www/letsencrypt`. Keep the HTTP challenge location reachable on both names. The `.io` certificate uses the Certbot Nginx authenticator.

The [website redirect](ops/nginx/legacy-locations.conf) belongs in the HTTP and HTTPS server blocks for the exact names `procitec.io` and `www.procitec.io`. Its catch-all replaces the old website handlers. Remove any server-level redirect that would run before the location. Keep `eam.procitec.io` and `*.eam.procitec.io` on their existing virtual hosts. For an Nginx configuration change, run `sudo nginx -t` first. After it succeeds, run `sudo systemctl reload nginx` and verify the responses above.

### Standalone application mount rehearsal

The [standalone Nginx example](ops/nginx/apps-location.conf) and its rollback test exercise the separate applications-only artifact. The shared asset directory below belongs to that mount.

Nginx serves `/apps/_astro/` from `/var/www/procitec-apps/shared/_astro/` independently of `current`. Create this shared directory before the initial release. For every application release, run `rsync -rt --ignore-existing "$release/_astro/" "$shared/_astro/"`, where `release` contains the application index and `shared` is `/var/www/procitec-apps/shared`. Require a successful copy and verify each release file by relative path and SHA-256 before activation.

```bash
set -o pipefail
(cd "$release/_astro" && find . -type f -exec sha256sum {} +) |
  (cd "$shared/_astro" && sha256sum -c -)
```

Keep the shared directory append-only during release and rollback. Retain assets while any retained release references them and for at least the one-year cache lifetime after their last active release.

To rehearse locally, run `python3 scripts/check_rollback.py <previous-dist> build/apps-release/apps` with Nginx, rsync and sha256sum available. Supply builds whose EAM stylesheets have different fingerprints. The rehearsal checks both builds’ HTML and retained assets, the fixed redirect on both retired website hosts and its destination, and the FSM URL across activation and rollback. It starts a temporary Nginx instance and uses local stubs for corporate destinations. The EAM virtual hosts are represented by independent test responses.
