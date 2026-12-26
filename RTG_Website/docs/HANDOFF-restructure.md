# Handoff: site restructure from the new Canva deck, state at 2026-11-30

Read this first in a new chat. (`docs/HANDOFF.md` is older, unrelated work.)

## The job
RTG has new text and new pictures. The site is being restructured to match the
Canva deck, one section at a time. The user names each task by the page-ID
initial: **S** Sectors, **E** Equipment, and so on.

Canva: https://www.canva.com/design/DAHcNR8uI7M/6U9KsfAFh1IJ0uiREixklw/edit

| Canva page | Section | Status |
|---|---|---|
| 3 | Sectors (S) | Built 2026-11-30 (see below) |
| 4 | Equipment (E) | Built 2026-11-30 (`docs/equipment-restructure.md`) |
| 5-6 | Lifecycle | Built 2026-12-03 (`docs/lifecycle-restructure.md`) |
| 7 | Manufacturing | Built 2026-12-05 (`docs/manufacturing-restructure.md`) |
| none | Shipyards (Y) | Removed 2026-12-05 (`docs/yards-restructure.md`); Y-04 to be moved later |
| 2 | About us | Built 2026-12-05 (`docs/about-restructure.md`) |
| 9 | Supplier and partnership | Built 2026-12-05, on About |
| 8 | Total Quality Management, with the Proof dissolution (P) | Decided 2026-12-05 (`docs/proof-restructure.md`); Built 2026-12-05 (`docs/proof-plan.md`) |
| 10 | Contact us | Heading and emails applied in the Ver 1 pass (2026-12-26) |

The user did not mention page 1. Its content was not checked page by page.

## How the user wants to work
- **Fewer pages on Canva means fewer pages on the site.**
- **Do not assume anything.** Run `/grill-with-docs` and ask about every decision.
- Ask with the **question picker** (`AskUserQuestion`), where they can choose one
  or several answers. They rejected long plain-text question lists, and
  one-question-per-message plain text. Make each question stand on its own.
- **Nothing is deployed until the whole restructure is done.**
- `CLAUDE.local.md`: use the planner agent and show the plan before editing.
- Agree the decisions first, record them, get a "yes", then plan.

## Section S: where it stands
- Built from the approved decisions (`docs/sectors-restructure.md`), draft texts
  (`docs/sectors-seo-drafts.md`) and plan (`docs/sectors-plan.md`), all approved
  by the user on 2026-11-30, including the three overview photos that show other
  branding.
- Why six sectors: `docs/adr/0001-sectors-follow-the-canva-deck.md`
- Terms: `GLOSSARY.md` (Sector, Sectors overview, Standard design, Application)

**The S decisions apply to Sectors only.** For each new section, ask again about
copy replacement, layout, buttons, closing contact section, captions, search,
photos and web addresses. The user removed all intro buttons and closing contact
sections for S; do not assume the same elsewhere.

## Section E: built 2026-11-30
- Decisions: `docs/equipment-restructure.md`; plan and texts:
  `docs/equipment-plan.md`, `docs/equipment-seo-drafts.md`.
- All items once carried from S into E are resolved there (Portable spreads block,
  E-09 removed, winches 240 kg to 48 t (now 50 Te, see Ver 1 below), the shared
  search).
- Equipment page IDs were renumbered, and the five winch type pages are gone:
  link to `/equipment/winches/?winch=survey` (or geotech, seismic, rov, mooring).
- Search tags: 9 of the 12 A-frame/LARS designs have no application tag.

## Section L: built 2026-12-03
- Decisions: `docs/lifecycle-restructure.md`; plan, texts and the build-time
  answers: `docs/lifecycle-plan.md`. Terms are in `GLOSSARY.md`.
- Same six page IDs and addresses. L-04 stays noindex until RTG supplies the
  spares and response-time details.
- Frontmatter text writes the load-test figure as `{loadTestTe}`.

## Section C: built 2026-12-05
- Decisions: `docs/manufacturing-restructure.md`; plan, texts and answers:
  `docs/manufacturing-plan.md`. Terms are in `GLOSSARY.md`.
- The workbook's SEO Keywords rows for the old tier pages now target C-00, and
  the Image Brief names the discipline instead of the tier.
- Two-column lists stack in one column below 900px on every page that has them.

## Section A: built 2026-12-05
- Decisions: `docs/about-restructure.md`; plan and texts: `docs/about-plan.md`.
- Three of the four photos are small screenshots (about 300 px wide, the strip
  626 px). Ask RTG for the originals.
- The Fugro name is "McGonnigle" everywhere.

## Task P (Proof dissolution): built 2026-12-05
- Decisions: `docs/proof-restructure.md`; plan and texts: `docs/proof-plan.md`.
- Total Quality Management is Q-00; case studies are K-00 to K-04. 42 pages, 14
  templates, six forms.
- Waiting on RTG: the vendor qualification pack PDF (C-00 stays noindexed until
  it is in), the pressure test photo (the other seven test photos are in; then
  set `captions` on Q-00's photo band to true) and client logos.
- The About timeline's photo placement was Claude's choice: one band under all
  three periods (factory left, workshop trio right), since 1978 has no photo
  and photos per column looked lopsided (2026-12-12).

## Canva "Ver 1" pass: applied 2026-12-26
- The same deck, edited in place, so a revision pass with no new pages. Not
  committed, not deployed. Changes and decisions: `docs/canva-v1-plan.md`;
  remaining work: `docs/canva-v1-remaining.md`.
- Range names: "Cable handling systems", "A-frames and deck handling systems",
  "Portable and containerised systems". Web addresses unchanged.
- Winches to 50 Te, in-house load testing 150 to **50 Te**, pressure testing 400
  to 500 bar, Hull address 18/19 Albion Street, Fisher Offshore quote removed.
- Deck text edits across Home, About, Sectors, Equipment, Lifecycle,
  Manufacturing, Quality and Contact; photos replaced or added; DNV and BV logos
  on E-01, E-02 and E-06 (TÜV badges left out).
- `npm run build` and `npm test` passed at the last full run recorded in
  `canva-v1-remaining.md`.
- Open: visual check, fixes and review; the Canva spelling pass; the pressure
  test photo; which postcode is right (440278 on the site, 450278 in the deck);
  a phone number for "call today".

## Reading Canva and the photos
- `read-design` with `page_indices` gives a page's text. The text is flattened:
  list items run together and some words have stray spaces.
- Export is denied for this design. Thumbnails are too small to read.
- Each long Canva page is made of stacked sections. `read-design` with
  `open_transaction: true` gives element positions and media IDs. The output is
  large: parse the saved file with a script. **Never commit the transaction.**
- Photos: `C:\Users\lucas\Desktop\canva-pictures.zip`, named
  `page-NN_MM`. It has Canva pages 1 to 8 only (98 files): page 1: 1, 2: 5,
  3: 27, 4: 29, 5: 1, 6: 17, 7: 13, 8: 5. Extract into a new empty folder in the
  scratchpad.
- On page 3, file order and aspect ratio matched all 27 photos to their
  sections. Verify this again for other pages.
- Watch for images that look AI-generated or third-party, old slide numbers
  printed on photos, and other firms' logos. Ask the user about them. For page 3
  the user confirmed `_11`, `_15`, `_23`, `_24` are real.
- `src/assets/canva-presentation/` and its `.zip` (about 70 MB each, untracked)
  are a different image set (names run to slide 52). Their origin was not
  confirmed. Do not commit them without asking.

## Repo and tooling
- Branch `main`; check `git status` and `git log` for what is committed. The RTG
  PDF, `figma-import-urls.md` and the Canva presentation assets stay untracked.
- `CLAUDE.md` is updated through the Ver 1 pass.
- The workbook was edited through Excel (COM from PowerShell), which keeps its
  formatting. SheetJS write-back does not.
- `src/data/pages.ts` is generated from `research/RTG_Website_Page_Map.xlsx`
  (`npm run pagemap`). Never hand-edit it.
- No redirects needed: the new site has never been public.
- Local server: `npm run dev`, http://localhost:4321/ (restart it in a new chat).
- Installed at user level this session: `grill-with-docs`, `grilling`,
  `domain-modeling` (github.com/mattpocock/skills, commit `4bf7591f`, MIT).
  `grill-with-docs` can only be started by the user typing it; it calls the
  other two.
