# Task S: implementation plan (2026-11-30, approved 2026-11-30)

Decisions: `sectors-restructure.md`. Draft texts: `sectors-seo-drafts.md` (not yet
approved). Planner output, checked and corrected.

## Open before building
- Approval of this plan and of the draft texts (which now include the OG image
  briefs).
- Main photo (settled 2026-11-30): it stays **behind** the heading, as the site
  does now (`hero.media`).

## Steps (2 to 4 must land together or the build breaks)
1. **Photos** (`src/assets/sectors/`, `src/data/media.ts`). Copy `page-03_01` to
   `_25`: `s00-a..f` = `_01.._06`; `s0N-a` = main photo, `-b..` = the others.
   Crop the **top** 130 px off `_13` and `_16` (slide numbers; a right crop cuts
   the liferaft in `_16`). Run `npm run strip-exif`. Remove the 16 old sector
   imports, entries and files (used only by the S pages and `home.ts`). Register
   `IMG-S00-A..F`, `IMG-S0N-A..`. Update the provenance note in `media.ts`.
2. **Workbook**, then `npm run pagemap`. Rewrite rows S-00 to S-06 in Canva order
   (row order sets card order), delete S-07. S-00 H1: "Deck machinery for your
   application" (typo fix agreed in Q3). Sector H1s are the Canva headings.
   Edit through Excel itself (COM from PowerShell), keeping a backup copy in the
   scratchpad: SheetJS write-back loses styles, widths and validation.
   `git diff src/data/pages.ts` must touch S rows only.
3. **Content.** Delete `s-07.mdx`. Rewrite `s-01..06.mdx`: Canva intro as `lede`,
   `hero.media`, `media`, `finderApps`; remove `related` and
   `hero.ctas`; body `## What we supply` and `## Key requirements`, four items
   each. Drop the Canva labels ("TYPICAL EQUIPMENT", "WHAT MATTERS", "S-0N ·").
   `s-00.mdx`: Canva lede, no `hero.ctas`, `proofBar: true`, `media` = six banner
   photos, `cards` = six `{pageId, blurb: tile line}` matched by meaning (the
   extracted order is scrambled), body `## Six market sectors, one engineering and
   manufacturing base` plus its paragraph.
4. **Schema** (`src/content.config.ts`): add `finderApps`, an enum array
   defaulting to `[]`. Do not import `@lib/equipment` there.
5. **Finder preset.** New plain-JS `src/lib/finder-state.js` (`tokens`,
   `initialApp`, `appMatches`, `appParam`); `EquipmentFinder.astro` takes
   `apps = []`. `render()` calls `replaceState` on load, so `appParam` must write
   nothing while the state equals the preset, and `app=` for All so a reload keeps
   All. With no preset (Equipment page) behaviour is exactly as today. A chip
   click narrows to one value.
6. **`MediaBand.astro`:** add `captions = true`; false drops the `figcaption`
   (the brief stays as `alt`).
7. **`Sector.astro`:** hero, lists, `MediaBand captions={false}`,
   `EquipmentFinder apps={data.finderApps}`, `PageEnding` with proof bar. Remove
   "Related equipment".
8. **`Hub.astro`:** `const band = data.media.length > 1` (only S-00). If so, the
   six-photo row after the hero (design it with impeccable) and the body in a
   plain `Section`, not `FeatureRow`. Other hubs unchanged.
9. **`home.ts`:** six `SECTORS` entries (Canva name and tile line, new address,
   main photo). Menus only link `/sectors/`, so no change.
10. **Docs:** update `CLAUDE.md` for the new copy source, page count and six
    sectors; run `graphify update .`.

No change: OG image handling, `astro.config.mjs`, audit scripts, E-09.

## Check to leave behind
`scripts/check-finder.mjs` (`npm test`), `node:assert`: no preset writes no
parameter; a valid `?app=` works and an unknown one falls back to All; a preset
loads without writing the URL; match-any works; All writes `app=` and survives a
reload.

## Verify
`node scripts/check-finder.mjs`, `npm run check`, `npm run build`. Only `/sectors/`
and six sector addresses are built. In the browser: `/sectors/cable-lay/` shows 3
designs with an unchanged URL, narrows on a chip, All survives reload;
`/equipment/` behaves as before, including `?app=survey#finder`. Check keyboard,
focus, one h1, no captions.

## Notes
- Without JavaScript a sector page lists all designs.
- Old sector photos remain only in git history after step 1.
- E-09's card opens Towing until task E. Fix before deployment.
