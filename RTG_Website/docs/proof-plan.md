# Task P: Proof restructure, implementation plan and texts (2026-12-05)

Decisions in `docs/proof-restructure.md` are binding. About is committed
(`d990e669`, `1158d288`), so the build can start.
**Status: approved by the user on 2026-12-05. Built the same day; the site ends
at 42 pages and 14 templates.**
**[C]** = Claude's wording, not in the deck or on today's pages.

**Changed since this plan was written (header and footer task, 2026-12-05):**
- Menu is About us, Sectors, Equipment, Manufacturing, Lifecycle, Quality, Case
  studies, then "Contact us". Do not use this plan's older order. "Quality" and
  the footer's "Test facility" point at `/proof/test-facility/`: repoint both.
- The footer's "Evidence" column is now "Capabilities"; technical notes is gone.
- R-00, R-03, R-04 and X-02 are removed, and Careers is H-02: the site is 47
  pages, so this plan ends at 42, not 45.
- `check-about.mjs` now asserts the whole menu order and that every menu and
  footer link has a page.

## Pages
| Old | New ID | Address | Template |
|---|---|---|---|
| P-01 | K-00 | `/case-studies/` | Hub |
| P-02 | K-01 | `/case-studies/fleet-standardisation/` | Case |
| P-03 | K-02 | `/case-studies/traction-winch-refurbishment/` | Case |
| P-04 | K-03 | `/case-studies/contract-manufacturing/` | Case |
| P-05 | K-04 | `/case-studies/newbuild-yard-programme/` | Case |
| P-06 | Q-00 | `/total-quality-management/` | Ladder (reused) |
| P-00, P-07, P-08, Y-03, Y-04 | removed | | |

50 pages become 45, 15 templates 14 (`Proof` goes). Workbook sections: "Case
studies" and "Total Quality Management". Breadcrumbs follow the address, and
nothing limits the ID letters.

## How Q-00 is built
It uses C-00's template, which already lays out deck sections in the page body.
- `Ladder.astro`: hide the figures strip when `proofBar: false` (page 8 has
  none; C-00 sets nothing and keeps it); add `MediaBand` to its components.
- Delete `Proof.astro`.
- Schema `WebPage`.
- T1 to T8: one `MediaBand` of eight placeholders after the testing table. Each
  placeholder prints its own caption, so `captions={false}` until the photos
  arrive, then `true`. Two rows of four, two per row on phones.

## Build order
0. `git status`; check no other session is editing. Build; keep `dist/`.
1. Failing tests first.
   - New `scripts/check-proof.mjs`, added to `npm test`: no tracked text file
     under `src/` names a removed page or ID, "McGunnigle" or "Tier 4"; new IDs
     and addresses; Q-00 sections, certifications, eight slots, no buttons, no
     typed "150 Te" or "400 bar"; C-00 links and pack marker; menu and footer;
     homepage name, figure and link; About client groups and email.
   - `check-about.mjs:36`: About follows "Quality".
   - `check-manufacturing.mjs:22`: photos J and K are now checked on Q-00.
2. In one step (the build fails in between):
   - Workbook (Excel), then `npm run pagemap`.
   - Rename `p-01..p-05.mdx` to `k-00..k-04.mdx`; delete `p-00`, `p-06`,
     `p-07`, `p-08`, `y-03`, `y-04`; create `q-00.mdx`; remove the pack card
     from `x-01.mdx`.
   - Remove `Proof` from `TemplateName`, the dispatcher and `templates/`.
   - Homepage: `CaseStudies.astro` reads K-00; its intro line (today P-00's)
     moves to `home.ts`, figures from `PROOF`; `CASE_FIGS` gets the K IDs and
     "Complete machines".
   - `site.js`: menu and footer. `gen-stubs.mjs`: new IDs in its skip list.
3. C-00 (below).
4. About (below). `home.ts`: "McGonnigle", link to `/about/#clients`.
5. Comments that name old IDs. Docs: `CLAUDE.md` (45 pages, 14 templates,
   template table, six forms, certificate numbers now published),
   `templates.md`, handoff, decisions status, `graphify update .`.
6. Build, check, test. Compare with the old `dist/`. Browser at 1920, 1440,
   1180, 1081 and 390 px (raise the 1080 px menu breakpoint if seven items
   crowd), anchors, carousel by keyboard, reduced motion. TypeScript and
   security reviews.

## Workbook
- Page Map: K rows get new ID, address, section; K-03 blocks "the tier
  progression" becomes "from steelwork to complete machines" [C]. P-06 becomes
  Q-00. Delete P-00, P-07, P-08, Y-03, Y-04. Update C-00 and A-01 blocks.
- SEO Keywords: rows move with their content (case studies to K; test facility
  and certifications to Q-00; references and testimonials to A-01; pack to
  C-00). P-00's are deleted. Each row is listed to you at build time.
- Image Brief: P rows to K; delete IMG-07 and the Y rows; add T1 to T8.

## Search texts
| Q-00 field | Text |
|---|---|
| Browser title [C] | Total Quality Management \| ISO 9001, DNV and BV \| RTG |
| Description [C] | ISO 9001 and 14001, DNV welding approval, BV Mode II and EN ISO 3834-2. Five QA hold points, load tests to 150 Te, NDT and a full record book for every build. |
| Heading | Total Quality Management |
| Keywords (from today's rows) | certified marine fabricator; EN ISO 3834 certification; Bureau Veritas Mode II workshop; 150 tonne load test facility; factory acceptance test marine equipment |

Case study titles and descriptions do not change.

## Q-00 text (deck page 8)
Hero photo: the same as Manufacturing's (`IMG-C00-A`). No buttons.

### Customised equipment with standardised quality
"Build to print" sounds simple. In practice it takes a full multi-disciplinary
team: fabrication, machining, painting, mechanical assembly, electrical and
hydraulic installation, and load testing, all working to your drawings under one
roof.

### Audited management systems and marine class (`#certifications`)
Every build-to-print contract runs inside one audited quality system. This page
shows how it is certified, organised, gated and verified.

| Certification | Standard / scope | Certified company and reference | What it means for you |
|---|---|---|---|
| ISO 9001:2015 | Quality management system | TÜV PROFi CERT 73 100 3752; Tie Services and Romica Eng. | Controlled build from contract to FAT. |
| ISO 14001:2015 | Environmental management | TÜV PROFi CERT 73 104 3752; Tie Services and Romica Eng. | Meets the environmental requirements of Tier-1 European shipyards. |
| DNV approval | Welding workshop approval | DNV; Tie Services International S.R.L. | Approved WPS/WPQR, NDT and 3.2 material traceability. |
| Bureau Veritas | BV Mode II recognition scheme | Bureau Veritas Marine; Tie Services International S.R.L. | Dual-class flexibility and simpler survey audits. |
| EN ISO 3834-2 | Fusion welding of metallic materials: comprehensive quality requirements | Tie Services International S.R.L. | Structural weld integrity for heavily loaded drums. |

**Class survey readiness:** our quality team regularly hosts on-site witness
inspections with DNV, BV, ABS and Lloyd's Register surveyors.

### Independent quality control and organisation
Managing Director / Executive Board, Romica Tie Group: direct reporting
structure.
- **Independent, QHSE and quality assurance:** reports directly to top
  management; full stop-work authority on non-conformities; manages ISO, DNV, BV
  and EN ISO 3834-2; certified QC inspectors and IWE/IWT staff.
- **Design, engineering and R&D:** Romica Engineering 2003 design office; 3D CAD
  modelling and structural FEA; hydraulic and mechanical winch systems; prepares
  DNV and BV class packages.
- **Plan and buy, supply chain and PM:** dedicated project manager per contract;
  audited approved vendor list; EN 10204 3.1/3.2 material sourcing; ERP schedule
  tracking and export logistics.
- **Build, production and CNC:** Tie Services heavy fabrication shop; floor-type
  CNC boring and large turning; ISO 9606-1 certified marine welders; in-house
  blasting and C5 marine coating.
- **Customer, UK sales, support and consultancy:** Romica Engineering Limited
  (UK); customer support; sales and consultancy; office: 19 Albion Street, Hull.

### Five mandatory hold and witness points
- **Gate 1, Engineering and ITP:** spec and contract review; class drawing
  approval; ITP sign-off with class.
- **Gate 2, Incoming QC:** EN 10204 3.1/3.2 check; heat number transfer; OEM
  component audit.
- **Gate 3, In-process QC:** fit-up and 100% weld VT; critical weld NDT; CNC
  dimensional checks.
- **Gate 4, FAT and class:** full-load pull test; static brake load test; DNV /
  BV witness sign-off.
- **Gate 5, Coating and MRB:** DFT and adhesion check; marine sea-fastening;
  final MRB and CoC release.

### Functional, dynamic and static proof testing (`#testing`)
Moved word for word from Manufacturing: intro, seven-test table, class
witnessing line. Then the eight placeholders:
1. Test stand: winch on the 150 Te test stand, wide view.
2. Static proof load: proof load applied, load train visible.
3. Dynamic load: line hauling and paying out under load.
4. Brake holding: brake test at 1.5–2.0× rated load.
5. Data logging: load cell readout and live test log.
6. Pressure test: gauge at 400 bar on a hydraulic circuit.
7. Functional test: HMI screen and control panel during the run.
8. Class witness: surveyor witnessing and signing off the FAT.

### NDT, full-load FAT and an audit-ready record book
Moved word for word from Manufacturing, with its two photos (`IMG-C00-J`, `-K`).

Wording changes beyond plain typo fixes: "These four pages show" becomes "This
page shows"; capital labels are in sentence case; the chart columns and gate
boxes become bulleted lines; the certification table's cells are rebuilt from
the deck's columns (please check it).

## Manufacturing (C-00)
- Testing section becomes: its heading, its intro sentence and the link "Tests,
  NDT and the record book" [C] to `/total-quality-management/#testing`.
- The verification block and its two photos leave. Handover stays.
- Approvals: add "Certified:" [C] and the five names, each linking to
  `#certifications`; then today's sentence (kept); then "Vendor
  qualification pack (PDF)" [C] with a "to supply" marker.
- When the PDF arrives: read it against `CLAUDE.md` §6 (the audit does not read
  PDFs), strip its metadata, put it in `public/`, replace the marker with the
  link. The page then becomes indexable by itself.

## About
Two new bands, in the same style:
- **Clients** (before the quotes), "Clients by sector": today's three groups, 32
  names, one card each in the existing swipe-and-button carousel. Logos replace
  names when they arrive.
- **Supply chain** (last), deck page 9: "Lower risk in your deck machinery and
  fabrication procurement", the two columns, then "We welcome your quality audit
  and technical review", both addresses and `sales@romica.co.uk`.

The deck text repeats some things About already says (certifications, the
"trusted by" names). Kept as the deck has them.

**Timeline:** the user asked for it to be more visual. The story band's vertical
list becomes a horizontal timeline across the band (1978, 2003, Today), with
page 2's photos placed under the period they show (none for 1978). Stacks
vertically on phones. Existing reveals only.

## Taken as follows unless you say otherwise
- Addresses and section names as in the first table.
- Q-00's intro and hero photo are the same as Manufacturing's, as in the deck.

## Answers (user, 2026-12-05)
1. Timeline: make it more visual (above).
2. Addresses: the site's values, "440278" and "19 Albion Street", on About and
   Quality.
3. Keep the "Approvals" sentence naming Lloyd's Register.
