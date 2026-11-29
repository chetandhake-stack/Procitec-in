# Procitec application website

## Local implementation

Astro generates the software directory and product pages for `https://procitec.in/apps/`. The repository uses TypeScript, Tailwind 4 through Vite, and Astro's build-time image pipeline. The browser runs a small script for the mobile menu. WordPress owns the corporate root, corporate contact workflow, existing EAM pages, pricing and root robots policy. The EAM and EMS application subdomains have independent hosting and release cycles.

`src/pages/index.astro` contains the directory. `src/pages/[slug].astro` builds one page for each published product in `src/lib/content/catalogue.ts`. The catalogue validates slugs and supplies product cards, status, CTAs, route data, and sitemap entries. Detailed product sections use the existing typed content. Platform, Support and Contact have explicit pages under the same base. Navigation and product URLs include the base exactly once. Source images in `src/assets/` are optimized during the build. `static/` contains the approved public files copied into each release.

The build emits `dist/index.html`, `dist/eam/index.html`, the other page directories, `404.html`, `sitemap.xml`, and assets. The public DashFlow hero and individual legacy EAM screenshots in `static/` link to their originals in `src/assets/`. The build copies the image bytes into `dist/` so legacy image links have stable targets and product pages can use optimized variants. CI archives the checked contents of `dist/` as `procitec-apps-<commit SHA>-<run attempt>`. Mount the extracted contents at `/apps/`. The corporate document root belongs to the corporate site.

## Future production cutover

The following configuration is prepared locally. Production activation requires a separate release.

1. Confirm the CDN and origin owner for `/apps` and `/apps/*`, including assets and the sitemap. Check Search Console and the old origin's logs for published aliases, downloads, or external image links beyond the nine known pages. Verify the certificate and renewal paths for both old website hosts.
2. Retain a restorable copy of the existing product website and its serving configuration. Extract the verified CI artifact into a new versioned directory under `/var/www/procitec-apps/releases/`. Prepare a fallback release at the new URLs. Populate the shared asset directory as described below for both releases before atomically switching the `current` symlink.
3. In the actual corporate routing configuration, route the application prefix to the static origin. The Nginx example is `ops/nginx/apps-location.conf`. Keep the WordPress homepage, media, existing EAM login/pricing and corporate contact routes available. Clear cached errors on the affected paths at the CDN and verify that public requests reach the expected origin.
4. Verify all eight pages, deep links, canonical and social URLs, keyboard and phone navigation, working assets, enquiry destinations, the EAM launch link and a true 404. Test restoring the prior release at the new paths before enabling any permanent redirects.
5. The redirect map is `ops/nginx/legacy-pages.map.conf` in the Nginx HTTP context. Use `ops/nginx/legacy-locations.conf` only in the exact HTTP and HTTPS website hosts for `procitec.io` and `www.procitec.io`. Replace any existing www-to-apex or HTTP-to-HTTPS catch-all there so each published page reaches its final destination in one hop. Preserve certificate challenges and other host-specific exceptions from the origin inventory. Keep application subdomains on their existing services.
6. Submit `https://procitec.in/apps/sitemap.xml` in Search Console alongside the corporate sitemap. Monitor old and new responses, indexed URLs, enquiries and application entry. Keep the old website registration, TLS and redirects active.
7. On a release failure, restore the verified artifact at the new URLs and purge affected cached HTML and errors. Restore the previous website routing if necessary. Cached permanent redirects can still send clients to the new URLs after an origin rollback.
8. Retire the old website-only Next.js process or static root after monitoring, rollback retention and dependency checks. Retiring WordPress, PHP or its database requires a separate corporate content, enquiry, publishing and restore migration. Shared runtimes and application services have their own consumers.

### Fingerprinted assets and rollback

Nginx serves `/apps/_astro/` from `/var/www/procitec-apps/shared/_astro/` independently of `current`. Create this shared directory before the initial release. For every extracted release, run `rsync -rt --ignore-existing "$release/_astro/" "$shared/_astro/"`, where `release` is the extracted artifact and `shared` is `/var/www/procitec-apps/shared`. Require a successful copy and verify each release file by relative path and SHA-256 before activation.

```bash
set -o pipefail
(cd "$release/_astro" && find . -type f -exec sha256sum {} +) |
  (cd "$shared/_astro" && sha256sum -c -)
```

Keep the shared directory append-only during release and rollback. Retain assets while any retained release references them and for at least the one-year cache lifetime after their last active release.

To rehearse locally, run `python3 scripts/check_rollback.py <previous-dist> <candidate-dist>` with Nginx, rsync and sha256sum available. Supply two complete builds whose EAM stylesheets have different fingerprints. The rehearsal verifies both builds' assets across activation and rollback in a temporary Nginx instance.
