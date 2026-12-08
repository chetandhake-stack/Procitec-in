# Procitec.in portal

## Website implementation

Astro builds the corporate portal at the domain root using TypeScript, Tailwind 4 through Vite and build-time image optimization. The shared header has a mobile menu. Each calculator loads its script on its own tool page. Hostinger Nginx serves the static corporate site. The Contact page directs enquiries to Procitec by email. Application subdomains have independent hosting and release cycles.

`src/pages/index.astro` contains the corporate homepage. `src/pages/[section].astro` renders About from `src/lib/content/portal.ts`. The corporate Contact page handles corporate and application enquiries. The shared header and footer logos link to the corporate homepage. The shared menu groups pages under Applications and EngHub. Each parent name opens its directory. The adjacent arrow toggles the submenu on desktop and mobile, and hovering over the parent link opens it on desktop. The EngHub submenu, directory cards and corporate footer link to Guides, Tools, Insights and Resources. The static Insights and Resources pages use the selections in `src/lib/content/enghub.ts` and read article titles and descriptions from the published Guides catalogue. The application directory hero links each workflow heading to its product page.

`src/pages/apps/index.astro` contains the application directory. The EAM and FSM comparison follows the product cards at `/apps/#ecosystem`. The former `/apps/fsm/#ecosystem` bookmark opens that section. `src/pages/apps/[slug].astro` builds flat product URLs from `src/lib/content/catalogue.ts`, including `/apps/eam/`. The catalogue supplies product cards, statuses, CTAs and product sitemap entries. The directory links to the four application pages, whose enquiry CTAs point to corporate Contact or email.

The planned EMS overview at `/apps/ems/` presents the [product brief](https://chatgpt.com/s/t_6b154bca53a481918a962bb6b8ca82a3) on one page. Its sticky section menu links to 16 feature sections, applications, the operating workflow, technical tables and the closing enquiry section. The [editorial and artwork reference](docs/ems/editorial-reference.md) preserves the planning material in the repository. Charts and diagrams use illustrative data. The [image library](src/assets/ems/library/README.md) records the 30 original artwork prompts. On desktop the hero pairs its headline and actions with the artwork, with four highlights spanning both columns below. All screen sizes display the same landscape artwork at its original aspect ratio. Demo enquiries follow the existing contact or standalone email route.

The EAM overview at `/apps/eam/` follows CNC-01 from its QR tag to a completed job. Immediately after the walkthrough, “Explore Procitec EAM” pairs one CNC-01 production-cell illustration with the four topic buttons. Open the section list beside “EAM” in the product menu and choose “Explore EAM features” to jump to this section at `/apps/eam/#core-modules`. The shared layout places the [product navigation](src/components/layout/ProductNavigation.astro) between the site header and main content on the overview, four topic pages and Pricing. Its page order comes from `eamNavigation`; each topic’s section list also supplies its “On this page” links. Each static topic page uses `EamTopicLayout.astro`, has contextual actions, links back to the overview and across to the other three topics, and publishes the same FAQ answers in HTML and structured data. Both the hero and the closing section offer “Open EAM”. The demo link is labelled “Request a Demo” in the hero and “Request an EAM demo” in the closing section. The [content and artwork record](docs/eam/coverage.md) maps the two supplied briefs to their pages and identifies product evidence and illustrative data.

EAM and FSM share a [pricing layout](src/components/layout/ProductPricingPage.astro). Each product has its own [annual plan and add-on rates](src/lib/content/pricing.ts), which supply the visible prices, metadata and per-asset equivalent for a 365-day year. At `/apps/fsm/pricing/`, the headline shows the daily price per asset in rupees, based on the full annual asset allowance. The plan lists a site allowance shared across all included customers. FSM add-ons are priced per additional asset and per additional 5 GB of storage. The page also includes installed-equipment examples and FSM pricing enquiry links for email and WhatsApp. Both pricing pages use the [same hero](src/components/sections/products/ProductPricingHero.astro). Each shows its daily per-asset price above six product-specific messages that rotate every three seconds. The first message stays visible with reduced motion or JavaScript disabled. Beside the headline on desktop and below the messages on smaller screens, `EamLoginSequence.astro` embeds the EAM login page’s three-icon sequence, with its mobile geometry and four-second loop. EAM shows a wrench in the center circle. On FSM, the [Support Sprint icon](src/assets/fsm/support-sprint.svg) turns green while the orange pulse crosses the center circle, then returns to FSM teal. It stays teal in reduced-motion mode. As the orange line reaches the final circle, the checkmark grows by 30% for half a second and turns green on FSM or orange on EAM. It returns to the page’s product color as the loop restarts. Reduced-motion mode shows a static checkmark in the product’s completion color. Its assets are bundled with the pricing page. The pricing card offers an Email us button for the EAM demo email and a WhatsApp button for chat enquiries. Both pricing pages appear in the portal and application sitemaps.

CI archives the full portal from `dist/` as `procitec-portal-<commit SHA>-<run attempt>`. It separately builds and checks `build/apps-release/apps/` for the `procitec-apps-<commit SHA>-<run attempt>` artifact, whose root has the application index, error document and sitemap. The application-only variant omits EngHub from the shared menu and footer and sends application enquiries directly to the contact email. Its Home, About and Contact links lead to the corporate site. Generated assets use `/apps/_astro/` and existing public files use `/apps/icons/`, `/apps/images/` and the original DashFlow image paths. The root sitemap covers the portal and applications. The application sitemap remains at `/apps/sitemap.xml`.

Engineering Guides uses `/enghub/guides/` for the index and `/enghub/guides/{slug}/` for articles. New guides are Markdown (`.md`) or MDX (`.mdx`) entries in `src/content/knowledge/`. Both formats use the frontmatter schema in `src/content.config.ts` and share the same article template. Use MDX when an article needs Astro components, and use a distinct filename stem for each article. Each collection entry declares a Category, can supply Tag labels in `tags`, and links a related tool or application. The published guide list combines the collection with the approved entries in the editorial catalogue. Each approved article shares its Markdown and illustrations with its Proposed edition. The index, article routes and sitemap read the same published list. The static build emits only the referenced guide illustrations under `/media/figures/`. Guides home shows the 46 Tags selected in `src/lib/content/guide-home-tags.json` in alphabetical order. Each Tag is an original WordPress label. Its visible count and font size come from the number of published articles carrying it. A second cloud lists all parent Categories with their published article counts. Tags link to `/enghub/guides/tags/original/{slug}/`. Imported articles take their Tag assignments from the archived `source.tags`. The same results template serves Tags, parent Categories at `/enghub/guides/categories/{category}/` and multi-article subcategories at `/enghub/guides/categories/{category}/{subcategory}/`. A middle dot separates a parent and subcategory in the Category field. Former Topic paths and saved `/guides/?tag=<slug>` bookmarks use the destinations in `src/lib/content/legacy-guide-topics.json`. The former Topics directory opens the Categories section on Guides home.

Engineering Tools uses `/enghub/tools/` for its directory and one static page per tool. The tool catalogue in `src/lib/content/tools.ts` supplies the directory cards and sitemap entries. The directory offers energy consumption, shift energy comparison, electricity cost estimation, peak demand, and compressed air leak cost estimation. The calculator at `/enghub/tools/energy-consumption-calculator/` uses average real power and the matching interval duration. Related guides link directly to the relevant tool. Case studies belong on the relevant application page.

The local preview and the corporate Nginx redirect configuration send a single HTTP 301 from former public application, Guides, Tools and Knowledge URLs to their current destinations. The preview also normalizes repeated slashes on EngHub resource pages. The static build retains HTML fallbacks for static-only hosting. The server resolves saved `/guides/?tag=<slug>` links using the legacy topic destinations, preserves other query parameters and places the Categories fragment after the query. Unknown tags reach Guides with their query intact. The canonical Guides directory also interprets URL-encoded bookmarks and the former `#topics-heading` fragment. The sitemap and public links use the canonical EngHub paths.

The directory and each product publish a breadcrumb trail from Home through Applications. The preview resolves directory pages from the current `dist/` output on each request, so a completed rebuild can add or remove routes while the preview stays running. The preview serves the corporate 404 for missing portal URLs and the application 404 for missing URLs under `/apps/`. The latter uses the shared header, serves its assets from the application mount and links back to the application directory.

The field service product page at `/apps/fsm/` replaces Installed Base Manager at `/apps/ibm/`. The sticky product menu uses the section links in `fsmNavigation` for the overview and includes a direct link to FSM Pricing after FAQ. It tracks the section in view as visitors scroll or follow a fragment link. Navigation, directory cards and both sitemaps use the FSM route. The static build supplies an HTML redirect for the old page. The preview and the standalone application mount redirect both spellings of the old IBM URL to FSM when the FSM release is active. When a standalone mount rollback restores an IBM-only release, its Nginx configuration serves the restored IBM page at both the IBM and FSM URLs so visitors with cached redirects still reach the product. Former application Platform, Support and Contact URLs redirect to the directory or corporate Contact.

The FSM page follows the [field service brief](https://chatgpt.com/s/t_6b129386fb7881919219fb67b3f2ad80). It displays 25 AI-generated photographs and an original installed-base diagram inline. A second, static diagram below Platform Highlights connects service roles to customer equipment through FSM. It flows horizontally on desktop and vertically on mobile. Astro builds responsive photographs from local files. The [image sources and prompts](src/assets/fsm/README.md) document the approved hero and the supporting scenes. The product catalogue and page share the features, FAQ and demo destination. The page uses the preferred headline and completes the six unanswered FAQ entries from the supplied product scope. The service reporting copy asks buyers who need on-device signature capture to confirm availability for their workflow.

The DashFlow overview at `/apps/dashflow/` follows the shared product-page structure. Its sticky menu links to the 14 sections in the [brief and coverage reference](docs/dashflow/brief-reference.md). The [image library](src/assets/dashflow/library/README.md) contains the supplied factory-floor hero and 29 generated illustrations. The same hero serves desktop and mobile. Product features, FAQ answers and metadata come from `src/lib/content/products/dashflow.ts`. The sample dashboard uses illustrative data. Existing bookmarks for benefits, operations and rollout remain available.

The generated `robots.txt` points to the full portal sitemap.

The local Vite preview serves the pending Editorial review queue and its Original and Proposed comparisons under `/guides/review/`. A separate Astro build reuses the guide and EAM layouts outside the production artifact. Decisions are local records keyed by subject and content revision. The [editorial workflow](docs/editorial-pilot/README.md) documents approval and verified deployment.

## Hostinger corporate deployment

GitHub Actions builds and tests the full corporate site and publishes `procitec-portal-<full commit SHA>-<run attempt>`. The checkout at `/var/www/procitec-in/repo` supplies the deployment script. Hostinger stages the CI artifact under `/var/www/procitec-in/releases/`, and Nginx serves the release selected by `/var/www/procitec-in/current`. The separate `procitec-apps` artifact contains only the application mount.

### Deploy the latest main commit with one command

Use the [Mac push and deploy command](README.md#hostinger-deployment) after committing locally. To retry a deployment or publish a commit made on the VPS, run the deployment script there as `procitecvps`:

```sh
python3 /var/www/procitec-in/repo/scripts/deploy_hostinger.py
```

The VPS needs Python 3.9+, Git, curl, rsync, sha256sum, the existing sudo access for the release symlink, and an authenticated GitHub CLI (`gh`) with Actions read access to this repository. To push commits made on the VPS, its Git credentials must also allow pushes to `main`. [GitHub Actions artifact permissions](https://docs.github.com/en/rest/actions/artifacts)

The command requires a clean checkout. It fetches `origin/main`, fast-forwards the VPS branch if behind, or pushes committed changes if ahead. Diverged histories stop the deployment. A detached checkout can advance to the published `main` when its revision is an ancestor. A lock serializes runs of this command. When synchronization changes the commit, the process restarts to load that revision’s script and helpers, then reacquires the lock.

The script waits for the successful `ci.yml` push run for the selected SHA and run attempt. It verifies the downloaded portal ZIP against GitHub’s SHA-256 digest, extracts it into a private staging area, and compares every file with the archive before renaming the staged directory into place. On retry it verifies the existing release against the same artifact. A change to the checkout, GitHub `main` or the active release stops activation.

Before first use, configure the corporate HTTPS server with the retained asset locations described below. The script copies and verifies fingerprinted assets from retained portal releases and seeds the public image fallbacks before switching. When the candidate adds fingerprints, it checks one at its public URL while the previous release is still active. It also checks each newly introduced image fallback before switching. [Nginx asset configuration](ops/nginx/portal-assets.conf)

Before activation, the script records the previous and candidate release names in `releases/.pending-deploy.json`. The process performing the rename keeps the deployment lock until the rename finishes, even if the caller is killed. Ctrl+C, hangup and termination enter the rollback path after a pending rename finishes. A retry can recover once the lock is available. It restores the previous release before contacting GitHub and then verifies the next switch against that previous release. The script clears the journal after verification or recovery and reports a separate operator’s switch.

Public GET checks cover the main directories, stylesheet, sitemap, and both 404 pages. They also cover each changed redirect destination at the visitor URL, a representative changed response, newly introduced image files, and a retained old fingerprint when one exists. The representative check skips redirects with the same destination and newly retained assets that were already available before activation. A changed redirect passes with the exact verified HTML or a redirect response to the expected destination, including its query and fragment. Removed public pages are checked at their directory URLs. The table below lists the additional checks on independent virtual hosts.

### Retain portal assets across switches

Include the retained asset locations in the `procitec.in` HTTPS server and replace any existing location for the same `/apps/_astro/` prefix. Validate and reload Nginx as described under DNS, Nginx and certificates. Nginx checks the active release first and looks up missing fingerprints in `/var/www/procitec-in/releases/.retained/apps/_astro/`. The same store carries fallback copies of `/media/figures/harmonic-pcc.svg` and `/apps/dashflow-og.png` for rollback to releases that predate those URLs. These two image URLs use `Cache-Control: no-cache` so clients revalidate changes. [Nginx asset configuration](ops/nginx/portal-assets.conf)

The automated deployment prepares this store under the release lock. For a manual switch, first stage and verify the candidate, then run the following command as `procitecvps` before activation. It also seeds assets from existing retained portal releases. A checksum conflict stops preparation.

```sh
python3 /var/www/procitec-in/repo/scripts/deploy_hostinger.py --retain-assets
```

Keep the store append-only across activation and rollback. Retain fingerprints referenced by any retained release and for at least the one-year cache lifetime after their last active release. Each individual release directory continues to match its CI artifact.

### Prepare a manual switch

Record the full output of `readlink -e /var/www/procitec-in/current` as the rollback target. Set `release_id` to the directory name of the verified release, for example `portal-<full commit SHA>-<run attempt>`. For a manual switch to a previously staged release, use the full portal artifact from its successful run to verify the release file list and contents.

If preparing files manually, verify the downloaded ZIP’s SHA-256 against GitHub first. Extract it into an empty staging directory on the release filesystem, verify the files against the ZIP, and move the verified directory to `/var/www/procitec-in/releases/$release_id`. Keep existing releases intact. Run the retained asset preparation above before switching.

### Activate, verify and roll back

After preparing the retained assets, create a sibling symlink on the VPS for the verified release. Coordinate switches with other operators so the recorded rollback target stays valid.

```sh
sudo ln -sT "/var/www/procitec-in/releases/$release_id" "/var/www/procitec-in/next-$release_id"
```

Activate it with a single rename on the same filesystem.

```sh
sudo mv -Tf "/var/www/procitec-in/next-$release_id" /var/www/procitec-in/current
```

Run `readlink -e /var/www/procitec-in/current` and confirm it prints the exact new release path. A content-only switch takes effect through this symlink. Use public GET requests to check the responses below. Compare the changed page and a referenced asset with their verified release files, and inspect the exact `Location` on redirects before following them.

| Request | Expected response |
| --- | --- |
| HTTPS on `procitec.in` for `/`, `/apps/`, `/enghub/`, `/contact/` and `/sitemap.xml` | 200 from the corporate release |
| HTTP on either corporate name or HTTPS on `www.procitec.in` for `/apps/?check=1` | 301 to `https://procitec.in/apps/?check=1` |
| HTTPS on `procitec.in` for `/apps/ibm/?check=1` and `/guides/?tag=lockout-tagout-loto&check=1` with the corporate redirect configuration installed | One 301 to `/apps/fsm/?check=1` and `/enghub/guides/tags/original/loto/?check=1`, respectively. Each destination returns 200. |
| A missing path on the corporate site and another under `/apps/` | 404 with the corresponding error page |
| HTTP and HTTPS on `procitec.io` and `www.procitec.io`, including a deep path with a query | 301 directly to exactly `https://procitec.in/apps/` |
| `https://eam.procitec.io/` and a known tenant hostname | The existing EAM response on its own hostname |

For rollback, set `release_id` to the directory name of the **recorded previous release**. Confirm that its full directory still exists, then repeat the symlink creation, atomic rename and verification above. Keep the previous release intact during deployment.

### DNS, Nginx and certificates

For corporate legacy redirects, install the [redirect maps](ops/nginx/portal-redirect-maps.conf) in Nginx’s `http` context. Include the [redirect rule](ops/nginx/portal-redirects.conf) only in the `procitec.in` HTTPS server, with its server-level `root` set to `/var/www/procitec-in/current`. The rule checks that the active release contains the destination page before returning a 301. These snippets require a configuration test and reload when installed or changed. Switching the static release alone does not install them. The retired `.io` hosts and the standalone application mount use their own configurations.

After building the full portal locally, run `python3 scripts/check_portal_redirects.py` with Nginx on PATH, or pass `--nginx /path/to/nginx`. It compares HTTP responses with every generated legacy redirect and the saved tag destinations in `legacy-guide-topics.json` using a private socket.

GoDaddy points the corporate apex to `147.93.27.88` and aliases `www` to the apex. Content releases use the existing DNS and TLS setup. The `.in` certificate covers both names and renews with HTTP-01 using `/var/www/letsencrypt`. Keep the HTTP challenge location reachable on both names. The `.io` certificate uses the Certbot Nginx authenticator.

The [website redirect](ops/nginx/legacy-locations.conf) belongs in the HTTP and HTTPS server blocks for the exact names `procitec.io` and `www.procitec.io`. Its catch-all replaces the old website handlers. Remove any server-level redirect that would run before the location. Keep `eam.procitec.io` and `*.eam.procitec.io` on their existing virtual hosts. For an Nginx configuration change, run `sudo nginx -t` first. After it succeeds, run `sudo systemctl reload nginx` and verify the responses above.

### Standalone application mount rehearsal

The [standalone Nginx example](ops/nginx/apps-location.conf) and its rollback test exercise the separate applications-only artifact. The shared asset directory below belongs to that mount. The full portal uses the separate retained asset location above.

Nginx serves `/apps/_astro/` from `/var/www/procitec-apps/shared/_astro/` independently of `current`. Create this shared directory before the initial release. For every application release, run `rsync -rt --ignore-existing "$release/_astro/" "$shared/_astro/"`, where `release` contains the application index and `shared` is `/var/www/procitec-apps/shared`. Require a successful copy and verify each release file by relative path and SHA-256 before activation.

```bash
set -o pipefail
(cd "$release/_astro" && find . -type f -exec sha256sum {} +) |
  (cd "$shared/_astro" && sha256sum -c -)
```

Keep the shared directory append-only during release and rollback. Retain assets while any retained release references them and for at least the one-year cache lifetime after their last active release.

To rehearse locally, run `python3 scripts/check_rollback.py <previous-dist> build/apps-release/apps` with Nginx, rsync and sha256sum available. Supply builds whose EAM stylesheets have different fingerprints. The rehearsal checks both builds’ HTML and retained assets, the fixed redirect on both retired website hosts and its destination, and the FSM URL across activation and rollback. It starts a temporary Nginx instance and uses local stubs for corporate destinations. The EAM virtual hosts are represented by independent test responses.
