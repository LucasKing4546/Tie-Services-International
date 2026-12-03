# Task L: Lifecycle pages restructure (decisions, 2026-11-30)

**Status: confirmed by the user on 2026-11-30, with the five Lifecycle terms in
`GLOSSARY.md`. Built on 2026-12-03 from `docs/lifecycle-plan.md`.**

Agreed in a question session. Source: Canva deck `DAHcNR8uI7M`, pages 5 and 6.
The user relabelled the sections L 00 to L 05 during the session; this follows the
new labels. Nothing deploys until the whole restructure (all tasks) is done.

## Pages and addresses
Six pages, unchanged IDs and addresses. Nothing is removed, so no link changes
because of a removed page.

| ID | Address | Label above heading | Main heading | Canva |
|---|---|---|---|---|
| L-00 | `/lifecycle/` | Lifecycle | Supported for the full service life | p5 heading; p6 "Five services" |
| L-01 | `/lifecycle/refurbishment-upgrade/` | Refurbishment and upgrade | A rebuild in six steps | p6 section 02 |
| L-02 | `/lifecycle/refurbish-upgrade-or-replace/` | Decision guide | Refurbish, upgrade or replace: six factors | p6 section 03 |
| L-03 | `/lifecycle/recertification-class-renewal/` | Re-certification and class renewal | Tested, witnessed and reissued | p6, both "04" sections |
| L-04 | `/lifecycle/spares-support/` | Spares and support | Spares, technical support and field service | p5 sections "05" and "12" |
| L-05 | `/lifecycle/condition-assessment/` | Condition assessment | Book a condition assessment | p6 section 06 |

- The decision guide stays.
- The condition assessment form stays as it is. The deck's version matches it
  field for field, including the consent box and "What happens next".
- The second "Lifecycle hub" heading on page 6 is ignored: its text is not used.
  Its two pictures go on the overview.

## Text
- The deck's wording wins. Anything on today's pages that the deck drops was
  decided one item at a time:

| Today's text | Decision |
|---|---|
| L-02 "When replacement is recommended" | **Keep**, below the six factors |
| L-01 "We refurbish equipment from other manufacturers..." | **Keep**, below the six steps |
| L-01 "Lead times" table (all TO SUPPLY) | Remove |
| L-03 note "RTG to supply: on-board testing options..." | Remove |
| L-04 note "RTG to supply: spares held, response times..." | **Keep** (it is in the deck) |

- New from the deck, all on L-04: the reverse-engineering IPR statement; the
  "Commissioning, warranty and vessel lifecycle support" section with its three
  lists; the ERP serial traceability line. Order as in the deck.
- New from the deck on L-01: "Worn parts replaced to drawing", "Survey kits for
  the next class interval. Lead-time items identified early."
- Offices read **"UK and Romania"** everywhere in Lifecycle, including the L-04
  search description.
- Slide numbers and L codes are not published. The five overview rows keep 1.1 to 1.5.
- Clear typos only: "Decision Guide" becomes "Decision guide"; broken spacing is fixed.
- Browser titles, search descriptions, keywords and photo alt text: Claude drafts
  them; the user approves before they are applied.

## Layout
- Every page has a photo with its heading.
- L-00: heading with photo; "Five services for machines already at sea" as a ruled
  list, 1.1 to 1.5, each row a link, with the two winch photos composed beside it
  (the deck shows a row of five cards); figures strip.
- L-04: the cards are text only. The deck's seven empty photo boxes (P1 to P4,
  L1 to L3) are not shown; their labels are photo briefs, not copy.
- Buttons: one "Book a condition assessment" button under the heading on L-01 to
  L-04. None on L-00. Every other heading button goes (Decision guide, Case study
  CS-02, Aftersales and spares, Talk to an engineer). The aftersales form is still
  linked from Contact.
- L-00 to L-04 end with the figures strip, with no contact section. L-05 is unchanged.
- No equipment search. No visible photo captions.

## Photos
Source: `canva-pictures.zip`, `page-05_*` and `page-06_*`. Placements were checked
against element order and aspect ratio on Canva pages 5 and 6. The zip holds four
pictures twice at two sizes (06_01 = 06_06, 06_02 = 06_17, 06_03 = 06_11,
06_05 = 06_10): use the larger file. Photos may repeat across pages, never within
one page. None looked AI-generated.

| Page | With the heading | Further down |
|---|---|---|
| L-00 | 05_01 | 06_01 and 06_02, as a pair beside the five services |
| L-01 | 06_04 | six-steps photos: 06_03, 06_05, 06_01 |
| L-02 | 06_12 (borrowed) | none |
| L-03 | 06_08 | after the four steps: 06_07, 06_09. "Tested to establish exact technical state of key components and systems": 06_05, 06_03, 06_12, 06_01. Then the unlabelled block: 06_13, 06_14, 06_15, 06_16, 06_02 |
| L-04 | today's overview photo, `src/assets/lifecycle/l00-deck-work.jpg` (not in the deck) | none |
| L-05 | 06_05 (borrowed) | none |

- Alt text must not claim that 06_01 and 06_02 show the same machine.
- Retouch: 05_01, remove the slide number "18". 06_07, remove the date stamp and
  crop or paint out the shop crane's part-lettering. 06_08, remove the hull
  lettering "FUGRO VENTURER, NASSAU"; alt text does not name the vessel. The
  maker's lettering on the water bag stays.
- Used as they are, by the user's decision: 06_15 (the crane lettering "Street"
  and a worker whose face is visible); 06_02, 06_14 and 06_16 (marks on bought-in
  parts, an exception to `CLAUDE.md` §6 on component makes).
- Compose photos into a designed layout, never a plain row of thumbnails.

## Elsewhere
- The homepage "Service life support" band stays as it is: text, photo and both
  buttons.
- Because no page or address changes, menus and links from other pages need no
  edit.
- The shared form footnote ("Fields marked * are required...") is not changed.

## Search engines
L-04 stays hidden (its "RTG to supply" note). L-01 and L-03 lose their last
unfinished markers, so L-00 to L-03 and L-05 can be indexed.

## For the planner
- Page map (edit through Excel, then `npm run pagemap`): new H1s for L-01, L-03,
  L-04; blocks for L-00 (drop "Why now (fleet age)" and "lead times"), L-01 (drop
  "lead times") and L-04 (add commissioning and warranty). Check where `cta` is
  used: L-03 and L-04 hold other button labels.
- `Service.astro` is shared with contract manufacturing, `Hub.astro` and
  `Form.astro` with other sections: change Lifecycle without changing how those
  sections look or behave.
- L-03 carries 12 photos. The plan shows how they compose and stay compact
  (`CLAUDE.md` §7), for the user's approval. Its second heading, "Tested to
  establish exact technical state of key components and systems", is an `h2`.
- Record the photo exceptions to §6 (06_02, 06_14, 06_16) and the use of 06_15 as
  it is in the `media.ts` file header.
- State in the plan how the three retouches are done. Show the user each result
  before and after; if one does not come out clean, ask.
- `Guide.astro`'s header comment mentions a second button to L-05 that the
  template does not render.
- 06_04 exists only at 1536 x 864 and goes full width behind a heading.
- 150 Te comes from `PROOF.loadTestTe`.
- `IMG-L00-A` is today's overview photo: it moves to L-04 and 05_01 takes L-00.
  L-01's hero ref is `IMG-16`; new refs follow `IMG-L0x-<letter>`.
- Run `npm run strip-exif` after adding photos.
- Canva sets content and structure only. Never commit a Canva transaction.
