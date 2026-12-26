# Plan: apply "Website Ver 1" (Canva) to the site

Date: 2026-12-26. Status: **applied on 2026-12-26** (not committed, not deployed).
Source: https://www.canva.com/design/DAHcNR8uI7M/6U9KsfAFh1IJ0uiREixklw/edit (10 pages, no comments).

This is the same design the site was restructured from, edited in place. So this
is a revision pass, not a rebuild. No new pages. Nothing is pushed or deployed.

Compared: all deck text against the pages built from it, and all deck photos
against `src/assets/` by image matching. Small wording edits not listed below
are taken from the deck during the section pass.

## Decisions (site owner, 2026-12-26)

1. **Winches go up to 50 Te**, everywhere, including About (was 150 t) and the 48 t headline. Machine data in `equipment.ts` is not changed.
2. **Keep the site's design.** Take text, photos, section order and certification logos from Canva, not its colours or boxes.
3. **Use the new range names:** "Cable tensioners" becomes "Cable handling systems"; "Cranes and lifting" becomes "A-frames and deck handling systems"; "Portable and containerised spreads" becomes "Portable and containerised systems" (menu, cards, headings). Web addresses stay. The crane descriptions and page heading stay as the deck has them.
4. **"- Homepage" / "- About" tags are notes.** No sections move between pages.

## Later decisions (2026-12-26)

All deck images are published as they are, including the drawings and
certificates listed under "Will not publish" below. TÜV PROFi CERT is correct.
The Fisher Offshore quote is removed. Spelling is fixed on the site and in Canva.

## Text changes by page (site → deck)

| Page | Change |
|---|---|
| Home | H1: "Custom deck machinery **built** for…". Family and Fugro sentences reworded ("across seven vessels over a 14-year period"; "Under Robert's son, Mike Turner…"). |
| About | "24-hour support" → "technical support". Hull address 19 → **18/19** Albion Street (change everywhere). Winches 150 t → 50 Te. |
| S-00 | Test facility 150 Te → 50 Te. "supported for the full service life" → "throughout their service life". |
| S-02 | "run" → "operate"; "keep working through long survey windows in open water" → "deliver reliable performance throughout extended offshore survey campaigns". |
| E-00 | Intro: "Over 90 standard designs with datasheets… selecting the correct equipment for your requirements". Power units card gains the in-line contamination monitor. |
| E-01, E-02, E-04 | H1s: "A winch for every subsea application"; "…corers and subsea instruments"; "Cable and pipe **lay** tensioners…". |
| E-02, E-05 | 400 bar → 500 bar; "Hydraulic pressure testing" → "Hydrostatic"; "cylinders and HPU" → "cylinders and hoses". |
| E-03 | "boat handling" → "vessel handling"; "Hydraulic drives" → "Hydraulic design". |
| L-00, L-01 | "Sound components" → "Serviceable components"; "worth rebuilding" → "worth refurbishment"; "Strip" → "Disassemble". |
| L-03 | "Class witness" → "Class-witnessed testing". |
| L-04 | Field service "on-site and on board your vessel"; IPR paragraph reworded; "within 24 hours" dropped; O&M manuals → "Electronic OMM & QRB, online 24/7"; add technicalsupport@romica.co.uk. |
| C-00 | "multi-disciplined" → "multidisciplinary"; "proof testing" → "proof load testing"; welder qualification line follows the deck (ISO 15614-1, DNV, BV; drops LR). "What we return" 400 bar → 500. |
| Q-00 | Same "proof load" and witnessing wording; "quality record book". |
| Contact | Deck heading "We have the system for your application, call today" and the two emails. No phone number is supplied, so "call today" has nothing to call. |

L-04 also: the mission sentence under the Lifecycle hub heading is new. About
dropped the sustainability page earlier, so this is one sentence on L-00 only.

## Layout

- Equipment pages: certification logos as the third highlight. **The deck badge reads "TÜV Austria"; its text and Q-00 say "TÜV PROFi CERT".** DNV and BV go in; the TÜV badge waits for RTG to say which is right.

## Photos not matched to anything on the site

Some may be re-edits, or were left out on purpose last time. Check each before use.

| Deck page | Photos |
|---|---|
| 3 Sectors | Eight-panel collage (looks like stock or generated art); blue HPU and winch; white reel with orange cable; containerised reels |
| 4 Equipment | White reel winch; white folding boom; crane slew detail; A-frame at sea; boom at sea; containerised reels |
| 5-6 Lifecycle | Test bench with laptop; worker on deck (identifiable person); water-bag load test; spares crate; cream winch |
| 7 Manufacturing | Assembly photos; hand tool on steel; rolled blueprints (stock?); HMI screen; NDT; transport |
| 8 Quality | Deck with two caged units |

**Will not publish (CLAUDE.md §6 and client names):**

- Page 7: a general arrangement drawing with parts list.
- Page 7: a supplier's material certificate.
- Page 7: a DNV certificate that names the purchaser and project. Publish only if RTG has the client's permission and it is redacted.

## Spelling and consistency (fixed on the site; the user fixes Canva)

- "Hydrostaic" → "Hydrostatic".
- "(LARS), tensioners handling systems" → "(LARS), tensioners, handling systems" (Home).
- "your Application" → "application".
- "sub-sea" and "Subsea" → "subsea".
- "Three pages covering certification…" is a document note: leave it off.
- Leftover photo captions on Manufacturing ("Photo 1 ·", "Welder on a drum…"): leave them off.
- "Fifty years" (About) against "since 1978": previously decided, keep.
- The A-frames card carries the crane description.

## Steps

1. Range names, 50 Te and 18/19 Albion Street: search all of `src/` for the old values (menu, cards, finder labels, footer, breadcrumbs, machine pages, `PROOF`); workbook titles and H1s, then `npm run pagemap`.
2. Home and Contact: `home.ts`, `site.js`, `x-01.mdx`.
3. About: `about.ts`.
4. Sectors: `s-00`, `s-02`, then check `s-01`…`s-06` for photo swaps.
5. Equipment: `e-00`…`e-05`; logo box in `Product.astro`. The finder is left as it is (the crane range still lists cranes; A-frames stay under Launch and recovery).
6. Lifecycle: `l-00`, `l-01`, `l-03`, `l-04`.
7. Manufacturing and Quality: `c-00.mdx`, `q-00.mdx`.
8. New photos: import to `src/assets/`, register in `media.ts`, alt text, `npm run strip-exif`.
9. `npm run build`, `npm test`, `npm run check`; review; update CLAUDE.md and the handoff.

## Leave alone

- The uncommitted footer colour preview in `Base.astro` and `ocean.css`.
- `src/assets/canva-presentation/` (an earlier export from 2026-11-28).
