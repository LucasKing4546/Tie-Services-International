# Task E: equipment pages restructure (decisions, 2026-11-30)

**Status: confirmed by the user on 2026-11-30, including the search facets for
DS63 (ROV, hydraulic) and the 10 Te unit (none beyond its range). Built on
2026-11-30 from `docs/equipment-plan.md`.**

Agreed in a question session. Source: Canva deck `DAHcNR8uI7M`, page 4, plus the
"Portable and containerised spreads" block at the end of page 3.
Nothing deploys until the whole restructure (all tasks) is done.

## The user's brief
- Keep the format, take down the preview pages, and give each piece of equipment
  one private page, reached from the search.
- Clicking Winches (or another category) in the search shows the types from the
  current pages, as in "Everything in winches".
- Every equipment type page has the search, not "Standard designs in this family".

"Preview pages" means the sample machine blocks (photo and spec table) on today's
type pages. They move to each machine's own page.

## Pages and addresses
Overview plus six ranges, numbered in Canva order.

| ID | Name | Address |
|---|---|---|
| E-00 | Equipment overview | `/equipment/` |
| E-01 | Winches | `/equipment/winches/` |
| E-02 | Launch and recovery systems | `/equipment/launch-recovery-systems/` |
| E-03 | Cranes and lifting | `/equipment/cranes-lifting/` |
| E-04 | Cable tensioners | `/equipment/cable-pipe-tensioners/` (changed) |
| E-05 | Hydraulic power units | `/equipment/power-units/` |
| E-06 | Portable and containerised spreads | `/equipment/portable-containerised/` |

- Removed: the five winch type pages and Handling systems. Winch types are only
  choices inside the search.
- Links to a removed winch page open Winches with that type selected.
- Section names are used for cards, headings and search. The two different tile
  names in the deck are treated as slips.
- No redirects: the new site has never been public.

## Machine pages
- One per standard design, at `/equipment/designs/ds01/`.
- Hidden: `noindex`, not in the sitemap, not in menus. Reached from the search or
  a direct link. They are not access-controlled: anyone with the link can open one.
- Content: what the data holds now (name, datasheet number, drive, applications,
  load, cable capacity, line speed). The 12 designs with a spec table also get the
  table (unchanged) and its current photos. No invented text, no empty photo boxes.
- Bottom: "Request datasheet" and a link back to the search for that range. No
  contact section.
- DS63 (3.5 Te ROV umbilical winch) and the 10 Te cable tensioner get pages and
  join the search, making **93 designs**. The 10 Te unit has no datasheet number;
  its page offers a quotation request instead.

## Search
- On the overview (nothing selected) and on all six range pages.
- A range page starts with its range selected. Visitors can use every filter,
  pick another range or choose All.
- Range choices: Winches, Launch and recovery systems, Cable tensioners,
  Hydraulic power units. Cranes and Portable have no designs, so they are not
  choices; their pages show the search with nothing selected.
- Only Winches opens a second row: Geotechnical and coring; Survey and
  oceanographic; Seismic; ROV, tow and umbilical; Mooring and utility.
- The application, drive, working load, cable capacity and text filters stay.

| Range | Designs |
|---|---|
| Winches | 68: geotechnical 9, survey 20, seismic 7, ROV 3, mooring 26, no type 3 (DS07, DS49A, DS15) |
| Launch and recovery | 18: 12 now under LARS, plus DS67, DS49, DS42, DS47, DS43 and DS61 |
| Cable tensioners | 3: DS57, DS59, 10 Te unit |
| Hydraulic power units | 4 |

## Text
- Canva text replaces the old equipment text completely. Copied exactly; only
  clear typos fixed. Spec tables move to machine pages unchanged.
- The deck's stray note "Photo TN6" (Tensioners) is left out. "Option" is **kept**:
  it is the deck's label under "Containerised" on Power units (corrected
  2026-11-30; an earlier question wrongly placed it in Tensioners).
- Highlight figures with no label in the deck show the value alone. Spec table
  footnotes stay unchanged.
- Winches are **240 kg to 48 t**, not the deck's 100 t.
- The design count reads **93**, calculated from the list, and "with datasheets"
  is dropped (overview and homepage search box).
- Browser titles, search descriptions, keywords and photo alt text: Claude drafts
  from Canva wording only; the user approves before they are applied.
- No visible photo captions.

## Layout
- Canva sets content and structure only; the site keeps its look.
- Range page: heading and intro over one background photo (the current hero style,
  as on Sectors, not side by side); the four highlight figures; "What we build" and "How we build it"; other photos; search; figures
  strip; footer.
- Overview: heading and intro; six range cards (Canva's figure, one line, photo);
  search; figures strip; footer.
- No intro buttons and no closing contact section on the overview or range pages.

## Photos
Source: `canva-pictures.zip`. File order was checked against element positions on
Canva page 4. The user confirmed page-04_10 (looks AI-generated) is real, and that
page-04_14 is used as it is despite its "romica engineering" / "REL" lettering.

| Range | Behind heading | Below |
|---|---|---|
| Winches | 04_12 | 04_07, _08, _09, _10, _11 |
| Launch and recovery | 04_13 | 04_14, _15, _16 |
| Cranes | 04_18 | 04_17, _19, _20, _21 |
| Cable tensioners | 04_04 | 04_22, _23 |
| Power units | 04_26 | 04_24, _25, _27, _28, _29 |
| Portable | 03_27 | 03_26 (same picture as 04_06: show once) |

Overview and homepage cards: Winches 04_01, Launch and recovery 04_03, Cranes
04_02, Tensioners 04_04, Power units 04_05, Portable 04_06.

On 2026-11-30, after the build, the user also kept page-04_22 and page-04_29,
which show the old "Romica Engineering" name. On the 12 machine pages with a spec
table, "Key figures" leaves out load, cable capacity and line speed, because the
table states them (the two sources round differently, and DS83 lists capacity by
cable size).

## Elsewhere
- Homepage equipment list: same six names, Canva's one-line tile text (winches at
  48 t) and the overview photos. Menus and other links updated.
- E-09 goes, which removes the wrong "Diver basket" link to S-06.

## Build order
**Plan now, build later.** Sectors is being built in another session
(`docs/sectors-plan.md`). The Equipment plan is written without touching code,
re-checked against the finished and committed Sectors code, and approved by the
user before any Equipment code changes.

## For the planner
- **ID reuse collides.** New E-02 is Launch and recovery, but `e-02.mdx` and
  `IMG-E02-*` are geotechnical winches, whose tables and photos move to the DS01,
  DS38 and DS61 machine pages. `IMG-E07-*`, `IMG-E10-*` and the refs in `home.ts`
  have the same problem. Move tables and photos off the old IDs before any file or
  photo ref is reused.
- The 10 Te unit has no datasheet number, so its address needs another slug.
- Build on the Sectors finder work (`src/lib/finder-state.js`: a preset that does
  not write the address). Extend that pattern to a range preset and the winch type
  row. Sectors also edits `Hub.astro`, `home.ts`, `media.ts`, `MediaBand.astro`
  and the page-map workbook.
- `FamilyDesigns.astro` holds the `#ds..` anchors that `designLink()` targets.
  Every search row must link to its machine page instead.
- Machine pages are not page-map rows: `[...slug].astro` only walks `PAGES`, and
  `Base.astro` throws on an unknown `pageId`. Both audits must handle them.
- `equipment.ts` is generated and its `family` field holds the old IDs. The source
  workbook is not in the repo: ask the user for its path, or map ranges in code.
- DS63 and the 10 Te unit need a source outside the generated file. Facets: DS63
  ROV, hydraulic; 10 Te none beyond its range.
- The pairing of highlight figures with their labels is unclear in the flattened
  Canva text: take it from element positions. Never commit a Canva transaction.
- Check `datasheetPageId` / `?equipment=` prefill and the sticky request bar when
  the spec tables move.
