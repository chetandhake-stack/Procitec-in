import assert from 'node:assert/strict';
import { Buffer } from 'node:buffer';
import { mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Readable } from 'node:stream';
import { test } from 'node:test';
import { URLSearchParams } from 'node:url';
import { editorialReview } from './server.mjs';

test('decisions are local, persistent and specific to the viewed revision and last decision', async t => {
  const root = mkdtempSync(join(tmpdir(), 'editorial-decisions-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const output = join(root, 'build');
  const store = join(root, 'records');
  const subject = 'busbar';
  const base = '/guides/review/' + subject + '/';
  const folder = join(output, base, 'proposed');
  mkdirSync(folder, { recursive: true });
  let revision = 'a'.repeat(64);
  const rebuild = async () => writeFileSync(join(folder, 'index.html'),
    '<span data-revision="' + revision + '">Draft</span><span data-decision-for="busbar" data-decision-revision="' + revision + '"></span>');
  const middleware = () => editorialReview(root, { output, store, rebuild });
  async function request(fields, origin = 'http://127.0.0.1:4322') {
    const req = Readable.from(fields ? [Buffer.from(new URLSearchParams(fields).toString())] : []);
    Object.assign(req, { method: fields ? 'POST' : 'GET', url: base + (fields ? 'decision/' : 'proposed/'),
      headers: { host: '127.0.0.1:4322', origin, 'content-type': 'application/x-www-form-urlencoded' } });
    const result = {};
    await middleware()(req, {
      writeHead(code, headers) { Object.assign(result, { code, headers }); },
      end(body) { result.body = body; },
    }, () => assert.fail('unexpected fallthrough'));
    return result;
  }
  const approve = { revision, previous: '', note: '', decision: 'approved' };
  assert.equal((await request(approve, 'http://example.org')).code, 403);
  assert.equal((await request({ ...approve, decision: 'changes' })).code, 422);
  assert.equal((await request(approve)).code, 303);
  assert.equal((await request(approve)).code, 303);
  assert.match((await request()).body, /Draft.*Approved for release/);
  const file = join(store, subject, revision + '.json');
  const saved = JSON.parse(readFileSync(file));
  const feedback = { ...approve, decision: 'changes', note: 'Revise <figure> dimensions.' };
  assert.equal((await request(feedback)).code, 409);
  assert.equal((await request({ ...feedback, previous: saved.id })).code, 303);
  const reviewed = (await request()).body;
  assert.match(reviewed, /Draft.*Changes requested/);
  assert.doesNotMatch(reviewed, /Revise|<figure>/);
  assert.equal(JSON.parse(readFileSync(file)).note, feedback.note);
  revision = 'b'.repeat(64);
  assert.equal((await request(approve)).code, 409);
  assert.doesNotMatch((await request()).body, /Changes requested|Approved for release/);
  assert.deepEqual(readdirSync(join(store, subject)), [approve.revision + '.json']);
});
