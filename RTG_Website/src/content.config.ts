import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { PAGES } from './data/pages';

const IDS = new Set(PAGES.map((p) => p.id));
const knownId = (label: string) =>
  z.string().refine((v) => IDS.has(v), (v) => ({ message: `${label}: unknown page id "${v}"` }));

/** A same-site path: one leading slash, so "//host" and "/\host" (which a
 *  browser reads as another site) and "javascript:" can't be pasted in. */
const sitePath = z.string().regex(/^\/(?![/\\])/, 'must be a same-site path starting with a single "/"');

const link = z.object({
  label: z.string(),
  href: sitePath,
});

/** A card either points at a workbook page (preferred — title/href/blurb are
 *  derived from PageMeta by the template) or carries its own title + href. */
const card = z
  .object({
    pageId: z.string().optional(),
    title: z.string().optional(),
    blurb: z.string().optional(),
    href: sitePath.optional(),
    meta: z.string().optional(),
    cta: z.string().optional(),
    /** Photograph for this card, instead of the target page's own. */
    ref: z.string().optional(),
  })
  .superRefine((c, ctx) => {
    if (!c.pageId && !(c.title && c.href)) {
      ctx.addIssue({ code: 'custom', message: 'card needs either pageId, or title + href' });
    }
    if (c.pageId && !IDS.has(c.pageId)) {
      ctx.addIssue({ code: 'custom', message: `card: unknown pageId "${c.pageId}"` });
    }
  });

const imgBrief = z.object({
  /** Image Brief ref from the workbook, e.g. 'IMG-05' */
  ref: z.string(),
  brief: z.string(),
  /** CSS aspect-ratio, e.g. '4/3'. Defaults to 4/3 in ImageSlot.astro. */
  ratio: z.string().optional(),
  /** Background removed; FeatureRow lets it fill the section's height. */
  cutout: z.boolean().optional(),
  /** Hero only: CSS object-position, e.g. '50% 22%'. */
  position: z.string().regex(/^\d{1,3}% \d{1,3}%$/, 'position like "50% 22%"').optional(),
});

/** One spec table. A page can carry several, one per item
 *  (a certifications page, for instance). */
const specTable = z.object({
  caption: z.string().default('Representative specification'),
  /** Short name for the jump link above the tables, when the caption up to
   *  its first comma is too long or the same as another table's. */
  label: z.string().optional(),
  /** RTG datasheet number this table is drawn from. The equipment finder
   *  uses it to link a design straight to this table on its page. */
  datasheet: z.string().regex(/^DS\d+[A-Z]?$/, 'datasheet number like "DS83"').optional(),
  rows: z
    .array(
      z.object({
        k: z.string(),
        /** The literal string "TO SUPPLY" renders <Gap> instead of raw text —
         *  never write HTML into frontmatter. See CLAUDE.md §6: publish the
         *  box, not the arrangement inside it — no drum core diameter, drum
         *  length, flange diameter, or component make/part number. */
        v: z.string(),
        note: z.string().optional(),
      }),
    )
    .min(1),
  footnote: z.string().optional(),
  /** Photographs of this configuration; the first sits beside the table. */
  media: z.array(imgBrief).default([]),
});

const formField = z
  .object({
    label: z.string(),
    name: z.string().regex(/^[a-z][a-z0-9_]*$/, 'field name must be lower_snake_case'),
    // 'file' is C-09's upload form (multiple files; the form switches to
    // multipart encoding when any field is a file).
    type: z.enum(['text', 'email', 'tel', 'number', 'date', 'textarea', 'select', 'checkboxes', 'file']).default('text'),
    /** Populated only when type is 'select' or 'checkboxes'. */
    options: z.array(z.string()).default([]),
    hint: z.string().optional(),
    required: z.boolean().default(false),
  })
  .refine((f) => f.type !== 'select' || f.options.length > 0, {
    message: 'a select field needs options',
    path: ['options'],
  })
  .refine((f) => f.type !== 'checkboxes' || (f.options.length > 0 && !f.required), {
    // lib/forms.ts has no "tick at least one" check, so a required group would never be enforced.
    message: 'a checkboxes field needs options and cannot be required',
    path: ['type'],
  });

/**
 * Page bodies. One MDX file per page, named after its Page Map id in lower
 * case (e.g. s-02.mdx). SEO metadata does NOT live here — it comes from
 * src/data/pages.ts so the workbook stays the single source of truth.
 * .strict() enforces that: an unrecognised key (a stray `title`,
 * `description` or `h1` pasted into frontmatter) fails content loading
 * instead of silently vanishing.
 *
 * Structured block fields are one flat object shared across all 17
 * templates rather than a per-template discriminated union — see the
 * template design notes. List fields default to [] so templates can .map()
 * under strict TypeScript with no null guards; .optional() is reserved for
 * fields whose absence is meaningful (a case study with no client name yet,
 * a product with no article dates).
 */
const pages = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/pages' }),
  schema: z
    .object({
      // ---- core ----
      pageId: knownId('pageId'),
      /** Optional deck shown under the H1 */
      lede: z.string().optional(),
      /** Marks copy that is still a brief rather than final text */
      draft: z.boolean().default(false),
      updated: z.coerce.date().optional(),

      // ---- shell ----
      eyebrow: z.string().optional(),
      hero: z
        .object({
          media: imgBrief.optional(),
          ctas: z.array(link).default([]),
          tall: z.boolean().default(false),
        })
        .default({}),
      /** Show the site-wide proof bar. Templates supply their own default
       *  when this is left unset. */
      proofBar: z.boolean().optional(),

      // ---- generic blocks — any template may use any of these ----
      cards: z.array(card).default([]),
      tags: z.array(z.string()).default([]),
      specs: z.array(specTable).default([]),
      notes: z.array(z.object({ heading: z.string().optional(), body: z.string() })).default([]),
      quotes: z
        .array(z.object({ text: z.string(), attribution: z.string(), context: z.string().optional() }))
        .default([]),
      steps: z
        .array(
          z.object({
            n: z.string().optional(),
            title: z.string(),
            body: z.string().optional(),
            points: z.array(z.string()).default([]),
            /** Picture-background treatment for a step rendered as a
             *  carousel card (Ladder.astro's scope ladder). Unset for every
             *  other StepList consumer's plain numbered rows. */
            media: imgBrief.optional(),
          }),
        )
        .default([]),
      faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
      stats: z
        .array(z.object({ value: z.string(), label: z.string().default(''), accent: z.boolean().default(false) }))
        .default([]),
      media: z.array(imgBrief).default([]),
      /** Service: photo groups after the body, in order; a heading renders as
       *  an h2 over its group. */
      galleries: z.array(z.object({ heading: z.string().optional(), items: z.array(imgBrief).min(1) })).default([]),
      /** L-00 only: heading over its numbered list of pages. */
      listHeading: z.string().optional(),
      /** Sector template: the applications its equipment finder pre-selects.
       *  The keys of EQUIPMENT_APPS (lib/equipment.ts). */
      finderApps: z
        .array(z.enum(['survey', 'geotech', 'seismic', 'rov', 'mooring', 'lift', 'cable']))
        .default([]),
      /** Product (equipment range) template: the range its finder pre-selects.
       *  Absent for a range with no standard design. */
      finderRange: z.enum(['winch', 'lars', 'tensioner', 'hpu']).optional(),
      /** Page ids resolved to cards via page() — used instead of hand-typed
       *  cards wherever the choice is editorial but the facts are the map's. */
      related: z.array(knownId('related')).default([]),
      featured: card.optional(),
      /** Overrides PageMeta.blocks in the draft-outline panel when a page
       *  needs a different working outline than the workbook block list. */
      outline: z.array(z.string()).default([]),
      cta: z
        .object({
          /** Optional: a page may close on its two buttons alone. */
          heading: z.string().optional(),
          body: z.string().optional(),
          primary: link,
          secondary: link.optional(),
        })
        .optional(),

      // ---- template-specific ----
      /** Form template. Field schemas are transcribed from the reference
       *  build's FORMS list — see research/rtg-website/rtg-website/
       *  site_build/site_data.py:1406. No backend exists yet (CLAUDE.md §5.2):
       *  `action` defaults to '#', and the honeypot field is emitted by
       *  EnquiryForm.astro itself, never written per page. */
      form: z
        .object({
          intro: z.string().optional(),
          fields: z.array(formField).min(1),
          submit: z.string().default('Send'),
          consent: z.boolean().default(true),
          /** "What happens next" steps. Defaults to the reply line alone;
           *  only forms that issue documents add the datasheet/GA steps. */
          next: z.array(z.string()).optional(),
          // '#' until a backend exists; only ever a same-site path, so a
          // pasted value can't send enquiry data to another host
          action: z.union([z.literal('#'), sitePath]).default('#'),
        })
        .optional(),

      /** Case, Guide, Policy, Article — anything rendering an Article JSON-LD node. */
      article: z
        .object({
          published: z.coerce.date().optional(),
          revised: z.coerce.date().optional(),
          author: z.string().default('Romica Tie Group'),
        })
        .optional(),

      /** Case template. client/vessel stay unset until permission to name
       *  them is confirmed in research/ (CLAUDE.md §5.7) — never invent one. */
      caseStudy: z
        .object({
          client: z.string().optional(),
          vessel: z.string().optional(),
          year: z.string().optional(),
          headline: z.object({ value: z.string(), label: z.string() }),
          sector: z.string().optional(),
        })
        .optional(),

      /** Contact template (X-01). */
      offices: z
        .array(
          z.object({
            name: z.string(),
            country: z.string(),
            addressLines: z.array(z.string()).default([]),
            phone: z.string().optional(),
            email: z.string().optional(),
            people: z
              .array(z.object({ name: z.string(), role: z.string(), email: z.string().optional() }))
              .default([]),
          }),
        )
        .default([]),

      /** Contact template (X-02, agents by region). */
      agents: z
        .array(
          z.object({
            region: z.string(),
            company: z.string(),
            country: z.string(),
            email: z.string().optional(),
            phone: z.string().optional(),
          }),
        )
        .default([]),

      /** Careers template. A JobPosting node is emitted per vacancy — never
       *  when this is empty, since a JobPosting with no real datePosted /
       *  validThrough is a Search Console error, not a harmless placeholder. */
      vacancies: z
        .array(
          z.object({
            title: z.string(),
            discipline: z.string(),
            location: z.string(),
            employmentType: z.string().default('FULL_TIME'),
            summary: z.string(),
            posted: z.coerce.date().optional(),
            validThrough: z.coerce.date().optional(),
          }),
        )
        .default([]),
    })
    .strict(),
});

export const collections = { pages };
