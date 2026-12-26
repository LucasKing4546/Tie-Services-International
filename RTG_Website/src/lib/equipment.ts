/**
 * The standard-design vocabulary and helpers, shared by the finder
 * (EquipmentFinder.astro), the machine pages (pages/equipment/designs/) and
 * the homepage form that links into the finder (FinderEntry.astro). The
 * label keys are the values the finder reads from the query string.
 */
import { EQUIPMENT, type EquipmentApp, type EquipmentDrive, type EquipmentItem } from '@data/equipment';
import { EXTRA, designSlug } from '@data/designs.js';
import { page } from '@data/pages';
import type { EquipmentRange, WinchType } from '@lib/finder-state.js';

export { designSlug };

/** Every standard design, in the generator's order: load, then capacity. */
export const DESIGNS: EquipmentItem[] = [...EQUIPMENT, ...EXTRA].sort(
  (a, b) => (a.wllKg ?? Infinity) - (b.wllKg ?? Infinity) || (a.capM ?? 0) - (b.capM ?? 0),
);

export const EQUIPMENT_RANGES: Record<EquipmentRange, { label: string; pageId: string }> = {
  winch: { label: 'Winches', pageId: 'E-01' },
  lars: { label: 'Launch and recovery systems', pageId: 'E-02' },
  tensioner: { label: 'Cable handling systems', pageId: 'E-04' },
  hpu: { label: 'Hydraulic power units', pageId: 'E-05' },
};

export const WINCH_TYPES: Record<WinchType, string> = {
  geotech: 'Geotechnical and coring',
  survey: 'Survey and oceanographic',
  seismic: 'Seismic',
  rov: 'ROV, tow and umbilical',
  mooring: 'Mooring and utility',
};

export const EQUIPMENT_APPS: Record<EquipmentApp, string> = {
  survey: 'Survey',
  geotech: 'Geotechnical',
  seismic: 'Seismic',
  rov: 'ROV and subsea',
  mooring: 'Mooring and tow',
  lift: 'Lift and utility',
  cable: 'Cable lay',
};

export const EQUIPMENT_DRIVES: Record<EquipmentDrive, string> = {
  electric: 'Electric',
  hydraulic: 'Hydraulic',
  'electro-hydraulic': 'Electro-hydraulic',
};

/** Minimum working load bands, Te. Bands, not a slider: most designs sit
 *  under 5 Te, so a linear slider would spend nearly all its travel on a
 *  handful of rows. */
export const EQUIPMENT_LOADS = [1, 5, 15, 30];

export const formatLoad = (kg: number): string => (kg < 1000 ? `${kg} kg` : `${Number((kg / 1000).toFixed(2))} Te`);

/** "Electric · Survey": a design's drive and duties, for the line under its name. */
export const designTags = (e: EquipmentItem): string =>
  [e.drive && EQUIPMENT_DRIVES[e.drive], ...e.apps.map((a) => EQUIPMENT_APPS[a])].filter(Boolean).join(' · ');

/** The datasheet number a page cites: "DS38 and DS38A" is one design, DS38.
 *  Empty for the one design that has none. */
export const designNumber = (e: EquipmentItem): string => e.code.split(' ')[0];

export const designPageId = (e: EquipmentItem): string => `D-${designSlug(e)}`;

export const designHref = (e: EquipmentItem): string => `${page('E-00').slug}designs/${designSlug(e)}/`;

/** The request form carrying this design's name (lib/forms.ts pre-fills the
 *  field): a datasheet, or a quotation for a design with no datasheet number.
 *  Never a file: datasheets stay gated (CLAUDE.md §5.3). */
export const designRequest = (e: EquipmentItem): { href: string; label: string } => ({
  href: `${page(e.code ? 'R-01' : 'X-03').slug}?equipment=${encodeURIComponent(`${e.code} ${e.name}`.trim())}`,
  label: e.code ? 'Request datasheet' : 'Request a quotation',
});
