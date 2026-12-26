// Lifecycle pages (L-00 to L-05): the rules agreed in docs/lifecycle-restructure.md
// that a content edit could quietly break.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { withFigs } from '../src/data/site.js';

const read = (p) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');
const mdx = Object.fromEntries([0, 1, 2, 3, 4, 5].map((n) => [n, read(`content/pages/l-0${n}.mdx`)]));
const media = read('data/media.ts');

assert.equal(withFigs('tests to {loadTestTe} on'), 'tests to 50 Te on');
assert.equal(withFigs('{designs} designs'), '{designs} designs');
assert.equal(withFigs(undefined), undefined);

for (const [n, src] of Object.entries(mdx)) {
  const id = `L-0${n}`;
  assert.ok(!/\b50 Te\b/.test(src), `${id}: write {loadTestTe} or <Fig>, not the figure`);

  const refs = [...src.matchAll(/ref(?:: |=)["']?(IMG-[A-Z0-9-]+)/g)].map((m) => m[1]);
  assert.equal(new Set(refs).size, refs.length, `${id}: a photo appears twice`);
  for (const ref of refs) assert.ok(media.includes(`'${ref}':`), `${id}: ${ref} is not in media.ts`);

  const buttons = [...src.matchAll(/^ {4}- label: (.+)\r?\n {6}href: (\S+)/gm)].map((m) => `${m[1]} ${m[2]}`);
  const wanted = n >= 1 && n <= 4 ? ['Book a condition assessment /lifecycle/condition-assessment/'] : [];
  assert.deepEqual(buttons, wanted, `${id}: heading buttons`);
}

assert.ok(!mdx[1].includes('TO SUPPLY'), 'L-01: the lead-time table is removed');
assert.ok(!mdx[3].includes('<Gap'), 'L-03: the on-board testing note is removed');
assert.ok(mdx[4].includes('<Gap'), 'L-04: the spares note is kept');

console.log('lifecycle: ok');
