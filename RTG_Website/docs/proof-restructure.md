# Task P: Proof restructure (decisions, 2026-12-05)

**Status: confirmed by the user on 2026-12-05. Built the same day.**

Proof is dissolved. Sources: Canva deck `DAHcNR8uI7M`, page 8 (Total Quality
Management) and page 9. Nothing deploys until the whole restructure is done.

## What goes where

| Today | What happens |
|---|---|
| P-00 `/proof/` | Removed, with the "Proof" menu item |
| P-01 to P-05 case studies | New section at `/case-studies/`, same text; empty drafts stay noindexed. New IDs K-00 (index), K-01 to K-04 |
| P-06 test facility | Replaced by **Total Quality Management**, `/total-quality-management/` (new ID Q-00) |
| Y-03 certifications | Removed; certifications are shown on Total Quality Management |
| P-07 references | About: client carousel |
| P-08 testimonials | About: "What our clients say" |
| Track record | About: timeline |
| Y-04 vendor qualification pack | Page and form removed; a link on Manufacturing opens a PDF |

No redirects: the new site has never been public.

## Page codes
The user chose new codes: no P IDs remain. Letters picked by Claude:

| Old | New |
|---|---|
| P-01 | K-00 |
| P-02, P-03, P-04, P-05 | K-01, K-02, K-03, K-04 |
| P-06 | Q-00 |

## Menu
**Superseded later on 2026-12-05** (header and footer task): the order is About
us, Sectors, Equipment, Manufacturing, Lifecycle, Quality, Case studies, then a
"Contact us" button. "Quality" links to `/proof/test-facility/` until Q-00 is
built. The footer "Evidence" column is now "Capabilities" (case studies, test
facility, certifications, datasheets, catalogues); technical notes is gone.
The order below is the old one.

Sectors, Equipment, Lifecycle, Manufacturing, Case studies, **Quality**, About.
Page heading and footer say "Total Quality Management" in full.

## Total Quality Management
- Deck page 8: intro, certifications table, quality governance, five QA gates,
  testing table, verification (NDT, FAT, record book). Not the handover block,
  which stays on Manufacturing only. The small destination labels on page 8 are
  ignored.
- Certifications: the deck's five-row table as it is.
- Today's test facility text is dropped (purpose table, third-party line, video
  marker).
- The eight photo slots T1 to T8 show placeholders with their captions.
- No buttons, no closing contact section.

## Manufacturing (C-00)
- The testing table **and** the verification block move to Total Quality
  Management; C-00 keeps a short link.
- Handover stays on C-00.
- Certifications are mentioned on C-00; clicking one goes to the table on Total
  Quality Management.
- Vendor qualification pack: until RTG sends the PDF, the link carries a visible
  "to supply" marker. C-00 is therefore noindexed until the PDF is added.

## About (added after the other chat has built and committed it)
- Timeline with the deck's three points: 1978, 2003, Today.
- Client carousel, swipe and arrow buttons. Logos, supplied by RTG; names stand
  in until then.
- Deck page 9 (supplier and partnership).

## Other
- "Tier 4" becomes "complete machines": card "From steelwork to complete
  machines for an equipment OEM."; homepage figure "Complete machines".
- The Fugro name is **"McGonnigle"** everywhere, homepage included. This
  replaces "McGunnigle" in `docs/about-restructure.md` and `docs/about-plan.md`.

## Not asked, taken as follows unless the user says otherwise
- Deck text as written, clear typos fixed, section numbers not published. "These
  four pages show" becomes "This page shows" (Claude's wording).
- Client names until the logos arrive: today's three groups; the empty "Research
  institutions" row and the "RTG to confirm" marker go.
- P-08's unattributed quote and its markers are dropped.
- Page 9 is published whole, including both addresses and
  `sales@romica.co.uk`.
- On C-00 the five certification names and the pack link sit in "Approvals".
- The X-01 card for the pack is removed.
- Footer "Evidence" column: Case studies, Total Quality Management, Technical
  notes.
- Homepage "Clients and references" link goes to the client carousel on About.
- Case studies keep their current buttons and proof bar.
- Page 8 photos are checked for third-party content before use.
- Browser titles, search descriptions, keywords and alt text: Claude drafts
  them with the plan; the user approves.

## Order of work
1. The other chat builds and commits About.
2. Then this task, planned from that commit.

## For the planner
- Renaming IDs touches the workbook rows, MDX file names and `pageId`, card
  lists, `home.ts` CASE_FIGS, `CaseStudies.astro`, `media.ts` refs that carry a
  page ID, SEO Keywords and Image Brief rows. Check no schema limits the letters.
- `CaseStudies.astro` calls `entryFor('P-00')` for the homepage intro: removing
  P-00 breaks the build.
- The About plan's `scripts/check-about.mjs` checks "About" after "Proof" and
  "McGunnigle". This task updates both. If About lands with "McGunnigle",
  correct the homepage, About and the test.
- `Proof.astro` serves only P-06, P-07, P-08 and Y-03, all leaving or replaced.
  Decide what renders Total Quality Management; update `CLAUDE.md` §4, the page
  and template counts, and the form count (Y-04's form goes).
- The Y-03 hero button and the X-01 card point at Y-04.
- Workbook, SEO Keywords and Image Brief rows for P-00, P-07, P-08, Y-03, Y-04.
- Vendor pack PDF: a public file by the user's choice (`CLAUDE.md` §5.3 gating
  covers datasheets). When it arrives, read it against §6 before it goes in
  `public/`, and check whether `audit:protection` reads PDFs at all.
- Photos: five `page-08_*` files in `canva-pictures.zip`. Match each to its
  section and check the deck has not changed since the zip. The T1 to T8
  placeholders are composed into the layout, not an eight-across strip.
