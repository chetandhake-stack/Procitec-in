# Procitec.in portal

Hostinger serves the Astro corporate site at `https://procitec.in/`. It includes About, Contact and EngHub, with engineering guides at `/enghub/guides/` and calculators at `/enghub/tools/`. The application directory at `/apps/` includes EAM, EMS, FSM and DashFlow. Operational applications use their existing subdomains.

## Local development

Use Node.js 24 as pinned in `.nvmrc`, npm and Python 3. On this Mac with Homebrew, select the installed Node 24 toolchain with `export PATH="/opt/homebrew/opt/node@24/bin:$PATH"`. Install the locked dependencies with `npm ci`.

- `npm run dev` starts the loopback dev server at `http://127.0.0.1:3000/`.
- `npm run dev:lan` allows device testing on the local network.
- `npm run lint` and `npm run check` run ESLint and Astro's type checks.
- `npm run build` creates the full portal in `dist/`.
- `npm run build:apps` creates the applications-only variant. Its upload root is `build/apps-release/apps/`. Verify it with `python3 scripts/check_routes.py --applications-only`.
- At the end of either build, Astro checks Open Graph title suffixes in its resolved output directory, including when you pass `--outDir`. The check covers both 404 pages and skips redirect documents without social metadata.
- `npm run check:routes` checks the energy formula, internal links, structured data, social images, sitemaps, the page tree and the retired website redirect.
- `npm run start:local` previews the built artifact at `http://127.0.0.1:4322/`. The macOS LaunchAgent uses the same URL. Run the manual preview when the LaunchAgent is stopped.

Open `/` for the homepage, `/apps/` for the directory and `/apps/eam/` for EAM. The built preview serves each URL directly.

Scroll below the hero on the [homepage](http://127.0.0.1:4322/) to see Engineering Connected Intelligence. The 15-second animation shows EAM inspections and EMS demand monitoring independently on one factory floor. It plays once when the entire card comes into view. Visitors can pause, resume, replay or select Connect, Monitor or Manage.

## Hostinger deployment

After committing on your Mac, push `main` and deploy the full portal with one Terminal command:

```sh
git -C /Users/procitec/Projects/Procitec-in push origin main && ssh -t procitecvps@147.93.27.88 'python3 /var/www/procitec-in/repo/scripts/deploy_hostinger.py'
```

GitHub Actions builds and checks the site. Hostinger downloads that commit’s full portal ZIP, verifies and stages its contents, then switches the live release and checks the public site. [Hostinger prerequisites, verification and rollback](ARCHITECTURE.md#hostinger-corporate-deployment)

## Mac Autostart
To auto-start the local preview on macOS login at `http://127.0.0.1:4322/`:

```bash
./scripts/setup_local_autostart.sh
```

This installs a user LaunchAgent that:
- runs on login
- rebuilds the site
- starts the preview on `127.0.0.1:4322`

To disable it later:

```bash
./scripts/disable_local_autostart.sh
```

Logs:
```text
~/Library/Logs/procitec-io/stdout.log
~/Library/Logs/procitec-io/stderr.log
```

## Shared implementation

Use the Astro primitives in `src/components/ui/`, the layout in `src/layouts/Layout.astro`, and the existing design tokens in `src/styles/global.css`. See `AGENTS.md` for the documentation map and project conventions.
