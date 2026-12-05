import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve, sep } from 'node:path';

export interface RevisionInputs {
  slug: string;
  title: string;
  lead: string;
  category: string;
  name: string;
  change: string;
  source: string;
  body: string;
  styles: string[];
}

export interface VerifiedRelease {
  revision: string;
  url: string;
  verifiedAt: string;
}

const sha256 = (bytes: string | Buffer) => createHash('sha256').update(bytes).digest('hex');

export function figureDigest(publicDir: string, url: string): string {
  const file = resolve(publicDir, '.' + decodeURIComponent(url));
  if (!file.startsWith(resolve(publicDir, 'figures') + sep)) throw new Error('Invalid pilot figure: ' + url);
  return sha256(readFileSync(file));
}

// The pilot serves its illustrations from public/figures. Take the bytes of
// referenced assets so replacing a file at the same URL changes its revision.
export function fingerprint(inputs: RevisionInputs, publicDir: string): string {
  const paths = new Set(Array.from(
    inputs.body.matchAll(/\/figures\/[^\s"'<>?#,)]+/g), match => match[0],
  ));
  const figures = [...paths].sort().map(url => [url, figureDigest(publicDir, url)]);
  const {slug, title, lead, category, name, change, source, body, styles} = inputs;
  return sha256(JSON.stringify(['pilot-v1', slug, title, lead, category, name, change, source, body, styles, figures]));
}

export function revisionStatus(revision: string, release?: VerifiedRelease) {
  if (release === undefined) return { label: 'Draft' as const, published: undefined };
  if (!release || !/^[a-f0-9]{64}$/.test(release.revision) ||
      !Number.isFinite(Date.parse(release.verifiedAt)) || new URL(release.url).protocol !== 'https:') {
    throw new Error('Invalid verified release record');
  }
  return { label: release.revision === revision ? 'Live' as const : 'Draft' as const, published: release };
}
