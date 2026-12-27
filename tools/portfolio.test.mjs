// Run with node --test tools/portfolio.test.mjs. No network or build required.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const asset = path => new URL('../public/' + path, import.meta.url);
const read = path => readFileSync(asset(path), 'utf8');
const html = path => read(path + (path.endsWith('/') ? 'index.html' : ''));
const pages = [...read('sitemap.xml').matchAll(/<loc>https:\/\/ronn\.cc(.*?)<\/loc>/g)].map(m => m[1]);
const hidden = ['/hardware/', '/visual/', '/404.html'];

test('indexed pages have canonical URLs and unique sharing images', () => {
  assert(pages.includes('/') && pages.includes('/cv/') && pages.includes('/science/'));
  const previews = new Set();
  for (const path of pages) {
    const page = html(path);
    assert(page.includes('rel="canonical" href="https://ronn.cc' + path + '"'), path);
    assert(!page.includes('noindex'), path);
    const image = page.match(/property="og:image" content="https:\/\/ronn.cc(.*?)"/)?.[1];
    assert(image && !previews.has(image), path);
    previews.add(image);
    const png = readFileSync(asset(image));
    assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)], [1200,630], path);
    assert(page.includes('name="twitter:image" content="https://ronn.cc' + image + '"'), path);
  }
  for (const path of hidden) {
    assert(!pages.includes(path) && html(path).includes('noindex'), path);
  }
});

test('the shared menu and the first skip link have working destinations', () => {
  for (const path of [...pages, ...hidden]) {
    if (['/english/tests/ielts/', '/english/tests/proficiency/'].includes(path)) continue;
    const page = html(path);
    const target = page.match(/<body[^>]*>\s*<a class="site-skip" href="#([^"]+)"/)?.[1];
    const main = page.match(/<main\b[^>]*>/)?.[0];
    assert(target && main?.includes('id="' + target + '"') && main.includes('tabindex="-1"'), path);
    const menu = page.match(/<nav[^>]+aria-label="Main navigation">([\s\S]*?)<\/nav>/)?.[1];
    assert(menu?.includes('>Teaching</a>'), path);
    assert.match(menu, /href="https:\/\/alternoid.cc\/" target="_blank" rel="noopener noreferrer"/);
    assert(!page.includes('locale-data.js'),path);
  }
});

test('the publication filters cover the full list and every citation has feedback', () => {
  const page = html('/science/');
  const list = page.match(/<ul class="publication-list">([\s\S]*?)<\/ul>/)[1];
  const items = list.match(/<li class="publication-entry"[^>]*>[\s\S]*?<\/li>/g);
  assert.equal(items.length, (page.match(/data-publication data-year=/g) || []).length);
  assert.equal(items.filter(s => s.includes('data-topic="Photovoltaics"')).length, 1);
  assert.equal(items.filter(s => s.includes('data-year="2026"')).length, 5);
  const ids = new Set();
  for (const item of items) {
    const id = item.match(/data-status="([^"]+)"/)?.[1];
    assert(id && !ids.has(id) && item.includes('id="' + id + '"'), id);
    ids.add(id);
  }
});

test('both enquiry routes have separate subjects and translations', () => {
  for (const path of ['/contact/','/audio/']) {
    const links = [...html(path).matchAll(/href="(mailto:[^"]+)"[^>]*>(Enquire about mixing &amp; mastering|Ask about VST plug-ins)/g)];
    assert.equal(links.length, 2, path);
    const drafts = links.map(m => new URL(m[1].replaceAll('&amp;', '&')).searchParams);
    assert.notEqual(drafts[0].get('subject'), drafts[1].get('subject'));
    for (const lang of ['ru','zh']) {
      const strings = JSON.parse(read('i18n/' + lang + '.json'));
      for (const draft of drafts) {
        assert(strings[draft.get('subject')] && draft.get('body'), path);
      }
      assert(strings['Skip to main content'] && strings.Teaching && strings['About Alternoid']);
    }
  }
});
