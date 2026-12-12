/**
 * Collection helpers used by templates. Wraps astro:content's getCollection
 * so a template can resolve a page id (or a hub's children) to its MDX body
 * without repeating the lookup-or-throw pattern everywhere.
 *
 * No caching layer of our own — getCollection() already reads from
 * astro:content's in-memory store cheaply, and our own cache would go stale
 * across a dev-server session whenever an MDX file changes.
 */
import { withFigs } from '@data/site.js';
import { getCollection } from 'astro:content';
import { page as lookupPage, childrenOf, type PageMeta } from '@data/pages';
import { sentenceCase, type CardItem, type PageData, type PageEntry } from './blocks';

/** Markers of a page that is still a working outline. Base.astro noindexes
 *  on this; astro.config.mjs keeps the same pages out of the sitemap. */
export const UNFINISHED = /<Gap\b|TO SUPPLY/;

async function byId(pageId: string): Promise<PageEntry | undefined> {
  const entries = await getCollection('pages', (e) => e.data.pageId === pageId);
  return entries[0];
}

/** Resolves a page id to its MDX body. Throws (naming the id) if the body
 *  is missing — getStaticPaths should have caught that already. */
export async function entryFor(pageId: string): Promise<PageEntry> {
  const entry = await byId(pageId);
  if (!entry) {
    throw new Error(`No content entry for "${pageId}". Create src/content/pages/${pageId.toLowerCase()}.mdx`);
  }
  return entry;
}

export async function entriesFor(ids: string[]): Promise<PageEntry[]> {
  return Promise.all(ids.map((id) => entryFor(id)));
}

/** The direct children of a hub, paired with their MDX bodies — what Hub.astro
 *  uses instead of a hand-written card list, so a new child page under a hub
 *  slug appears automatically once its Page Map row exists. */
export async function childEntries(slug: string): Promise<{ page: PageMeta; entry: PageEntry }[]> {
  const children = childrenOf(slug);
  return Promise.all(children.map(async (page) => ({ page, entry: await entryFor(page.id) })));
}

/** Resolves one frontmatter `card` entry into a render-ready CardItem. If
 *  `pageId` is set, title/href/blurb default from the workbook page and can
 *  still be overridden per field. content.config.ts guarantees either
 *  `pageId`, or `title`+`href`, is present. */
export function cardFrom(item: PageData['cards'][number]): CardItem {
  if (item.pageId) {
    const p = lookupPage(item.pageId);
    return {
      title: item.title ?? sentenceCase(p.name),
      href: item.href ?? p.slug,
      blurb: withFigs(item.blurb) ?? p.description,
      meta: item.meta,
      cta: item.cta,
      ref: item.ref,
    };
  }
  return {
    title: item.title as string,
    href: item.href as string,
    blurb: withFigs(item.blurb),
    meta: item.meta,
    cta: item.cta,
    ref: item.ref,
  };
}

/**
 * Does this page have a body worth rendering a section for? Checked here
 * rather than in CSS: :empty does not match an element containing
 * whitespace, and Astro's rendered <div class="prose"> always contains at
 * least a newline, so no :has()/:empty selector can see an "empty" body.
 */
export function hasBody(entry: PageEntry): boolean {
  return (entry.body ?? '').trim().length > 0;
}

/**
 * Is this body a short introduction (a few paragraphs, no headings) or a
 * document (its own `##` sections)? Decides the layout: an intro reads well
 * as two columns; a multi-section body would leave only its first heading
 * in the left column and everything else stacked in the right one, so it
 * runs as one column instead.
 */
export function isIntro(entry: PageEntry): boolean {
  const body = entry.body ?? '';
  return !/^##\s/m.test(body) && body.trim().length > 0;
}

/** Share `items` across `count` rows as evenly as they go, in order. */
export function spread<T>(items: T[], count: number): T[][] {
  return Array.from({ length: count }, (_, i) =>
    items.slice(Math.round((i * items.length) / count), Math.round(((i + 1) * items.length) / count)));
}

/** Fix each step's number before the list is split across rows. */
export function numbered<T extends { n?: string }>(steps: T[]): T[] {
  return steps.map((s, i) => ({ ...s, n: s.n ?? String(i + 1).padStart(2, '0') }));
}
