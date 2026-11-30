/**
 * Filter rules of the equipment finder, and where each design belongs. A sector page pre-selects
 * several applications (match any), held as one space-separated string; a chip
 * or a link only ever carries one. Plain JS so scripts/check-finder.mjs can
 * import it.
 */

/** @param {string} v */
export const tokens = (v) => v.split(' ').filter(Boolean);

/**
 * The value on load: the link's, if it names one, else the page's preset.
 * Used for the application filter and, with `key`, the equipment range.
 * @param {URLSearchParams} params
 * @param {readonly string[]} preset
 * @param {readonly string[]} valid values a chip offers; any other means All
 * @param {string} [key] the query parameter
 */
export function initialApp(params, preset, valid, key = 'app') {
  const v = params.get(key);
  if (v === null) return preset.join(' ');
  return valid.includes(v) ? v : '';
}

/**
 * @param {string} rowApps a design's applications
 * @param {string} state the selection; '' is All
 */
export const appMatches = (rowApps, state) =>
  !state || tokens(state).some((a) => tokens(rowApps).includes(a));

/**
 * What the address should say: null for no parameter. Nothing while the page
 * shows its preset; `app=` for All on a preset page, so a reload keeps All.
 * @param {string} state
 * @param {readonly string[]} preset
 */
export function appParam(state, preset) {
  if (state === preset.join(' ')) return null;
  return state || (preset.length ? '' : null);
}

/** @typedef {'winch' | 'lars' | 'tensioner' | 'hpu'} EquipmentRange */
/** @typedef {'geotech' | 'survey' | 'seismic' | 'rov' | 'mooring'} WinchType */

/**
 * The equipment range a design belongs to. `family` is a legacy grouping key
 * from equipment.ts (it was once a page id); only these two functions read it.
 * @param {{ type: string, family: string, code: string, name: string }} e
 * @returns {EquipmentRange}
 */
export function rangeOf(e) {
  if (e.type === 'winch') return 'winch';
  if (e.type === 'hpu') return 'hpu';
  if (e.type === 'lars' || e.family === 'E-09') return 'lars';
  if (e.family === 'E-10') return 'tensioner';
  throw new Error(`no equipment range for ${e.code || e.name}`);
}

/** @type {Record<string, WinchType>} */
const WINCH_KEYS = { 'E-02': 'geotech', 'E-03': 'survey', 'E-04': 'seismic', 'E-05': 'rov', 'E-06': 'mooring' };

/**
 * @param {Parameters<typeof rangeOf>[0]} e
 * @returns {WinchType | null} null for a non-winch, or a winch with no type
 */
export const winchTypeOf = (e) => (rangeOf(e) === 'winch' ? (WINCH_KEYS[e.family] ?? null) : null);
