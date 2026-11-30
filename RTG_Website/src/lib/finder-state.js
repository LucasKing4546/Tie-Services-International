/**
 * The application filter of the equipment finder. A sector page pre-selects
 * several applications (match any), held as one space-separated string; a chip
 * or a link only ever carries one. Plain JS so scripts/check-finder.mjs can
 * import it.
 */

/** @param {string} v */
export const tokens = (v) => v.split(' ').filter(Boolean);

/**
 * The value on load: the link's, if it names one, else the page's preset.
 * @param {URLSearchParams} params
 * @param {readonly string[]} preset
 * @param {readonly string[]} valid values a chip offers; any other means All
 */
export function initialApp(params, preset, valid) {
  const v = params.get('app');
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
