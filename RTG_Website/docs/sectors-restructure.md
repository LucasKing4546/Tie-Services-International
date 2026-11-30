# Task S: sector pages restructure (decisions, 2026-11-30)

Agreed in a question session. Source: Canva deck `DAHcNR8uI7M`, page 3. See also `docs/adr/0001-sectors-follow-the-canva-deck.md`.
Nothing deploys until the whole restructure (all tasks) is done.

## Pages and addresses
- Sectors overview `/sectors/` plus six pages. IDs and order follow Canva (S-01 to S-06); S-07 goes.
  1. `/sectors/oceanographic-research/` (kept)
  2. `/sectors/ocean-seabed-survey/`
  3. `/sectors/seismic/` (kept)
  4. `/sectors/cable-lay/`
  5. `/sectors/decommissioning/`
  6. `/sectors/towing-salvage-mooring/`
- No redirects: the new site has never been public.

## Text
- Canva text replaces the old sector text completely. Copied exactly; only clear typos fixed. Headings kept as written.
- Browser titles, search descriptions, keywords and photo alt text: Claude drafts from Canva wording only; user approves before they are applied.
- The "Portable and containerised spreads" block (and page-03_26, _27) belongs to the Equipment task.

## Layout
- Canva sets content and structure only; the site keeps its look.
- Sector page: heading and intro over one background photo (the current hero style, not side by side; corrected 2026-11-30); "What we supply" and "Key requirements"; other photos; equipment search (replaces "Related equipment"); figures strip; footer.
- Sectors overview, in order: heading and intro; four photos (see Photos): one behind the heading, one beside the next section, two in a band above the list; "Six market sectors, one engineering and manufacturing base" paragraph; the existing list of photo rows, now six (confirmed by the user on 2026-11-30; first recorded here as "scrolling cards"); figures strip; footer. No search.
- No intro buttons and no closing contact section on the overview or sector pages. Search links and controls, site menu and footer stay.
- No visible photo captions.

## Search
- Full search on each sector page, pre-selecting several applications (match any). Visitors can narrow or choose All.
  - 01: survey, geotechnical
  - 02: survey, geotechnical, ROV and subsea
  - 03: seismic
  - 04: cable lay
  - 05: lift and utility, cable lay
  - 06: mooring and tow

## Photos
Source: `canva-pictures.zip` (Canva page 3, supplied by the user).
RTG has rights to the stock-looking images. The user confirmed page-03_11, _15, _23 and _24 are real (they had looked AI-generated).

| Sector | Behind heading | Below |
|---|---|---|
| 01 | _10 | _07, _08, _09 |
| 02 | _12 | _11, _13 |
| 03 | _14 | _15, _16 |
| 04 | _18 | _17 (six-tile graphic, as is), _19 |
| 05 | _21 | _20, _22 |
| 06 | _25 | _23, _24 |

Crop the slide numbers off _13 and _16.

On 2026-11-30 the user confirmed that _02 ("EEL" logos and small maker plates), _03 (blue fin logo) and _06 ("LIBERTY" robot) may be published as they are.

Changed on 2026-11-30 after the user saw the built page (a six-photo row, then a collage, then a first version of this layout). The overview now shows: _04 behind the heading, upscaled four times with Real-ESRGAN (download approved by the user); _06 with its white background cut away (also upscaled), to the right of the paragraph section and filling its height; _05 and _01 in a band between that section and the list. _02 and _03 are not used.

## Elsewhere
- Update the homepage sector list, menus and links, and the Sectors overview.
- Homepage and overview cards: Canva's one-line tile text with the sector's "behind heading" photo.
- E-09 is not touched. Its "Diver basket and personnel handling" card will wrongly open S-06 (Towing) until the Equipment task. **Fix there before deployment.**
