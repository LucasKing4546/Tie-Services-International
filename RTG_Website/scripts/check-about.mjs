// About (A-01): the rules agreed in docs/about-restructure.md that a content
// edit could quietly break.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { FOOTER_NAV, NAV, SITE, SOCIAL } from '../src/data/site.js';

const src = fileURLToPath(new URL('../src/', import.meta.url));
const read = (p) => readFileSync(join(src, p), 'utf8');

// Astro does not fail on a dead internal link, so nothing may name a removed page.
const REMOVED = /about\/(people-facility|qhse|sustainability|careers)|\bA-0[2-5]\b|resources\/(technical-notes|news)|contact\/agents|\b(R-0[034]|X-02)\b/;
for (const f of readdirSync(src, { recursive: true })) {
  if (!/\.(astro|mdx|ts|js|css)$/.test(f)) continue;
  assert.ok(!REMOVED.test(read(f)), `${f}: names a removed page (${read(f).match(REMOVED)?.[0]})`);
}

const about = read('data/about.ts');
const page = read('components/templates/About.astro') + read('content/pages/a-01.mdx');
const media = read('data/media.ts');

assert.ok(!/class="btn|\bctas\b|cta:/.test(page), 'About has no buttons');
for (const letter of 'ABCD') {
  const ref = `IMG-A01-${letter}`;
  assert.equal(about.split(ref).length - 1, 1, `${ref} must appear once in about.ts`);
  assert.ok(media.includes(`'${ref}':`), `${ref} is not in media.ts`);
}
assert.equal([...about.matchAll(/\bquote:/g)].length, 4, 'four client quotes');
assert.ok(about.includes('Blair McGonnigle'), 'the Fugro name is McGonnigle');
assert.ok(about.includes('240 kg to 150 t WLL'), 'About follows the deck on the winch range');
assert.ok(read('data/home.ts').includes('240 kg to 48 t WLL'), 'the rest of the site keeps 48 t');
assert.ok(!/150 Te/.test(about), 'the load-test figure comes from PROOF');

assert.deepEqual(NAV.map((n) => n.label),
  ['About us', 'Sectors', 'Equipment', 'Manufacturing', 'Lifecycle', 'Quality', 'Case studies'], 'menu order');
const slugs = new Set([...read('data/pages.ts').matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]));
for (const { href } of [...NAV, ...FOOTER_NAV.flatMap((c) => c.links)]) {
  assert.ok(slugs.has(href.split('#')[0]), `menu or footer links to a missing page: ${href}`);
}
assert.equal(SOCIAL.length, 5, 'five social links');
assert.deepEqual(SITE.sameAs, SOCIAL.map((s) => s.href), 'sameAs lists the social profiles');

console.log('about: ok');
