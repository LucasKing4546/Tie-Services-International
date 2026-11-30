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
| 4 | Equipment (E) | Decisions confirmed; plan in `docs/equipment-plan.md`, step 0 passed, awaiting the user's approval to build; drafts in `docs/equipment-seo-drafts.md` |
| 5-6 | Lifecycle | Not started |
| 7 | Manufacturing | Not started |
| 2 + 9 | About us | Future section, ignore for now |
| 8 | Total Quality Management | Future section, ignore for now |
| 10 | Contact us | Future section, ignore for now |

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

## Carried into section E
1. The "Portable and containerised spreads" block at the end of Canva **page 3**
   belongs to E, with photos `page-03_26` and `_27`.
2. **E-09 must be fixed before deployment.** Its "Diver basket and personnel
   handling" card points to `pageId: S-06`, which becomes Towing, salvage and
   mooring. The user chose to leave E-09 alone until E.
3. **Conflicting winch figure in the deck:** some text says winches
   "240 kg to 100 t" and other text "240 kg to 48 t WLL". `CLAUDE.md` section 1
   has 48 t. Ask the user.
4. The user said "Equipment sector will be restructured".
5. S changes the shared search (`EquipmentFinder.astro`) so sector pages can
   pre-select several applications. The agreed rule is that the Equipment page
   keeps behaving as before, until E decides otherwise.
6. Search tags: lift 23, survey 23, seismic 16, geotechnical 14, ROV 5,
   mooring 4, cable lay 3. 9 of the 12 A-frame/LARS designs have no tag.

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
- `CLAUDE.md` is updated for Sectors only.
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
