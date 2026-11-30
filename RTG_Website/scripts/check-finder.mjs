// The equipment finder's filter rules and design data: `npm test`.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { initialApp, appMatches, appParam, rangeOf, winchTypeOf } from '../src/lib/finder-state.js';
import { EXTRA, SPECS, designSlug } from '../src/data/designs.js';

const VALID = ['survey', 'geotech', 'seismic', 'rov'];
const load = (query, preset = []) => initialApp(new URLSearchParams(query), preset, VALID);

// No preset (the Equipment page): as before.
assert.equal(load(''), '');
assert.equal(load('app=survey'), 'survey');
assert.equal(load('app=nonsense'), '');
assert.equal(appParam('', []), null);
assert.equal(appParam('survey', []), 'survey');

// A sector page loads on its preset and leaves the address alone.
const preset = ['survey', 'geotech'];
assert.equal(load('', preset), 'survey geotech');
assert.equal(appParam(load('', preset), preset), null);
assert.equal(appParam(load('', ['seismic']), ['seismic']), null);

// A link's value beats the preset; an unknown one means All.
assert.equal(load('app=rov', preset), 'rov');
assert.equal(load('app=nonsense', preset), '');
assert.equal(load('app=survey+geotech', preset), '', 'a link carries one chip value');

// All is written as `app=`, so a reload keeps All.
assert.equal(appParam('', preset), '');
assert.equal(load('app=', preset), '');

// The equipment range works the same way, under its own parameter.
const RANGE = ['winch', 'lars', 'tensioner', 'hpu'];
const loadRange = (query, own = []) => initialApp(new URLSearchParams(query), own, RANGE, 'type');
assert.equal(loadRange('', ['winch']), 'winch');
assert.equal(appParam(loadRange('', ['winch']), ['winch']), null, 'a range page leaves the address alone');
assert.equal(appParam('', ['winch']), '', 'All is written as type=');
assert.equal(loadRange('type=', ['winch']), '');
assert.equal(loadRange('type=lars'), 'lars');
assert.equal(loadRange('type=other'), '', 'the old Other type means All');
assert.equal(loadRange('app=survey', ['hpu']), 'hpu');

// Match any.
assert.equal(appMatches('geotech lift', 'survey geotech'), true);
assert.equal(appMatches('seismic', 'survey geotech'), false);
assert.equal(appMatches('', 'survey'), false);
assert.equal(appMatches('', ''), true);

// Every design lands in one range and has its own machine page address.
const generated = readFileSync(new URL('../src/data/equipment.ts', import.meta.url), 'utf8')
  .split(/\r?\n/)
  .flatMap((l) => (/^ {2}\{.*\},$/.test(l) ? [JSON.parse(l.trim().slice(0, -1))] : []));
const designs = [...generated, ...EXTRA];
const count = (list, key) => list.reduce((n, e) => ((n[key(e)] = (n[key(e)] ?? 0) + 1), n), {});
assert.equal(designs.length, 93);
assert.deepEqual(count(designs, rangeOf), { winch: 68, lars: 18, tensioner: 3, hpu: 4 });
const winches = designs.filter((e) => rangeOf(e) === 'winch');
assert.deepEqual(count(winches, (e) => winchTypeOf(e) ?? 'none'), { geotech: 9, survey: 20, seismic: 7, rov: 3, mooring: 26, none: 3 });
assert.deepEqual(winches.filter((e) => !winchTypeOf(e)).map((e) => e.code).sort(), ['DS07', 'DS15', 'DS49A']);
const slugs = designs.map(designSlug);
assert.equal(new Set(slugs).size, slugs.length, 'two designs share an address');
assert.equal(Object.keys(SPECS).length, 12);
for (const slug of Object.keys(SPECS)) assert.ok(slugs.includes(slug), `spec table without a design: ${slug}`);

console.log('finder: ok');
