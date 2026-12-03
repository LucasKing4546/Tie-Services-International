# Task C: Manufacturing pages restructure (decisions, 2026-12-03)

**Status: confirmed by the user on 2026-12-03, with the four Manufacturing terms
in `GLOSSARY.md`. No Manufacturing code changed.**

Agreed in a question session. Source: Canva deck `DAHcNR8uI7M`, page 7.
Nothing deploys until the whole restructure (all tasks) is done.

## Pages and addresses

| ID | Address | What happens |
|---|---|---|
| C-00 | `/contract-manufacturing/` | One long page holding the deck's content |
| C-06 | `/contract-manufacturing/your-ip-protected/` | Kept; takes the deck's "Your package" block |
| C-07 | `/contract-manufacturing/eu-origin-fabrication/` | Kept, unchanged |
| C-09 | `/contract-manufacturing/send-documentation/` | Kept; form field and notes change |
| C-01 to C-04 | the four tier pages | Removed |
| C-05 | `/contract-manufacturing/bespoke-design/` | Removed |
| C-08 | `/contract-manufacturing/capacity-lead-times/` | Removed |

No redirects: the new site has never been public.

## C-00, the main page
- Heading stays **"Contract manufacturing"**. Menu label and address unchanged.
  The deck line "Build to print: your technical package, delivered complete" is
  the first subheading.
- No photo captions and no equipment search.
- One button under the heading, "Send us your documentation". "Current capacity"
  goes. No button or contact section at the end.
- Ends with the figures strip: 7 disciplines in-house; 12 m / 25 t blasting,
  painting and crane envelope; 150 Te load testing; DNV and BV.
- Both weights stay as written: 25 t in the strip, 12.5 t in the blasting and
  painting text.
- Kept from today's page although the deck drops it: **Approvals** (TÜV, DNV,
  Lloyd's Register, ISO 9606-1, Bureau Veritas Mode II), **EU manufacture** and
  **Getting started**. Everything else is the deck's text.
- Text links to C-06 (near the package review) and C-07 (in the EU manufacture
  text).
- The deck's testing table goes here. The Proof test facility page is not changed.

## Makes of workshop equipment (exception to `CLAUDE.md` §6)
All the deck's makes and models are **published**, welding sets included: Emsil,
Fermat, HOL, SN, FUS, Fanuc, Pegasus, Fronius, Merkle. The user confirmed this on
2026-12-03 after being told that §6 names welding machine models as banned. Logos
in the photos stay.

- `CLAUDE.md` §6: the bullet "No component makes or part numbers" loses "welding
  machine models" from its examples and gains: "RTG's own workshop machines and
  welding sets may be named (decided by the site owner on 2026-12-03)."
- `scripts/audit-protection.mjs`: remove the `Fronius` entry from `BANNED`.
- Slip rings, gearmotors and other product components stay banned.

## C-06, Design and IP protection
The deck's "05 · Your package" block (what you send, what we return, control of
IPR) moves here. It **replaces** today's five bullets. Documents are "returned or
archived", no longer "destroyed".

Also kept: the "Request the NDA" button and the sentence "RTG's own general
arrangement drawings are issued only to named recipients, watermarked and
serialised."

## C-09, Send us your documentation
- "Tier required" becomes "Work required" tick boxes: fabrication, machining,
  painting, mechanical, electrical, hydraulic, testing, not sure.
- The NDA and "what to send" notes are filled from the deck. "What comes back and
  when" stays marked as to supply, so the page stays hidden from search engines.

## Homepage
The four-tier band becomes the **seven disciplines** as a compact grid with one
link to C-00.

## Photos
Source: `canva-pictures.zip`, `page-07_*`.

- All 13 are used. The user confirmed on 2026-12-03 that 07_03, 07_04, 07_05 and
  07_08, which look like stock or maker's images, may be published.
- Slanted sides (07_02, 07_06, 07_07) and faded borders (07_12, 07_13) are
  trimmed to rectangles. 07_06 (379 px wide) is shown only small.
- The deck's empty photo boxes are left out; their labels are photo briefs.
- 07_12 and 07_13 show recognisable faces, a cap logo and printed supplier boxes.
  Used as they are, by the user's decision.
- 07_10 shows the shop crane lettering "Street", as on the Lifecycle photo 06_15.
- 07_11 has a dark window frame down its left edge: crop it.
- All 13 were checked at full size: no slide numbers, date stamps, vessel names
  or client names.
- Placement basis: the 13 photo frames on Canva page 7 matched by position and
  aspect ratio. In the disciplines section the three frames are not in file
  order, so those three rest on aspect ratio.
- Record the permissions above in the `media.ts` file header.

| Where | Photos |
|---|---|
| With the heading | 07_01 |
| Disciplines: machining, electrical, hydraulic | 07_02, 07_04, 07_03 |
| Precision machining | 07_05, 07_06, 07_07 |
| Fabrication and surface treatment | 07_08, 07_09 |
| Verification and traceability | 07_10, 07_11 |
| Handover | 07_12, 07_13 |

## Order, wording and drafts
1. Section order on C-00 follows the deck: introduction, disciplines, package
   review, machining, fabrication and surface treatment, testing, verification
   and traceability, handover. Then Approvals, EU manufacture, Getting started,
   figures strip.
2. "Getting started" reads "New clients typically start with one sub-assembly
   against an agreed date" ("at one tier" is dropped).
3. C-06 keeps its heading, "Design and IP protection".
4. Page IDs are not renumbered.
5. Slide numbers and C codes are not published. Clear typos only are fixed.
6. Browser titles, search descriptions, keywords and photo alt text: Claude drafts
   them; the user approves before they are applied.

## For the planner
- Page map (edit through Excel, then `npm run pagemap`): remove six rows; new
  blocks for C-00, C-06, C-09.
- Links to removed pages: `src/data/home.ts` (`TIERS`, `MANUFACTURING`) and
  `c-00.mdx`. Search again after the rows go.
- `TierLadder.astro`, `Tier.astro` and possibly `Ladder.astro` change or become
  unused. `Service.astro`, `Form.astro` and `Policy.astro` are shared with other
  sections: do not change how those look.
- Check that the form block supports a tick-box group.
- C-08 goes: remove "current capacity by tier" from `CLAUDE.md` §5.7a and from
  request D4 in `docs/RTG-information-requests.txt`.
- New figures (7 disciplines, 12 m / 25 t, 400 bar) go in `PROOF`
  (`src/data/site.js`).
- `CLAUDE.md`: page and template counts, §4, §6 and §7 (the homepage tiers).
- Run `npm run strip-exif` after adding photos.
- Never commit a Canva transaction.
