# Procitec Applications

Astro builds the public application directory and product pages for `procitec.in/apps/`. The directory includes EAM, EMS, IBM and DashFlow. WordPress serves the corporate website, and the operational applications use their existing subdomains.

## Local development

Use Node.js 24 as pinned in `.nvmrc`, npm and Python 3. On this Mac with Homebrew, select the installed Node 24 toolchain with `export PATH="/opt/homebrew/opt/node@24/bin:$PATH"`. Install the locked dependencies with `npm ci`.

- `npm run dev` starts the loopback dev server at `http://127.0.0.1:3000/apps/`.
- `npm run dev:lan` allows device testing on the local network.
- `npm run lint` and `npm run check` run ESLint and Astro's type checks.
- `npm run build` creates the static artifact in `dist/`. Run `npm run check:routes` afterward to validate links, product and FAQ structured data, social images, sitemap entries and legacy mappings.
- `npm run start:local` previews the built artifact on loopback. The installed LaunchAgent uses port 3000. For a simultaneous dev server, pass `-- --port 4321` to `npm run dev`.

Open `/apps/eam/` for the EAM product page. The local preview also accepts the old loopback homepage bookmark. CI archives the verified static site by commit SHA and run attempt. The release procedure and local two-build rollback check are documented in [ARCHITECTURE.md](ARCHITECTURE.md).

## Mac Autostart
To auto-start the local site on macOS login at `http://127.0.0.1:3000/apps/`:

```bash
./scripts/setup_local_autostart.sh
```

This installs a user LaunchAgent that:
- runs on login
- rebuilds the site
- starts `procitec-io` on `127.0.0.1:3000`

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
