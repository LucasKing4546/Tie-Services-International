// Pages that exist in the built site but aren't part of the Page Map workbook
// (the 404 and one machine page per standard design). Kept separate from src/data/pages.ts (auto-generated
// — never hand-edit) so npm run pagemap never touches this file, and so
// scripts/audit-seo.mjs — which regex-scans pages.ts for duplicate titles/slugs —
// can't raise a false duplicate against these records.
import type { PageMeta } from './pages';
import type { EquipmentItem } from './equipment';
import { DESIGNS, designHref, designNumber, designPageId, formatLoad } from '@lib/equipment';

/** Title, heading and description formulas approved in
 *  docs/equipment-seo-drafts.md. An empty figure is left out. */
const designPage = (e: EquipmentItem): PageMeta => {
  const number = designNumber(e);
  const label = [number, e.name].filter(Boolean).join(' ');
  const figures = [
    e.wllKg && `${formatLoad(e.wllKg)} working load`,
    e.cap && `${e.cap} cable capacity`,
    e.speed && `${e.speed} m/min line speed`,
  ].filter(Boolean).join(', ');
  return {
    id: designPageId(e),
    section: 'Equipment',
    name: label,
    slug: designHref(e),
    template: 'Product', // never dispatched through the template router
    avatar: 'AV01',
    access: 'Open',
    priority: 'P3',
    title: `${label} | RTG`,
    description: `RTG standard design${number && ` ${number}`}: ${e.name}.${figures && ` ${figures}.`}`,
    h1: e.name,
    primaryKeyword: null,
    secondaryKeywords: [],
    schema: 'Product',
    ogBrief: null,
    blocks: [],
    cta: null,
    words: null,
    source: 'New',
    status: 'Done',
  };
};

export const OFF_MAP_PAGES: PageMeta[] = [
  {
    id: 'X-404',
    section: 'System',
    name: 'Page not found',
    slug: '/404/',
    template: 'Legal', // never dispatched through the template router
    avatar: 'ALL',
    access: 'Open',
    priority: 'P3',
    title: 'Page Not Found | RTG',
    description: 'The page you were looking for does not exist. Find your way back to the equipment range, sectors we serve or contact RTG directly.',
    h1: 'That page is not on this deck.',
    primaryKeyword: null,
    secondaryKeywords: [],
    schema: 'WebPage',
    ogBrief: null,
    blocks: [],
    cta: null,
    words: null,
    source: 'New',
    status: 'Done',
  },
  ...DESIGNS.map(designPage),
];

export const OFF_MAP_IDS = new Set(OFF_MAP_PAGES.map((p) => p.id));
