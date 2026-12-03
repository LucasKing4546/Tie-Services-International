# Task L: Lifecycle pages restructure, implementation plan (2026-12-03)

Decisions: `lifecycle-restructure.md` (binding). **Status: draft, not approved. No site code changed.**
Build only after the user approves this plan, including the draft texts (§6) and the open questions (§9).

## 1. Findings that shape the plan

- `PageMeta.cta` is read by nothing; only frontmatter `cta` renders. Changing it in the workbook is tidiness only.
- Other page-map fields: `h1` (PageHero, JSON-LD `name`), `description` (meta, OG, JSON-LD, card blurb fallback), `title` (`<title>`, OG), `name` (breadcrumbs, BreadcrumbList, card title fallback), keywords and `blocks` (nothing rendered), `ogBrief` (only once an OG image exists).
- Renaming L-05 also changes one card outside Lifecycle: `/contact/agents/` (X-02 sets no cards) lists every form by page name. Header and footer menus do not read page names.
- No address changes, so `home.ts`, `p-03.mdx`, `a-04.mdx`, `x-01.mdx` and `site.js` links stay valid.
- `IMG-16` (today's L-01 hero ref) is also P-03's hero. L-01 gets `IMG-L01-A`; `IMG-16` stays unregistered.
- PageHero takes `eyebrow` but never renders it.
- Frontmatter strings cannot use `<Fig>`; `l-00` and `l-01` hardcode "150 Te" today.
- MediaBand: four landscapes make a thumbnail-like row, and five with portraits come apart. Pair, three with one upright, and four with two uprights work. The `lead` prop has no CSS.
- No other Service page sets `steps`, `media` or `notes`, so data-driven opt-ins are safe.
- `Card.astro` is always a link, so L-04's text cards use Contact's `.info-grid` / `.ecard` markup.
- Indexing: L-01 and L-03 become indexable; L-04 stays `noindex`.
- Figures: no conflict between deck and site. 150 Te is `PROOF.loadTestTe`.
- CLAUDE.md §6: deck text has nothing forbidden. Photo exceptions are decided, except the face in 06_16 (§9).

## 2. Mechanisms (opt-in, so other sections do not change)

1. **Label above the heading:** the breadcrumb's current item reads the workbook `name`; rename the six L rows (§9.1). Lifecycle, Refurbishment and upgrade, Decision guide, Re-certification and class renewal, Spares and support, Condition assessment.
2. **`Service.astro`:** `steps` + `media` puts StepList in a `FeatureRow` with the photos stacked beside it; `notes` render as text-only cards before the body; `galleries` render one `MediaBand` (no captions) per group after the body, inside `.lc-photos`. Fix the doc comment.
3. **`content.config.ts`:** optional `galleries: [{ heading?, items[] }]` and `listHeading` (Hub).
4. **`{loadTestTe}` token:** `withFigs()` in `site.js`, applied in `StepList` and `cardFrom()`. Unknown tokens such as `{designs}` are left alone.
5. **`FeatureRow`:** `gallery` prop stacking several photos at their own ratios (two CSS rules).
6. **`PhotoList`:** `bare` prop rendering only the list.
7. **`Hub.astro`:** an `L-00` branch (like the `E-00` line): FeatureRow with the five rows beside two photos; no MediaBand or ChildCards.
8. **`Guide.astro`:** comment fix only. **`Form.astro`:** unchanged.

## 3. Pages (deck wording; only clear typos fixed)

L-01 to L-04: one heading button, "Book a condition assessment" to `/lifecycle/condition-assessment/`. L-00 and L-05: none. L-00 to L-04 end with the figures strip, no contact section. No captions, no search.

### L-00 `/lifecycle/`
Heading photo `IMG-L00-A`. H1 **Supported for the full service life**. Lede: "Spares, field service, refurbishment, upgrade and class renewal for RTG machines and for equipment from other manufacturers."

h2 **Five services for machines already at sea**: five ruled link rows beside `IMG-L00-B` over `IMG-L00-C`.

| No. | Title | Line |
|---|---|---|
| 1.1 | Refurbishment and upgrade | Sound components reused; controls, instrumentation, brakes and hydraulics upgraded during the rebuild. |
| 1.2 | Decision guide | Six factors that decide whether deck machinery is worth rebuilding. |
| 1.3 | Re-certification and class renewal | Load tests to 150 Te in-house, class witnessed, documentation reissued. |
| 1.4 | Spares and support | From offices in the UK and Romania, and agents in the Americas and Asia Pacific. |
| 1.5 | Condition assessment | Strip, measure and NDT; a written report with costed options. |

### L-01 `/lifecycle/refurbishment-upgrade/`
Heading photo `IMG-L01-A`. H1 **A rebuild in six steps**. Lede: "Sound components are reused; controls, instrumentation, brakes and hydraulics are upgraded during the rebuild."

Six steps beside `IMG-L01-B`, `IMG-L01-C`, `IMG-L00-B`:

1. **Condition assessment:** Strip and inspect drum, shaft, bearings, brakes, hydraulics and structure (NDT). / Control system obsolescence reviewed. / Written report and recommendation.
2. **Rework and reuse:** Serviceable components reworked. / Returned to service with records. / Worn parts replaced to drawing.
3. **Upgrade:** Control system and instrumentation. / Brake, hydraulic circuit and safety systems. / Capacity, carried out during the rebuild.
4. **Test:** Static proof and dynamic functional load. / Brake holding, render and speed tests. / Up to 150 Te, as for a new machine. (§9.6)
5. **Documentation:** Quality record book reissued. / User and maintenance manuals updated. / All to the as-rebuilt condition.
6. **Spares recommendation:** Based on the measured condition of each component. / Survey kits for the next class interval. / Lead-time items identified early.

Kept below: "We refurbish equipment from other manufacturers. For RTG-built machines, original drawings and build records shorten the assessment." Removed: "Lead times" table, case study button.

### L-02 `/lifecycle/refurbish-upgrade-or-replace/`
Heading photo `IMG-L03-D`. H1 unchanged. No lede.

1. **Drum and shaft condition:** A sound drum and shaft generally favour refurbishment. Significant wear or cracking favours replacement.
2. **Brakes and hydraulics:** Both can be renewed. Long-term hydraulic contamination points to wider wear.
3. **Capability:** Additional depth, load or control can often be achieved by upgrading during the rebuild.
4. **Spares availability:** Obsolete control systems are the most common cost driver; replacement controls can be included in the rebuild.
5. **Class status:** Timing the rebuild with a renewal survey reduces cost and downtime.
6. **Required service life:** Match the rebuild to the vessel's remaining life.

Kept below: "When replacement is recommended" and its paragraph.

### L-03 `/lifecycle/recertification-class-renewal/`
Heading photo `IMG-L03-A`. H1 **Tested, witnessed and reissued**. Lede: "Inspection, load testing and documentation for class renewal of winches, A-frames, cranes and handling systems, including equipment from other manufacturers."

Four steps beside `IMG-L03-B` over `IMG-L03-C`:

1. **Inspect:** Inspection and NDT to the requirements of the class society.
2. **Load test:** Static proof load, dynamic functional, brake holding, render and speed tests to 150 Te on our stands.
3. **Witness:** Class witness and endorsement.
4. **Reissue:** Test certificates, test records and updated documentation issued.

Photo groups, in deck order:
- h2 **Tested to establish exact technical state of key components and systems**: `IMG-L01-C` + `IMG-L01-B`
- `IMG-L03-D` + `IMG-L00-B` (with the pair above, a two-by-two)
- `IMG-L03-E` (upright) + `IMG-L03-F`
- `IMG-L03-G` (upright) + `IMG-L03-H` + `IMG-L00-C`

Removed: "RTG to supply: on-board testing options" note, "Talk to an engineer" button.

### L-04 `/lifecycle/spares-support/`
Heading photo `IMG-L04-A`. H1 **Spares, technical support and field service**. Lede: "For RTG equipment and for deck machinery from other manufacturers."

Four text cards:
- **Spares for RTG machines:** Made from original drawings and build records.
- **Obsolete and third-party equipment:** Reverse engineering and replacement parts.
- **Field service:** Engineers available to attend the vessel.
- **Worldwide reach:** Offices in the UK and Romania, and agents in the Americas and Asia Pacific.

Then: "**Control of IPR in reverse engineering:** we reverse engineer parts only for equipment the client owns, for the client's own use. Drawings we create for an RTG part stay with RTG; drawings made from a client's equipment are used only for that client."

Kept: `<Gap>RTG to supply: spares held, response times, field service rates and out-of-hours contact.</Gap>`

h2 **Commissioning, warranty and vessel lifecycle support** (list membership confirmed from element positions):
- **Commissioning and sea trials:** On-board shipyard installation supervision. / Full sea trial support with DNV / BV. / Hands-on crew safety and control training. / Complete O&M manuals delivered on board.
- **Warranty and rapid response:** Warranty from delivery and commissioning. / Remote technical diagnostics within 24 hours. / Field service engineers sent worldwide. / UK customer support from Romica Engineering Limited, Hull.
- **Spare parts for 20+ years:** As-built and serial number archive kept for 20+ years. / Spares kits for 2-year and 5-year class surveys. / OEM brake linings, seals, bearings and valves. / Class renewal overhauls and control retrofits.

"ERP serial traceability: instant bill of materials and certified spare identification across a vessel's 25–30 year service life."

Removed: "Aftersales and spares" and "Talk to an engineer" buttons.

### L-05 `/lifecycle/condition-assessment/`
Only change: heading photo `IMG-L01-C`.

## 4. Photos

One ref per picture, named for the first page that uses it. Files in `src/assets/lifecycle/`.

| Ref | Source | File | Used on |
|---|---|---|---|
| IMG-L00-A | 05_01 (retouched) | l00-a.jpg | L-00 heading |
| IMG-L00-B | 06_01 | l00-b.jpg | L-00, L-01, L-03 |
| IMG-L00-C | 06_02 | l00-c.jpg | L-00, L-03 |
| IMG-L01-A | 06_04 | l01-a.jpg | L-01 heading |
| IMG-L01-B | 06_11 (larger 06_03) | l01-b.jpg | L-01, L-03 |
| IMG-L01-C | 06_10 (larger 06_05) | l01-c.jpg | L-01, L-03, L-05 |
| IMG-L03-A | 06_08 (retouched) | l03-a.jpg | L-03 heading |
| IMG-L03-B | 06_07 (retouched) | l03-b.jpg | L-03 |
| IMG-L03-C | 06_09 | l03-c.jpg | L-03 |
| IMG-L03-D | 06_12 | l03-d.jpg | L-03, L-02 heading |
| IMG-L03-E | 06_13 | l03-e.jpg | L-03 |
| IMG-L03-F | 06_14 | l03-f.jpg | L-03 |
| IMG-L03-G | 06_15 | l03-g.jpg | L-03 |
| IMG-L03-H | 06_16 | l03-h.jpg | L-03 |
| IMG-L04-A | today's `IMG-L00-A` | `git mv l00-deck-work.jpg l04-a.jpg` | L-04 heading |

Estimated desktop height of L-03's photo groups: about 2,200 px at full width (§9.5). One CSS rule removes the padding between consecutive bands.

## 5. Retouches

Python (`-I`) in a scratchpad folder. Show each result before and after; if one is not clean, ask.

- **05_01** (1920×1080), slide number "18" top right: crop 110 px off the right (a top crop would cut the A-frame). Fallback: OpenCV inpaint.
- **06_07** (2144×1608), shop crane at left, date stamp bottom right: crop 200 px off the left and everything below y≈1395. The bottom crop trims the test-frame base; if that looks wrong, inpaint the date instead.
- **06_08** (1792×1344), hull lettering at y≈1275–1340: inpaint the white letters on the flat red. A crop is the alternative only if measured pixels show a clean line between the bag's base and the lettering. The bag maker's lettering stays.

Then `npm run strip-exif`, register in `media.ts`, and add this to its header:

> IMG-L* are the Lifecycle photos from RTG's Canva deck (pages 5 and 6), placed by the site owner's decisions of 2026-11-30 (docs/lifecycle-restructure.md). Retouched: IMG-L00-A (slide number removed), IMG-L03-B (shop crane lettering and camera date stamp removed), IMG-L03-A (vessel name and port removed; the water bag maker's lettering stays). Used as they are by the site owner's decision, as exceptions to CLAUDE.md §6 on component makes: IMG-L00-C, IMG-L03-F and IMG-L03-H show marks on bought-in parts. IMG-L03-G is used as it is with a shop crane's "Street" lettering and a worker whose face is visible. IMG-L04-A is the former IMG-L00-A and is not from the deck. A ref may appear on several Lifecycle pages, never twice on one page.

## 6. Draft texts for approval

Title over 60 characters fails the audit; description outside 150–160 warns.

| ID | Browser title | Search description |
|---|---|---|
| L-00 | Deck Machinery Support for the Full Service Life \| RTG | Spares, field service, refurbishment, upgrade and class renewal for RTG machines and for equipment from other manufacturers, from offices in the UK and Romania. |
| L-01 | Winch and Deck Machinery Refurbishment and Upgrade \| RTG | A rebuild in six steps: condition assessment, rework and reuse, upgrade, load test up to 150 Te as for a new machine, documentation and a spares recommendation. |
| L-02 | unchanged | unchanged |
| L-03 | Deck Machinery Re-certification and Class Renewal \| RTG | Inspection, load testing and documentation for class renewal of winches, A-frames, cranes and handling systems, including equipment from other manufacturers. |
| L-04 | Deck Machinery Spares, Support and Field Service \| RTG | Spares, technical support and field service for RTG equipment and for deck machinery from other manufacturers, from our offices in the UK and Romania. |
| L-05 | unchanged | unchanged |

Keywords (workbook only):

| ID | Primary | Secondary |
|---|---|---|
| L-00 | deck machinery refurbishment | deck machinery spares; field service; class renewal |
| L-01 | winch refurbishment | winch upgrade; deck machinery rebuild; control system upgrade |
| L-03 | deck equipment recertification | class renewal deck machinery; winch load test certificate; A-frame load testing |
| L-04 | marine winch spares | deck machinery spare parts; reverse engineering spare parts; offshore equipment field service |

Photo alt text:

| Ref | Alt text |
|---|---|
| IMG-L00-A | A-frame lowering a yellow frame over a vessel's stern in grey weather, with cable reels on deck. |
| IMG-L00-B | Weathered traction winch with grooved drums and wire rope, on an outdoor steel bed. |
| IMG-L00-C | Newly painted white traction winch with black grooved drums and hydraulic motors, in a workshop. |
| IMG-L01-A | Weathered winch frame with a hydraulic cylinder and accumulator, wire rope running to a drum, on an outdoor test bed. |
| IMG-L01-B | Weathered winch with grooved drums, wire rope and a guide-roller frame, outdoors under a blue sky. |
| IMG-L01-C | Large white drum beside a red spooling carriage and yellow sheaves on an outdoor steel bed. |
| IMG-L03-A | Orange water bag hanging from a vessel's A-frame during a quayside load test. |
| IMG-L03-B | Cream crane boom and jib on a workshop test frame, held down by shackles. |
| IMG-L03-C | Cream framed winch and reel modules connected up for testing in a workshop. |
| IMG-L03-D | Large white drum winch with wire rope and black and yellow flanges, on an outdoor steel bed. |
| IMG-L03-E | Freshly painted cream winch with a large spoked drum in a workshop. |
| IMG-L03-F | Cream spooling gear with black sheaves on guide rods, a drum winch behind it in a workshop. |
| IMG-L03-G | Close view of a winch's chain drive and grooved black drums in a workshop. |
| IMG-L03-H | Black swivelling sheave on a screw-driven carriage with an electric motor, in a workshop. |
| IMG-L04-A | today's text, kept |

Other workbook cells: `h1` for L-01, L-03, L-04 as in §3; `blocks` L-00 "services; decision guide link; assessment CTA", L-01 "What we assess; what we rework; what we reuse; upgrades; testing; documentation reissued", L-04 gains "commissioning and warranty"; `cta` L-03 and L-04 "Book a condition assessment"; OG image brief = the heading photo's alt text.

## 7. Build steps

0. Baseline: `npm run build`, copy `dist/` to the scratchpad.
1. Test first: `scripts/check-lifecycle.mjs` (`node:assert`), chained in `npm test`. Asserts: `withFigs` fills `{loadTestTe}` and leaves `{designs}`; no literal "150 Te" in `l-0*.mdx`; one heading button on L-01 to L-04, none on L-00; no ref twice on a page; every `IMG-L` ref is in `media.ts`; no `TO SUPPLY` in L-01, no `<Gap` in L-03, `<Gap` still in L-04.
2. Photos: retouch, show, copy, `git mv`, strip EXIF, register.
3. Workbook: back it up, edit L rows only through Excel COM, `npm run pagemap`; the `pages.ts` diff touches L rows only.
4. Code (§2). 5. Content (§3). 6. Verify, then `typescript-reviewer`.
7. Docs: `CLAUDE.md` §1 and §4, handoff row, this status line, `graphify update .`. Never commit a Canva transaction.

## 8. Verification

`npm run strip-exif`, `npm test`, `npm run check`, `npm run build`.

- Built HTML outside `dist/lifecycle/` is identical to the baseline apart from asset hashes (and the `/contact/agents/` card if L-05 is renamed). The sitemap gains only the L-01 and L-03 addresses.
- L pages: one `<h1>` each; L-04 `noindex`, the rest indexable; no captions; breadcrumbs as in §2.1.
- Browser at 1440, 1920 and 390 px: layouts, sticky photos, keyboard order and focus, reduced motion, sharpness of the L-01 heading photo.

## 9. Open questions

1. Label above the heading: rename the workbook `name` cells (recommended; the card on `/contact/agents/` then reads "Condition assessment" instead of "Book a condition assessment"), rename L-00 to L-04 only, or add a separate line above the H1.
2. "Romica Engineering Limited, Hull": as in the deck (recommended), "Ltd" as on Contact, or no company name.
3. 06_16 shows a worker's face: crop it out (recommended), use as is, or blur.
4. 06_04 is 1536 px wide behind a full-width heading: use as is (recommended) or upscale.
5. L-03 length: cap its photo groups at about 960 px wide (recommended) or full width.
6. L-01 step 4: the deck reads "…Brake holding, render and speed tests. (upto 150 Te), as for a new machine." Three points as in §3 (recommended), or the figure in brackets after the tests.
7. L-00 numbers 1.1 to 1.5: small label above each row's line (recommended, no code) or before the title.
8. "Remote technical diagnostics within 24 hours" beside the form note "We reply to enquiries within one working day": leave both (recommended) or align.
