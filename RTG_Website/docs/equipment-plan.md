# Task E: implementation plan (2026-11-30, approved by the user 2026-11-30)

Decisions: `equipment-restructure.md` (confirmed). Planner output, checked and
corrected. **Build only after Sectors is fully committed and this plan is approved.**

## Findings that shape the plan
- **Counts match: 93.** Range comes from `type` first (`winch` is Winches, `hpu` is
  HPU, `lars` is Launch and recovery; `other` rows go to Cable tensioners if
  `family` is E-10, to Launch and recovery if E-09). Winch type comes from
  `family`, not `apps` (E-02 geotechnical, E-03 survey, E-04 seismic, E-05 ROV,
  E-06 mooring; otherwise none). Winches 68 (9, 20, 7, 3 with DS63, 26, none 3:
  DS07, DS49A, DS15), Launch and recovery 18, tensioners 3, HPU 4.
- Traps: DS15 is family E-10 but a winch. DS86, DS04, DS40 and DS85 have a
  lift or geotechnical first application but family E-06.
- **`family` holds old page IDs that will mean other pages.** Every
  `page(e.family)` call goes. `family` becomes a legacy grouping key read only by
  `rangeOf`/`winchTypeOf`. `build-equipment.mjs` keeps writing the same values;
  update its comments and the emitted header comment.
- Old photo refs also appear in `home/Conditions.astro` (`IMG-E02-A`),
  `Statement.astro` (`IMG-E02-D`) and `TierLadder.astro` (`IMG-E07-B`).
  `LifecycleSteps.astro` imports `e00-deck-spread.jpg`: keep that file.
  `IMG-E06-B` is already unused.
- Links to removed pages: only cards in `e-00`, `e-01`, `e-09.mdx` and one row in
  `home.ts`, all rewritten or deleted.
- The audits hardcode no page count. Pages go from 69 to 63 (Hub 11 to 9,
  Product 10 to 6).

## Step 0: re-check against the committed Sectors code
**Done 2026-11-30 at `f81ac67f`: all assumptions hold.** `npm test` passes,
`npm run check` has 0 errors, `npm run build` passes both audits (47 warnings).
That last commit removed the `PageHero` `aside` slot and the `Hub.astro` collage
(a hub's extra `media` now shows as an uncaptioned `MediaBand`), and added
`hero.media.position` for the crop. No step changes. Run item 8's search again
before commit 3.

1. `git status` shows no Sectors file modified.
2. `src/lib/finder-state.js` still exports `tokens`, `initialApp`, `appMatches`,
   `appParam` with the behaviour in `scripts/check-finder.mjs`; `npm test` passes.
3. `EquipmentFinder.astro` takes `apps`; the `type` facet is still `TYPES`.
4. `MediaBand.astro` has `captions`; `Sector.astro` is hero, lists, MediaBand,
   finder, PageEnding with proof bar.
5. `content.config.ts` has `finderApps`; `stats.label` required; `card` has no
   `ref`. If Sectors added its own card photo or `PhotoList` option, reuse it.
6. `Hub.astro`: the overview photo layout, and the
   `E-00 ? <EquipmentFinder/> : <FamilyDesigns/>` line.
7. Shapes of `home.ts` and `media.ts`; the workbook method (Excel COM, backup).
8. Search again for `E-0[0-9]|E-1[0-2]`, `/equipment/`, `IMG-E`, `?type=`, `#finder`.
9. `PageHero` draws no placeholder plate without `media` (E-00, machine pages).

## Commit 1: design data, machine pages, finder links
1. New `src/data/designs.js` (plain JS, importable by Node and Astro):
   - `EXTRA`, the two designs not in the generated file:
     - DS63 "Hydraulic umbilical winch": winch, `apps:["rov"]`, hydraulic,
       3,586 kg, 1,600 m, 40 m/min, family E-05 (figures from its table).
     - "10 Te cable tensioner": no code, other, no applications, no drive,
       10,000 kg, 20 m/min, family E-10. Slug `10-te-cable-tensioner`; datasheet
       column "—"; link "Request a quotation" to X-03 with `?equipment=` prefilled.
   - `SPECS`: slug to the 12 spec tables, moved unchanged from `e-0X.mdx`.
2. `git mv` table photos to `src/assets/designs/<slug>-<letter>.jpg` and re-key in
   `media.ts`, keeping order (old ref in brackets):
   DS01 A-C (E02-D, -A, -E); DS38 A-C (E02-G, -C, -F); DS61 A (E02-B); DS83 A-C
   (E03-B, -C, -A); DS11 A-C (E04-A, -B, -C); DS63 A-B (E05-A, -B); DS74 A-C
   (E06-C, -D, -E); DS80 A (E06-A); DS96 A-C (E07-B, -C, -D); DS33 A (E07-A);
   10 Te A-B (E10-A, -B); DS57 the same two files, B then A.
   Repoint `Conditions`, `Statement`, `TierLadder` (DS01-B, DS01-A, DS96-A),
   `home.ts` and old e-0X heroes. Delete `e06-ds80-side.jpg` and its entry.
3. Remove `specs:` and `product:` from `e-02` to `e-07` and `e-10.mdx`.
4. `finder-state.js`: add `rangeOf(e)` and `winchTypeOf(e)`. `rangeOf` throws on a
   row it cannot map.
5. `lib/equipment.ts`: add `DESIGNS = [...EQUIPMENT, ...EXTRA]` (generator's sort),
   `designSlug`, `designHref`; delete `specTableLinks`, `designLink`,
   `designAnchor`, `familyFigs` and the `astro:content` import.
   `datasheetRequest` returns the quote link when there is no code.
6. **Delete `FamilyDesigns.astro` now** (it imports the deleted functions), with
   its use in `Hub.astro` and `Product.astro` and its CSS. (Planner had this in
   commit 3, which would break the build here.)
7. `pages-extra.ts`: one off-map `PageMeta` per design (`D-<slug>`, section
   Equipment, schema Product). Off-map pages already get `noindex`. Titles and
   descriptions follow the approved formula in `equipment-seo-drafts.md`.
8. New `src/pages/equipment/designs/[design].astro`: `PageHero` without photo or
   buttons; a facts table from non-empty data only; for the 12 tabled designs one
   `FeatureRow` (photo, headline figures, table unchanged, layer note) and
   `MediaBand captions={false}`; JSON-LD properties moved from `Product.astro`
   (keep the TO SUPPLY exclusion). At the bottom, two plain links: Request
   datasheet (or quotation) and back to `<range page>#finder`. No contact band
   (do not use `CtaBand` with a heading), no proof bar, no sticky bar.
9. `astro.config.mjs`: leave `/equipment/designs/` out of the sitemap.
10. Finder and `DesignRow`: use `DESIGNS`, link "View design", show "—" without a
    code, include the name in the search text.

Verify: `npm run check`, `npm run build`; 93 machine pages, all `noindex`, none in
the sitemap.

## Commit 2: search ranges and winch types
11. `finder-state.js`: `initialApp` takes a `key` (default `app`). The range query
    key stays `type`: `winch | lars | tensioner | hpu`. Old `?type=other` shows All.
12. Finder: legend "Range" with the four section names; `range` prop; second group
    "Winch type" (five choices), hidden and out of tab order unless Winches is
    selected; another range clears it; `?winch=` works only with Winches. A range
    page writes nothing to the address on load and writes `type=` for All. Sector
    pages pass no range: same behaviour. Without JavaScript all 93 rows show.
13. Count comes from `DESIGNS.length` (finder and `FinderEntry`); drop "with a
    datasheet".
14. Extend `check-finder.mjs`: range preset writes no address, `type=` for All,
    `?type=other` is All; total 93; per range 68/18/3/4; per winch type
    9/20/7/3/26 and none = DS07, DS49A, DS15; unique slugs; 12 `SPECS` keys, each
    a design slug.

## Approval gate (moved: before commit 1)
15. The user approves `equipment-seo-drafts.md` (page texts, alt text, machine
    page formula, new interface words) together with this plan, before any code:
    commit 1 already uses the formula and the words. A `typescript-reviewer` pass
    follows commits 1, 2 and 3.

## Commit 3: new range pages (all together)
16. Photos (may go first as its own commit): unzip into a new scratchpad folder;
    copy into `src/assets/equipment/`:
    e01-a = 04_12, b-f = 04_07 to _11; e02-a = 04_13, b-d = 04_14 to _16;
    e03-a = 04_18, b-e = 04_17, _19, _20, _21; e04-a = 04_04, b-c = 04_22, _23;
    e05-a = 04_26, b-f = 04_24, _25, _27, _28, _29; e06-a = 03_27, b = 03_26.
    Cards: `IMG-E00-A` = 04_01 (Winches), B = 04_03 (Launch and recovery),
    C = 04_02 (Cranes), D = 04_05 (HPU); Tensioners uses `IMG-E04-A`, Portable
    `IMG-E06-B`. Check for slide numbers, `npm run strip-exif`, register, update
    the provenance note, delete `e00-system-overview.jpg`.
17. Workbook via Excel COM with a backup, then `npm run pagemap`: delete the five
    winch type rows and E-09; renumber E-07, E-08, E-10, E-11, E-12 to E-02 to
    E-06; new tensioner address; section names; Canva headings as H1; E-01 becomes
    `Product`; approved titles, descriptions, keywords. Only E rows may change.
18. `content.config.ts`: `finderRange` enum (optional), `stats.label` optional,
    `card.ref` optional; remove `product` if unused.
19. Content: delete `e-07` to `e-12.mdx`; rewrite `e-01` to `e-06` (lede, hero
    photo, `media`, four `stats`, `finderRange` for E-01 to E-04, two lists; no
    buttons, cards or CTA); `e-00` (lede with `{designs}`, no buttons, proof bar,
    six cards with line, figure and photo).
20. `Product.astro` becomes the range template: Sector's composition plus the
    figures after the hero, uncaptioned photos, finder, proof bar. `Hub.astro`:
    finder on E-00 and the `{designs}` count. `StatsStrip` label optional; cards
    take `ref` and a figure line (`ChildCards`, `cardFrom`, `PhotoList`).
21. `home.ts`: six rows in Canva order with names, links, figures, lines, photos.
22. Photo layout: compose the photos with the heading and text, never a plain
    thumbnail row (the user rejected that on Sectors). Check screenshots; ask
    before dropping any approved photo.

## Commit 4: docs
23. `CLAUDE.md` (63 pages, six ranges, 93 designs, machine pages, legacy `family`,
    directory map, templates table), `package.json` description, decision status,
    `graphify update .`.

## Verification
- `npm test`, `npm run check`, `npm run build`.
- 7 equipment pages plus 93 machine pages; no old winch type or handling systems
  address; sitemap has the 7 only; every machine page is `noindex`.
- Browser: overview shows 93, nothing selected. Winches shows 68 with the address
  unchanged; Survey gives 20; All survives reload; another range hides the winch
  row. `?winch=survey` opens at 20. Cranes has nothing selected. `?type=lars` and
  the homepage form land filtered. `/sectors/cable-lay/` behaves as before. DS01
  has its table and three uncaptioned photos; DS20 has no photo box; the 10 Te
  quote form is prefilled. Keyboard, focus, one h1, reduced motion.
- The moved spec tables are identical to those in git before the move.

## Highlight figures (value / label, from element positions)
"(none)" means the deck has no label there.

| Page | Figures |
|---|---|
| E-01 | 240 kg – 48 t / Working load limit; Electric or hydraulic / Drive options; DNV and BV / (none); 150 Te / In-house load testing |
| E-02 | 5 – 40 Te / (none); A-frames and LARS / Configurations; 400 bar / Hydraulic pressure testing; DNV and BV / (none) |
| E-03 | Knuckle boom / Crane types; Telescopic and utility / Crane types; Davits / Boat and tool handling; 150 Te / In-house load testing |
| E-04 | 5 – 20 Te / (none); Cable and pipe / Products handled; Lay and recovery / Duties; 150 Te / In-house load testing |
| E-05 | NAS 1638 / (none); 400 bar / (none); In-house / (none); Containerised / Option |
| E-06 | Self-contained / Winch, LARS, HPU and control; Days / (none); Tested / As a complete spread; DNV and BV / (none) |

## Answered on 2026-11-30
- Power units shows "Containerised" with the label "Option", as in the deck.
- Figures with no label in the deck show the value alone.
- Spec tables and footnotes move unchanged.

## Risks
- The Sectors code ends up different from step 0's assumptions.
- A missed `family` lookup resolves silently to the wrong page: search again
  before commit 3.
- Excel edits can lose workbook formatting: back up and check the `pages.ts` diff.
- A new unmapped design (a crane) fails `npm test` and the build, on purpose.
- DS57 and DS61 machine pages may still show RTG-to-supply markers.
- Without JavaScript a range page lists all 93 designs.

## Canva copy (only extraction gaps closed; section labels and "Photo TN6" left out)
Figures set in capitals in the deck are written in sentence case.

**E-00** H1: Six equipment ranges, each customised to the duty
Lede: {designs} standard designs, by application, working load and cable capacity, as the starting point for your machine.
Cards (name / figure / line):
1. Winches / 240 kg to 48 t WLL / Geotechnical, survey, seismic, ROV and umbilical, mooring and utility.
2. Launch and recovery systems / 5 to 40 Te WLL / A-frames and LARS for ROVs, corers and instruments.
3. Cranes and lifting / To specification / Knuckle boom, telescopic and utility cranes, and davits.
4. Cable tensioners / 5 to 20 Te / Cable and pipe tensioners.
5. Hydraulic power units / Flushed to NAS 1638 / Hydraulic power units built and flushed to a defined cleanliness class.
6. Portable and containerised spreads / Mobilise in days / Self-contained spreads for chartered vessels.

**E-01** H1: A winch for every application
Lede: Winches for geotechnical, survey, seismic, ROV and umbilical, mooring and utility duties, each designed around the deck space, cable and working load.
What we build: Geotechnical and coring winches; Survey and CTD winches; Seismic source and streamer winches; ROV and umbilical winches; Mooring, towing and utility winches
How we build it: Spooling gear for multi-layer drums; Slip rings and fibre-optic integration; Active heave compensation options; PLC and HMI control software written in-house; Line pull, payout and tension monitoring

**E-02** H1: A-frames and LARS for ROVs, corers and instruments
Lede: Launch and recovery systems that put tools and vehicles over the side or stern safely, matched to the winch and the vessel.
What we build: Stern A-frames; Side A-frames; ROV launch and recovery systems; Coring and CPT tool handling; Instrument and sampler deployment
How we build it: Integrated winch and A-frame control; Hydraulic cylinders and HPU pressure tested to 400 bar; Structural welding to EN ISO 3834-2; Marine coating up to ISO 12944 C5/CX; Load tested and class-witnessed before delivery

**E-03** H1: Knuckle boom, telescopic and utility cranes, and davits
Lede: Deck cranes and davits for cargo, tool and boat handling, built and tested alongside the rest of the deck spread.
What we build: Knuckle boom cranes; Telescopic cranes; Utility and service cranes; Davits
How we build it: Hydraulic drives and HPUs built in-house; Control panels and software written in-house; Marine coating up to ISO 12944 C5/CX; Load tested and class-witnessed before delivery

**E-04** H1: Cable and pipe tensioners from 5 to 20 Te
Lede: Tensioners that hold cable and pipe at steady tension during lay and recovery, protecting the product from damage.
What we build: Cable lay tensioners; Pipe tensioners; Cable recovery tensioners for decommissioning; Pull-in and hold-back duties
How we build it: Steady, controlled tension; Protects the product’s minimum bend radius; Redundant drives and brakes; Load-tested and class-certified before mobilisation

**E-05** H1: Hydraulic power units built and flushed to a defined cleanliness class
Lede: HPUs that drive winches, LARS, cranes and tensioners, built, flushed and tested in-house as part of the complete system.
What we build: HPUs for winches and LARS; HPUs for cranes and tensioners; Containerised HPUs for portable spreads; Replacement HPUs for existing equipment
How we build it: Flushed and sampled to NAS 1638; Every circuit pressure tested, up to 400 bar; Electrical panels and PLC software built in-house; Pipework, hosing and valves fitted and tested

**E-06** (Canva page 3) H1: Self-contained spreads for chartered vessels
Lede: Complete deck spreads that mobilise onto a vessel of opportunity and leave again when the job ends.
What we build: Containerised winch and HPU spreads; Portable LARS and A-frame spreads; Control cabins; Sea-fastening and deck foundations
How we build it: Tested as a complete spread before shipping; Designed for quick mobilisation and demobilisation; Sea-fastening and export logistics handled in-house; Spares and support for the whole hire or project
