import assert from 'node:assert/strict';
import { Buffer } from 'node:buffer';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fingerprint, revisionStatus } from './revisions.ts';

test('only the verified revision is Live; edits and reversions never alter its record', t => {
  const publicDir = mkdtempSync(join(tmpdir(), 'pilot-revisions-'));
  t.after(() => rmSync(publicDir, { recursive: true, force: true }));
  mkdirSync(join(publicDir, 'figures'));
  const figure = join(publicDir, 'figures', 'pump.jpg');
  writeFileSync(figure, Buffer.from([1, 2, 3]));
  const inputs = {
    slug: 'eam', title: 'Pump maintenance', lead: 'Plan the work.', category: 'Application',
    name: 'EAM', change: 'Follow one pump.', source: 'Article source',
    body: '<img src="/figures/pump.jpg" alt="Pump">', styles: ['.flow { display:grid }'],
  };
  const digest = fingerprint(inputs, publicDir);
  assert.equal(revisionStatus(digest).label, 'Draft');
  const release = Object.freeze({ revision: digest, verifiedAt: '2026-11-29T10:00:00Z', url: 'https://example.org/apps/eam/' });
  assert.equal(revisionStatus(digest, release).label, 'Live');
  for (const key of ['title', 'lead', 'name', 'category', 'change', 'source', 'body', 'styles']) {
    const value = inputs[key];
    const edited = { ...inputs, [key]: Array.isArray(value) ? [...value, 'new style'] : value + ' edited' };
    assert.deepEqual(revisionStatus(fingerprint(edited, publicDir), release), { label: 'Draft', published: release });
  }
  writeFileSync(join(publicDir, 'figures', 'unused.jpg'), 'other page');
  assert.equal(fingerprint(inputs, publicDir), digest);
  writeFileSync(figure, Buffer.from([1, 2, 4]));
  assert.deepEqual(revisionStatus(fingerprint(inputs, publicDir), release), { label: 'Draft', published: release });
  writeFileSync(figure, Buffer.from([1, 2, 3]));
  assert.equal(revisionStatus(fingerprint(inputs, publicDir), release).label, 'Live');
  assert.throws(() => revisionStatus(digest, { ...release, verifiedAt: '' }));
  rmSync(figure);
  assert.throws(() => fingerprint(inputs, publicDir));
});
