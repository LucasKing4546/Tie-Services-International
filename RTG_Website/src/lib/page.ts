/**
 * Resolves a page id against the workbook first, then the off-map records
 * (404 and the machine pages). Base.astro uses this instead of calling page()
 * directly so it can tell the two apart and force noindex on off-map pages.
 */
import { page as lookupPage, type PageMeta } from '@data/pages';
import { OFF_MAP_PAGES, OFF_MAP_IDS } from '@data/pages-extra';

const BY_ID = new Map(OFF_MAP_PAGES.map((p) => [p.id, p]));

export interface ResolvedPage {
  p: PageMeta;
  /** True for pages outside the Page Map workbook (404, machine pages) — always noindex. */
  offMap: boolean;
}

export function resolvePage(id: string): ResolvedPage {
  if (OFF_MAP_IDS.has(id)) {
    const p = BY_ID.get(id);
    if (!p) throw new Error(`Unknown off-map page id "${id}". Check src/data/pages-extra.ts.`);
    return { p, offMap: true };
  }
  return { p: lookupPage(id), offMap: false };
}
