// Manufacturing pages (C-00, C-06, C-09): the rules agreed in
// docs/manufacturing-restructure.md that a content edit could quietly break.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const src = fileURLToPath(new URL('../src/', import.meta.url));
const read = (p) => readFileSync(join(src, p), 'utf8');

// Astro does not fail on a dead internal link, so nothing may name a removed page.
const REMOVED = /structural-fabrication|contract-manufacturing\/(mechanical-assembly|hydraulic-electrical-build|automation-test-commissioning|bespoke-design|capacity-lead-times)|\bC-0[1-58]\b/;
for (const f of readdirSync(src, { recursive: true })) {
  if (!/\.(astro|mdx|ts|js)$/.test(f)) continue;
  assert.ok(!REMOVED.test(read(f)), `${f}: names a removed page (${read(f).match(REMOVED)?.[0]})`);
}

const [c00, c06, c09] = ['c-00', 'c-06', 'c-09'].map((n) => read(`content/pages/${n}.mdx`));
const media = read('data/media.ts');
const q00 = read('content/pages/q-00.mdx');

assert.equal([...c00.matchAll(/^ {4}- label: /gm)].length, 1, 'C-00: one heading button');
// J and K went with the verification block to Total Quality Management (Q-00),
// T and U (certificates) too. H, P, V and Y are left out of the layout
// (docs/layout-fix-plan.md); F, G and N are no longer in the deck.
for (const letter of 'ABCDEIJKLMOQRSWX') {
  const [id, page] = 'JK'.includes(letter) ? ['Q-00', q00] : ['C-00', c00];
  const ref = `IMG-C00-${letter}`;
  assert.equal(page.split(ref).length - 1, 1, `${id}: ${ref} must appear once`);
  assert.ok(media.includes(`'${ref}':`), `${ref} is not in media.ts`);
}
assert.ok(!/IMG-C00-[TU]\b/.test(c00), 'C-00: certificates are on Total Quality Management');
for (const [id, text] of [['C-00', c00], ['C-06', c06], ['C-09', c09]]) {
  assert.ok(!/\b50 Te\b|500 bar/.test(text), `${id}: use <Fig>, not the figure`);
}
assert.ok(c06.includes('returned or archived'), 'C-06: documents are returned or archived');
// Remove this line in the same edit that closes the Gap.
assert.ok(c09.includes('<Gap>'), 'C-09: what comes back is still to supply');
assert.ok(!/\btiers?\b/i.test(c09), 'C-09: no tiers');
const boxes = c09.match(/type: "?checkboxes"?[\s\S]*?options:\r?\n((?: {8}- .+\r?\n)+)/);
assert.equal(boxes?.[1].trim().split('\n').length, 8, 'C-09: eight "Work required" tick boxes');

console.log('manufacturing: ok');
