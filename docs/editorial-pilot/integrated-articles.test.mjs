import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import { URL } from 'node:url';
import { catalogue } from './catalogue.ts';

const drafts = new URL('./content/integrated/', import.meta.url);
const archive = new URL('../blog-archive/', import.meta.url);
const entries = catalogue.filter(entry => entry.slug !== 'eam');
const bodyOf = markdown => markdown.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '').trim();
const blocksOf = markdown => bodyOf(markdown).split(/\r?\n\s*\r?\n/);
const postNavigationHeading = /^## (?:Related Posts|Post Tags)[ \t]*$/;
const retiredBlogLink = /(?:^|[\s("'=])(?:(?:https?:)?\/\/(?:www\.)?procitec\.in)?\/blog(?=[/?#)"'\s]|$)/im;

function archivedArticleBlocks(markdown) {
  let navigation = false;
  return blocksOf(markdown).filter(block => {
    if (/^#{1,2} /.test(block)) navigation = postNavigationHeading.test(block);
    return !navigation;
  });
}

test('every engineering article has one integrated proposal', () => {
  const files = entries.map(entry => entry.file);
  assert.equal(new Set(files).size, files.length);
  assert.deepEqual(files.sort(), readdirSync(drafts).filter(name => name.endsWith('.md')).sort());
});

test('archive and editorial sources are free of retired Procitec blog links', () => {
  const sources = [new URL('README.md', archive), new URL('./README.md', import.meta.url)];
  for (const { file } of entries) sources.push(new URL(file, archive), new URL(file, drafts));
  for (const source of sources) {
    assert.doesNotMatch(readFileSync(source, 'utf8'), retiredBlogLink, source.pathname);
  }
});

for (const { slug, file } of entries) {
  test(slug + ' retains its archived Markdown blocks in order and declares its images above the body', () => {
    const original = readFileSync(new URL(file, archive), 'utf8');
    const draft = readFileSync(new URL(file, drafts), 'utf8');
    const blocks = blocksOf(draft);
    let next = 0;
    assert.ok(!blocks.some(block => postNavigationHeading.test(block)), 'Proposal still includes post navigation');
    for (const block of archivedArticleBlocks(original)) {
      const match = blocks.indexOf(block, next);
      assert.ok(match >= next, 'Missing, changed or reordered block: ' + block.slice(0, 80));
      if (/^(?: {2,}|\t)/.test(block)) {
        assert.equal(match, next, 'An insertion split an indented continuation: ' + block.slice(0, 80));
      }
      next = match + 1;
    }
    assert.match(draft, /^---\r?\nfigures:\r?\n\s+- src: \/figures\//);
    const notes = draft.split(/^---\r?$/m)[1].split(/^editorialNotes:.*$/m)[1] ?? '';
    for (const [, url] of notes.matchAll(/\]\((https?:\/\/[^\s)]+)\)/g)) {
      if (!bodyOf(original).includes(url)) {
        assert.ok(!bodyOf(draft).includes(url), 'Editorial citation still appears in the article: ' + url);
      }
    }
    assert.doesNotMatch(bodyOf(draft), /(?:^#{1,6} |<summary\b[^>]*>|^\*\*)(?:technical references|density references|relevant citations|calculation assumptions)\b/im);
    assert.doesNotMatch(bodyOf(draft), /<summary\b[^>]*>[^<]*\breferences\b[^<]*<\/summary>/i);
    assert.doesNotMatch(bodyOf(draft), /<img\b|!\[|#technical-additions|Proposed technical additions/i);
  });
}
