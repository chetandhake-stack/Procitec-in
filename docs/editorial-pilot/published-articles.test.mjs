import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { guideLabelSlug, originalTagPath } from '../../src/lib/content/guide-tags.ts';
import { publishedGuideEntries, reviewQueue } from './catalogue.ts';

const read = path => readFileSync(path, 'utf8');
const article = html => {
  const match = /<article class="guide-article">[\s\S]*?<\/article>/.exec(html);
  assert.ok(match, 'Missing shared article layout');
  return match[0];
};

test('published guides match their reviewed editions, figures, Tags and Categories', () => {
  const directory = read('dist/enghub/guides/index.html');
  const sitemap = read('dist/sitemap.xml');
  const queue = read('build/editorial-portal/guides/review/index.html');
  const figures = new Set();
  for (const { slug, file, category } of publishedGuideEntries) {
    const url = '/enghub/guides/' + slug + '/';
    const comparison = '/guides/review/' + slug + '/proposed/';
    const html = read('dist' + url + 'index.html');
    const published = article(html);
    const reviewed = article(read('build/editorial-portal' + comparison + 'index.html'));
    const expected = reviewed
      .replace(/src="\/guides\/review\/figures\/([^"?]+)\?v=[a-f0-9]{64}"/g, 'src="/media/figures/$1"')
      .replace(/href="\/guides\/review\/([a-z0-9-]+)\/proposed\/"/g, 'href="/enghub/guides/$1/"');
    assert.equal(published, expected, slug);
    assert.ok(!published.includes('/guides/review/') && !published.includes('/after/'), slug);
    assert.ok(!directory.includes('href="' + url + '"'), slug);
    const source = read('docs/blog-archive/' + file);
    const originalTags = JSON.parse(/^ {2}tags: (\[.*\])$/m.exec(source)[1]);
    const graph = JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html)[1]);
    assert.deepEqual(graph['@graph'].find(item => item['@type'] === 'TechArticle').keywords, originalTags, slug);
    const visibleTags = [...published.matchAll(/data-original-tag="([^"]+)"/g)].map(match => match[1]);
    assert.deepEqual(visibleTags, originalTags, slug);
    const parent = guideLabelSlug(category.split('·')[0]);
    const categoryPath = '/enghub/guides/categories/' + parent + '/';
    assert.ok(directory.includes('href="' + categoryPath + '"'), category);
    for (const path of [categoryPath, ...originalTags.map(originalTagPath)]) {
      assert.equal(read('dist' + path + 'index.html').split('href="' + url + '" rel="bookmark"').length - 1, 1, slug);
    }
    assert.equal(sitemap.split('<loc>https://procitec.in' + url + '</loc>').length - 1, 1, slug);
    assert.ok(!queue.includes(comparison), slug);
    for (const [, filename] of published.matchAll(/<img src="\/media\/figures\/([^"]+)"/g)) figures.add(filename);
  }
  for (const file of figures) {
    assert.deepEqual(readFileSync('dist/media/figures/' + file), readFileSync('docs/editorial-pilot/public/figures/' + file), file);
  }
  for (const { slug } of reviewQueue) assert.ok(queue.includes('/guides/review/' + slug + '/proposed/'), slug);
});
