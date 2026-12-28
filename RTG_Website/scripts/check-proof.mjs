// The Proof dissolution (Q-00, K-00 to K-04, and what moved to About and C-00):
// the rules agreed in docs/proof-restructure.md that a content edit could
// quietly break.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { FOOTER_NAV, NAV } from '../src/data/site.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (p) => readFileSync(join(root, 'src', p), 'utf8');

// Astro does not fail on a dead internal link, so nothing may name a removed page.
const REMOVED = /\/proof\/|\b(P-0\d|Y-0[34])\b|McGunnigle|\bTier[ -]4\b/;
const files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', 'src'], { cwd: root, encoding: 'utf8' })
  .split('\n').filter((f) => /\.(astro|mdx|ts|js|css)$/.test(f) && existsSync(join(root, f)));
for (const f of files) {
  const hit = readFileSync(join(root, f), 'utf8').match(REMOVED);
  assert.ok(!hit, `${f}: names a removed page or old wording (${hit?.[0]})`);
}

const pages = read('data/pages.ts');
const ids = {
  'K-00': '/case-studies/',
  'K-01': '/case-studies/fleet-standardisation/',
  'K-02': '/case-studies/traction-winch-refurbishment/',
  'K-03': '/case-studies/contract-manufacturing/',
  'K-04': '/case-studies/newbuild-yard-programme/',
  'Q-00': '/total-quality-management/',
};
for (const [id, slug] of Object.entries(ids)) {
  assert.ok(new RegExp(`id: "${id}",[^\\n]*\\n\\s*slug: "${slug}"`).test(pages), `${id} must live at ${slug}`);
}

// Total Quality Management: deck page 8, no buttons, photos beside their text.
const q00 = read('content/pages/q-00.mdx');
// The deck's first heading is the line under the page title.
assert.ok(/^lede: Customised equipment with standardised quality/m.test(q00), 'Q-00: no line under the title');
for (const heading of [
  'Audited management systems and marine class',
  'Independent quality control and organisation',
  'Five mandatory hold and witness points',
  'Functional, dynamic and static proof load testing',
  'NDT, full-load FAT and an audit-ready quality record book',
]) assert.ok(q00.includes(`## ${heading}`), `Q-00: missing "${heading}"`);
for (const anchor of ['certifications', 'testing']) assert.ok(q00.includes(`id="${anchor}"`), `Q-00: no #${anchor}`);
const certificates = ['ISO 9001:2015', 'ISO 14001:2015', 'DNV approval', 'Bureau Veritas', 'EN ISO 3834-2'];
for (const name of certificates) assert.ok(q00.includes(`| ${name} |`), `Q-00: no table row for ${name}`);
for (const ref of ['Q00-A', 'Q00-B', 'Q00-C', 'Q00-E', 'Q00-G', 'Q00-I', 'Q00-J', 'Q00-K', 'Q00-L', 'C00-T', 'C00-U']) assert.equal(q00.split(`IMG-${ref}`).length - 1, 1, `Q-00: one IMG-${ref}`);
assert.ok(!/\bctas\b|class="btn|cta:/.test(q00), 'Q-00 has no buttons');
assert.ok(!/\b50 Te\b|500 bar/.test(q00), 'Q-00: take the figures from PROOF');
assert.ok(/^proofBar: false$/m.test(q00), 'Q-00: no figures strip');

// Manufacturing keeps a short link, the certification names and the pack line.
const c00 = read('content/pages/c-00.mdx');
assert.ok(c00.includes('(/total-quality-management/#testing)'), 'C-00: link to the tests');
for (const name of certificates) {
  assert.ok(c00.includes(`[${name}](/total-quality-management/#certifications)`), `C-00: ${name} links to the table`);
}
assert.match(c00, /Vendor qualification pack \(PDF\) <Gap>/, 'C-00: the pack is marked to supply');
assert.ok(!/Static proof load test \||Manufacturing record book\r?\n\r?\n- Class/.test(c00), 'C-00: testing and verification moved');

assert.equal(NAV.find((n) => n.label === 'Quality')?.href, '/total-quality-management/', 'menu: Quality');
assert.equal(NAV.find((n) => n.label === 'Case studies')?.href, '/case-studies/', 'menu: Case studies');
const footer = Object.fromEntries(FOOTER_NAV.flatMap((c) => c.links).map((l) => [l.label, l.href]));
assert.equal(footer['Total Quality Management'], '/total-quality-management/', 'footer: the full name');
assert.equal(footer['Certifications'], '/total-quality-management/#certifications', 'footer: certifications');

const home = read('data/home.ts');
assert.ok(home.includes('Blair McGonnigle'), 'homepage: McGonnigle');
assert.ok(home.includes("'/about/#clients'"), 'homepage: link to the client carousel');
assert.ok(home.includes("fig: 'Complete machines'"), 'homepage: figure');

// About took the references, the timeline and deck page 9.
const about = read('data/about.ts');
const template = read('components/templates/About.astro');
assert.ok(template.includes('id="clients"'), 'About: #clients');
const groups = [...about.matchAll(/sector: '[^']+', names: '([^']+)'/g)].map((m) => m[1].split(', '));
assert.equal(groups.length, 3, 'About: three client groups');
assert.equal(groups.flat().length, 32, 'About: 32 client names');
assert.ok(about.includes('sales@romica.co.uk'), 'About: the sales desk');
assert.ok(about.includes('440278') && about.includes('18/19 Albion Street'), 'About: the site addresses');

console.log('proof: ok');
