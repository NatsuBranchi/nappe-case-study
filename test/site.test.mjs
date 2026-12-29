// Every page opens on its own: no missing file, no outside request, and the bag says it is a demonstration. Run: node --test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url), read = f => readFileSync(new URL(f, root), 'utf8');
const pages = ['index', 'pistachio', 'raspberry', 'caramel', 'confetto'].map(p => `${p}.html`), js = read('js/v5.js');

for (const page of pages) test(page, () => {
  const html = read(page);
  for (const [, tag] of html.matchAll(/<(?:img|source|video|script|link)\b([^>]*)>/g))
    for (const [, name, value] of tag.matchAll(/\b(src|srcset|href|poster|data-src)="([^"]+)"/g)) {
      if (/^(data:|#)/.test(value)) continue;
      for (const one of name === 'srcset' ? value.split(',').map(s => s.trim().split(/\s+/)[0]) : [value]) {
        assert.doesNotMatch(one, /^(https?:)?\/\//, 'outside request');
        assert.ok(existsSync(new URL(one.split(/[?#]/)[0], root)), `missing ${one}`);
      }
    }
  for (const [, link] of html.matchAll(/<a [^>]*href="([^"#:?]+\.html)/g)) assert.ok(existsSync(new URL(link, root)), `broken link ${link}`);
  assert.equal(html.match(/<h1/g)?.length, 1);
});

test('nothing is sold', () => { assert.match(read('index.html'), /nothing is sold/); assert.doesNotMatch(js, /\bfetch\(|XMLHttpRequest|sendBeacon/); });
test('fonts and pictures named in the style sheet exist', () => {
  for (const [, f] of read('css/v5.css').matchAll(/url\("([^"]+)"/g)) assert.ok(existsSync(new URL(f, new URL('css/', root))), f);
});
