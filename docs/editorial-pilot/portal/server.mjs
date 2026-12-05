import { Buffer } from 'node:buffer';
import { execFile } from 'node:child_process';
import console from 'node:console';
import { createHash, randomUUID } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import process from 'node:process';
import { URL, URLSearchParams } from 'node:url';
import { promisify } from 'node:util';

const run = promisify(execFile);
const base = '/guides/review/';
const htmlType = 'text/html; charset=utf-8';
const decisionLabel = { approved: 'Approved for release', changes: 'Changes requested' };
const types = { css: 'text/css', js: 'text/javascript', svg: 'image/svg+xml', jpg: 'image/jpeg', webp: 'image/webp', png: 'image/png' };

function decisionAt(path) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

async function formData(req) {
  const chunks = [];
  let bytes = 0;
  for await (const chunk of req) {
    bytes += chunk.length;
    if (bytes > 32768) return null;
    chunks.push(chunk);
  }
  return new URLSearchParams(Buffer.concat(chunks).toString('utf8'));
}

/** Only mounted by the local Vite preview. All write paths come from validated route/revision IDs. */
export function editorialReview(root, {
  store = join(root, '.local/editorial-review'),
  output = join(root, 'build/editorial-portal'),
  rebuild = () => run(process.execPath, [
    'node_modules/astro/bin/astro.mjs', 'build', '--config', 'docs/editorial-pilot/portal/astro.config.mjs',
  ], { cwd: root }),
} = {}) {
  let building;
  function freshBuild() {
    // Concurrent readers share a build. Each new visit/save checks the working tree,
    // including same-filename figure replacements, even without a running watcher.
    return building ??= rebuild().finally(() => { building = undefined; });
  }
  const record = (slug, revision) => join(store, slug, revision + '.json');
  function summaries(html) {
    return html.replace(/<span data-decision-for="([a-z0-9-]+)" data-decision-revision="([a-f0-9]{64})"><\/span>/g,
      (_, slug, revision) => {
        const saved = decisionAt(record(slug, revision));
        return saved ? '<span>' + decisionLabel[saved.decision] + '</span>' : '';
      });
  }
  return async function review(req, res, next) {
    const url = URL.parse(req.url, 'http://localhost');
    if (!url) return next();
    const path = url.pathname;
    if (!path.startsWith(base)) return next();
    const host = req.headers.host ?? '';
    if (!/^(127\.0\.0\.1|localhost)(:\d+)?$/.test(host)) return next();
    const read = req.method === 'GET' || req.method === 'HEAD';
    const reply = (status, body, type = 'text/plain; charset=utf-8') => {
      res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
      res.end(req.method === 'HEAD' ? undefined : body);
    };
    const redirect = location => {
      res.writeHead(303, { Location: location, 'Cache-Control': 'no-store' });
      res.end();
    };
    try {
      const asset = /^\/guides\/review\/(figures|assets)\/([a-zA-Z0-9_.-]+)\.(css|js|svg|jpg|png|webp)$/.exec(path);
      if (asset || path === base + 'ui.css') {
        if (!read) return reply(405, 'Method not allowed.');
        if (building) await building;
        const file = asset ? join(output, asset[1] === 'assets' ? 'guides/review/assets' : 'figures', asset[2] + '.' + asset[3])
          : join(root, 'docs/editorial-pilot/portal/ui.css');
        if (!existsSync(file)) return reply(404, 'Asset not found.');
        const bytes = readFileSync(file);
        if (asset?.[1] === 'figures' && url.searchParams.get('v') !== createHash('sha256').update(bytes).digest('hex')) {
          return reply(409, 'This illustration changed. Reload the review.');
        }
        return reply(200, bytes, types[asset?.[3] ?? 'css']);
      }
      if (path === base) {
        if (!read) return reply(405, 'Method not allowed.');
        await freshBuild();
        return reply(200, summaries(readFileSync(join(output, 'guides/review/index.html'), 'utf8')), htmlType);
      }
      const match = /^\/guides\/review\/([a-z0-9-]+)\/(original|proposed|decision)\/$/.exec(path);
      if (!match) return reply(404, 'Review page not found.');
      const [,slug,edition] = match;
      const saving = edition === 'decision';
      if (saving ? req.method !== 'POST' : !read) return reply(405, 'Method not allowed.');
      let data;
      if (saving) {
        if (req.headers.origin !== 'http://' + host) return reply(403, 'Open this review from the local Guides page.');
        if (req.headers['content-type']?.split(';')[0] !== 'application/x-www-form-urlencoded') return reply(415, 'Use the review form.');
        data = await formData(req);
        if (!data) return reply(413, 'Review note is too large.');
      }
      await freshBuild();
      const page = join(output, 'guides/review', slug, saving ? 'proposed' : edition, 'index.html');
      if (!existsSync(page)) return reply(404, 'Review page not found.');
      const html = readFileSync(page, 'utf8');
      if (!saving) return reply(200, summaries(html), htmlType);
      const revision = /data-revision="([a-f0-9]{64})"/.exec(html)?.[1];
      if (!revision) throw new Error('Missing review revision in built page');
      const file = record(slug, revision);
      const saved = decisionAt(file);
      const proposed = base + slug + '/proposed/';
      const conflict = message => reply(409, '<p>' + message + '</p><a href="' + proposed + '">Open current revision</a>', htmlType);
      if (data.get('revision') !== revision) return conflict('The proposed edition changed. Review the current revision before saving a decision.');
      const decision = data.get('decision');
      const note = (data.get('note') ?? '').trim();
      if (!Object.hasOwn(decisionLabel, decision) || note.length > 2000 || (decision === 'changes' && !note)) {
        return reply(422, 'Choose a decision and include a note of up to 2,000 characters when requesting changes.');
      }
      if (saved?.decision === decision && saved.note === note) return redirect(proposed);
      if (data.get('previous') !== (saved?.id ?? '')) return conflict('Another decision was saved for this revision. Review it before making a change.');
      const entry = { slug, revision, decision, note, at: new Date().toISOString(), id: randomUUID() };
      mkdirSync(dirname(file), { recursive: true });
      const temp = join(dirname(file), entry.id + '.tmp');
      writeFileSync(temp, JSON.stringify(entry, null, 2) + '\n', { mode: 0o600 });
      renameSync(temp, file);
      return redirect(proposed);
    } catch (error) {
      console.error('Editorial review:', error.message);
      return reply(503, 'The local review could not be prepared. Check the preview log and reload.');
    }
  };
}
