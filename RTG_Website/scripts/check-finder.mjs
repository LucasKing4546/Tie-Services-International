// The equipment finder's application filter: `npm test`.
import assert from 'node:assert/strict';
import { initialApp, appMatches, appParam } from '../src/lib/finder-state.js';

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

// Match any.
assert.equal(appMatches('geotech lift', 'survey geotech'), true);
assert.equal(appMatches('seismic', 'survey geotech'), false);
assert.equal(appMatches('', 'survey'), false);
assert.equal(appMatches('', ''), true);

console.log('finder: ok');
