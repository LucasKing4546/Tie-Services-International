# Task C: Manufacturing, implementation plan and texts (2026-12-03)

Decisions in `docs/manufacturing-restructure.md` are binding.
**Status: approved by the user on 2026-12-05; built the same day.**
**[C]** = Claude's wording, not in the deck or on today's pages.

## Layout of C-00
Keep the `Ladder` template (only C-00 uses it) and rewrite it: `PageHero`
(07_01, one button, no lede), the MDX body composed from `Section`, `Prose` and
`FeatureRow` (passed to this MDX only), then `ProofBar`. No `PageEnding`. The two
tables are markdown tables.

| # | Section | Photos beside the text |
|---|---|---|
| 1 | Build to print | none |
| 2 | Six disciplines | 07_02, 07_04, 07_03 stacked |
| 3 | Package review, link to C-06 | none |
| 4 | Machining table (photos on the left) | 07_05, 07_07, 07_06 |
| 5 | Fabrication and surface treatment | 07_08, 07_09 |
| 6 | Testing table | none |
| 7 | Verification and traceability | 07_10, 07_11 |
| 8 | Handover | 07_12, 07_13 |
| 9 | Approvals, EU manufacture, Getting started (two columns) | none |
| 10 | Figures strip | none |

07_06 is small. If it looks soft in the browser, add one rule capping its width.

## Build order, each step checked
0. Build and keep a copy of `dist/` in the scratchpad to compare against.
1. Failing test first: `scripts/check-manufacturing.mjs`, chained into
   `npm test`. It checks: no reference to a removed page; one heading button on
   C-00; `IMG-C00-A` to `-M` each used once and registered; no typed "150 Te" or
   "400 bar" in c-00, c-06, c-09; c-06 says "returned or archived"; c-09 keeps a
   `<Gap>`, has eight tick boxes and no "Tier".
2. Photos into `src/assets/manufacturing/c00-a.jpg` to `-m.jpg`, shown to the user
   before and after; `npm run strip-exif`; register in `media.ts` with the
   permissions in its header (avoid banned phrases there).
3. `site.js`: `PROOF` gets `disciplines: 7, envelopeM: 12, envelopeT: 25,
   pressureBar: 400`; `PROOF_DISPLAY` gets entries for the strip, including
   "DNV & BV". `ProofBar.astro` keys follow `PROOF_DISPLAY`. The 150 Te label
   stays the site-wide one.
4. Tick-box group: a `checkboxes` field type in `content.config.ts`,
   `lib/blocks.ts` and `FormField.astro` (`fieldset` and `legend`), a few rules in
   `parts-site.css`. No change to `forms.ts`.
5. In one step (the build fails in between):
   - Workbook (below), then `npm run pagemap`.
   - Delete `c-01` to `c-05` and `c-08` MDX, `Tier.astro`, `TierCard.astro` and
     their CSS (`blocks.css`, `parts-sections.css`), `steps[].media`.
   - Remove `Tier` from the dispatcher and from `TemplateName` in the
     hand-written header of `pages.ts`.
   - Remove `Fronius` from `scripts/audit-protection.mjs`.
6. Rewrite `Ladder.astro` and `c-00.mdx`.
7. `c-06.mdx`; `c-09.mdx` (`draft: false`, its `<Gap>` keeps it out of search).
8. Homepage: `TIERS` becomes `DISCIPLINES`; `TierLadder.astro` becomes
   `Manufacturing.astro` (same photo and link, a two-column list of names);
   `.tiers*` rules in `home.css` replaced.
9. Comments naming tiers or old counts; `gen-stubs.mjs`.
10. Docs: `CLAUDE.md` (54 pages, 16 templates, Form 7, §5.2, §5.7a, §6, §7, §9.3),
    `package.json` description, handoff, `templates.md`, request D4, decisions
    status, `graphify update .`.
11. `npm run build`, `check`, `test`. Compare with the old `dist/`: only
    manufacturing pages, `/` and `/contact/agents/` differ. Browser at 1920, 1440
    and 390 px, keyboard and reduced motion. TypeScript and security reviews.

`/contact/agents/` loses its capacity-form card. That is expected.

**`CLAUDE.md` §6 bullet becomes:** "No component makes or part numbers: slip ring
models, gearmotor manufacturers. Use generic descriptions. RTG's own workshop
machines and welding sets may be named (decided by the site owner on
2026-12-03)."

## Workbook changes
Delete rows C-08, C-05, C-04, C-03, C-02, C-01. Search the other sheets for these
IDs, `Tier` and `IMG-20`, and report hits before changing them.

| Row | Column | New value |
|---|---|---|
| C-00 | Title tag | Build-to-Print Marine Contract Manufacturing \| RTG |
| C-00 | Secondary keywords | build to print marine; subcontract winch manufacture; CNC machining winch components; DNV class welding fabrication |
| C-00 | OG image brief | the `IMG-C00-A` alt text |
| C-00 | Content blocks | Introduction; disciplines; package review; precision machining; fabrication and surface treatment; testing; verification and traceability; handover; approvals; EU manufacture; getting started; figures strip |
| C-06 | Secondary keywords | NDA fabrication; design confidentiality manufacturing; build to print technical package |
| C-06 | Content blocks | What you send us; what we return; control of IPR; NDA request |
| C-09 | Content blocks | NDA first; what to send; what you get back and when; upload form with work required |
| C-00, C-06, C-09 | Meta description | below |

## Search texts [C]
| ID | Title | Description |
|---|---|---|
| C-00 | Build-to-Print Marine Contract Manufacturing \| RTG | Your drawings, built under one roof: fabrication, machining, painting, mechanical assembly, electrical and hydraulic installation, and load testing to 150 Te. |
| C-06 | unchanged | An NDA before your drawings are shared, access limited to the engineers on your job, all work in-house, and drawings returned or archived at project close. |
| C-09 | unchanged | Send your technical package under NDA: drawings and 3D models, specifications, schematics, bill of materials and test requirements, and tick the work required. |

## Photo alt text [C]
| Photo | Alt text |
|---|---|
| 07_01 | Newly painted white winch in the workshop: a sheave on a pivoting arm, a guide frame and a drum, under an overhead crane. |
| 07_02 | Machinist in an RTG jacket at the control panel of a blue CNC boring machine. |
| 07_03 | Yellow hydraulic cylinders, hoses and a valve block on a machine arm, against the sky. |
| 07_04 | Hands testing a control cabinet's circuit breakers with multimeter probes. |
| 07_05 | Red and white floor-type CNC boring and milling machine with a rotary table. |
| 07_06 | Blue CNC boring machine beside a large steel fabrication on the shop floor. |
| 07_07 | Large blue CNC lathe behind a machined steel frame with a bolted ring. |
| 07_08 | Sparks flying as a worker in a yellow hard hat and face shield works on a large curved steel section. |
| 07_09 | Welder working inside a large circular steel plate structure, welding sets behind. |
| 07_10 | White spoked drum winch with wire rope shackled to an anchor point on a workshop test bed. |
| 07_11 | White A-frame lifting stacked test weights over a red steel test bed outside the factory. |
| 07_12 | Inspector measuring a rolled steel ring with a calliper while a colleague records the result on a clipboard. |
| 07_13 | Three fitters checking machined steel parts on a pallet beside a yellow bearing housing, a vertical lathe behind. |

## Photo trims
| Photo | Trim |
|---|---|
| 07_01, 03, 04, 05, 09, 10 | none |
| 07_02 | **open question**: a straight trim cuts the worker and the jacket logo |
| 07_06 | slant and corner curve removed, about 327 x 255 |
| 07_07 | slants removed, about 540 x 440, keeps the lathe and the ringed frame's top |
| 07_08 | thin border |
| 07_11 | window frame on the left |
| 07_12, 07_13 | faded border |

## Page text

### C-00 `/contract-manufacturing/`
H1 **Contract manufacturing**. Button **Send us your documentation**.

#### Build to print: your technical package, delivered complete
"Build to print" sounds simple. In practice it takes a full multi-disciplinary
team: fabrication, machining, painting, mechanical assembly, electrical and
hydraulic installation, and load testing, all working to your drawings under one
roof.

#### In-house turn-key project capability and multi-disciplined team
Each discipline hands over to the next inside the same factory and the same
quality system. That is where most build-to-print risk is removed.

**Stage 1: Fabrication**
- CNC flame and plasma cutting, plate rolling and bevelling.
- Welding to DNV and EN ISO 3834-2, ISO 9606-1 welders.
- Heat numbers transferred on every part.
- Post-weld stress relieving before machining.

**Stage 2: Machining**
- Floor-type CNC boring to X 7,600 mm.
- CNC turning to Ø1,250 × 4,000 mm. Drums, shafts, bearing seats and gearbox housings.
- Dimensional checks by CMM and laser tracker.

**Stage 3: Blasting and painting**
- Shot blasting to Sa 2.5, parts up to 12 m and 12.5 t.
- Climate-controlled paint booth. Epoxy/PU systems up to ISO 12944 C5/CX.
- Dew point, DFT and adhesion recorded.

**Stage 4: Mechanical assembly**
- Drives, gearboxes, brakes and couplings fitted and aligned. Bearings, drums and spooling gear installed.
- Bought-in OEM components checked on receipt.
- Bolt torques and alignments recorded.

**Stage 5: Electrical and automation**
- Panel building: power, MCC and PLC cabinets.
- Complete wiring, cable routing and termination.
- Motors, drives, sensors and local controls installed.
- PLC and HMI software written in-house; drive integration, I/O and loop checks.

**Stage 6: Hydraulic installation**
- Pipe fabrication, bending and fitting.
- Hosing, valves, HPUs and actuators installed.
- Flushing and oil sampling to NAS 1638.
- Pressure testing of every circuit, up to 400 bar.

#### Engineering review before steel is cut
Build to print still needs engineers. Our team checks your package for
manufacturability and completeness, so questions are answered on paper, not on
the shop floor.

- **Step 1, Drawing check:** completeness and revision control; tolerances and fits reviewed; weld and NDT requirements confirmed.
- **Step 2, Technical queries:** formal TQ log with the client; manufacturability suggestions; changes only with your approval.
- **Step 3, Quality plan:** ITP agreed with client and class; hold and witness points set; WPS/WPQR matched to the joints.
- **Step 4, Planning and buying:** dedicated project manager; EN 10204 3.1/3.2 materials ordered; bought-in items from audited vendors.

[How we protect your design and IP](/contract-manufacturing/your-ip-protected/)

#### In-house CNC boring, milling and turning fleet
| Machine tool / model | Max working envelope and capacity | Precision / specs | Winch components machined |
|---|---|---|---|
| Emsil EMTECH HBM-140, floor-type CNC boring and milling | X 7,600 · Y 3,800 mm; Z+W 2,500 mm; table 2,500 × 2,000 mm | 0.02 mm/m; adj. vertical head | Large winch frames, side plates, gearbox housings |
| Emsil EMTECH HBM-130, floor-type CNC boring and milling | X 6,000 · Y 3,300 mm; Z+W 1,100 mm | 0.02 mm/m; high-rigidity spindle | Structural bedplates, bearing seats, motor flanges |
| Fermat WFT 11 CNC, table-type CNC boring and milling | X 3,000 · Y 2,000 · Z 1,250 mm; W 730 mm; load 10 t (up to 20 t) | Fanuc CNC; Ø100/110 mm spindle | Precision bearing housings, brake calipers, manifolds |
| CNC and parallel lathes, mills: HOL CNC, SN 420/560/710, FUS 25/32 | HOL CNC: Ø1,250 × 4,000 mm; SN lathes: up to Ø630 × 4,000 mm | Tight concentricity and surface finish | Grooved winch drums, main shafts, couplings, sheaves |

#### Cutting, class welding and marine coating
**Step A, Plate prep: cutting, rolling and bevelling**
- CNC flame/plasma: 6,000 × 2,500 mm bed; mild steel to 150 mm, stainless to 25 mm.
- Plate rolling: up to 2,000 mm wide and 25 mm thick (min. Ø400 mm).
- Edge bevelling: plasma and self-propelled bevellers, plate up to 40 mm.
- Band sawing: Pegasus 440 × 600 mm saw for structural sections.

**Step B, Joining: DNV and EN ISO 3834-2 welding**
- Equipment: Fronius and Merkle MIG/MAG (450 A), 650 A back-gouging.
- Qualified procedures: WPS/WPQR to ISO 15614-1, DNV and BV rules.
- Certified welders: ISO 9606-1, under IWE/IWT supervision.
- Traceability: heat numbers transferred on S355, S690QL and 316L.

**Step C, Protection: in-house blasting and coating**
- Shot blasting hall: parts up to 12 m and 12.5 t; Sa 2.5 finish.
- Painting booth: climate-controlled, 12 m / 12.5 t.
- Offshore durability: multi-layer epoxy/PU up to ISO 12944 C5/CX.
- Inspection logs: dew point, DFT and pull-off adhesion.

#### Functional, dynamic and static proof testing
The seventh discipline. Every unit is run and loaded on our test stands before it
leaves, witnessed by class and the client where required.

| Test | What it proves | Typical range | Witness |
|---|---|---|---|
| Hydraulic pressure test | Pipework, hoses and fittings hold test pressure without leaks. | Up to 400 bar | QC · class if required |
| Electrical and control checks | Wiring, I/O, interlocks, emergency stops, control modes and our PLC/HMI software work as designed. | Full I/O and function list | QC · client |
| Functional test | All motions, speeds and directions run correctly with no load. | Full speed range | QC · client |
| Dynamic load test | The machine hauls, pays out and spools under working load. | Up to 150 Te | Class · client |
| Static proof load test | Structure, drum and foundations carry the proof load. | Up to 150 Te | Class · client |
| Brake holding test | Brakes hold the load without slipping. | 1.5–2.0× rated load | Class · client |
| Render and speed tests | Render settings and line speeds meet the specification. | To specification | Class · client |

**Class witnessing:** live data logging lets DNV and BV surveyors witness and sign
off tests in our factory.

#### NDT, full-load FAT and an audit-ready record book
Our testing facility: a 150 Te load test stand, 400 bar hydraulic pressure
testing, NDT and calibrated metrology, all in-house.

**Non-destructive testing**
- ISO 9712 certified: Level II and Level III NDT staff.
- Visual testing (VT): 100% of structural welds.
- Surface NDT (MT/PT): magnetic particle and dye penetrant on load joints.
- Volumetric (UT/RT): ultrasonic and radiographic full-penetration checks.

**FAT bench and metrology**
- Load and brake testing: static brake holding at 1.5–2.0× rated load.
- Hydraulic verification: pressure testing, NAS 1638 flushing and sampling.
- Precision metrology: calibrated CMM, laser tracker and ISO 17025 gauges.
- Class witnessing: live data logging for DNV / BV surveyors.

**Manufacturing record book**
- Class certificates: DNV / BV certificates and Certificate of Conformity.
- As-built package: red-line drawings and signed ITP hold points.
- Material and weld dossier: EN 10204 3.1/3.2 certificates, WPS/WPQR and NDT logs.
- Test reports: dimensional, coating DFT and FAT performance.

#### Documented, certified and ready to install
- **Records, manufacturing record book:** material certificates, WPS/WPQR and NDT logs; dimensional, coating and test reports; signed ITP hold points.
- **Certification, class and conformity:** DNV or BV certificates; Certificate of Conformity; red-line as-built drawings.
- **Delivery, shipment and support:** sea-fastening and export logistics; installation supervision on request; spares and support for the service life.

#### Approvals (today's text)
Welding procedures approved with TÜV, DNV and Lloyd's Register. Welders qualified
to ISO 9606-1, DNV and LR. Workshop recognised under the Bureau Veritas Mode II
scheme.

#### EU manufacture (today's text, link added)
Fabricated in Satu Mare, Romania, inside the EU customs union, with
[melt-and-pour origin documentation](/contract-manufacturing/eu-origin-fabrication/)
supplied with the weld traceability pack.

#### Getting started
New clients typically start with one sub-assembly against an agreed date.

#### Figures strip
| Figure | Label |
|---|---|
| 7 | Disciplines in-house, from plate cutting to load testing |
| 12 m / 25 t | Blasting, painting and crane envelope |
| 150 Te | Load tested in-house |
| DNV & BV | Class-certified marine production |

### C-06 `/contract-manufacturing/your-ip-protected/`
H1 **Design and IP protection**. Button **Request the NDA**.

#### You send the technical package. We return working equipment.
Clients come to us with a complete design and need a partner who can turn it into
tested, certified hardware without handing it between six different suppliers.

**What you send us: your technical package**
- Drawings and 3D models: general arrangements, part and weld drawings.
- Specifications: materials, coating, tolerances and class requirements.
- Schematics: electrical, control and hydraulic circuits.
- Bill of materials: including bought-in motors, gearboxes, brakes and valves.
- Test requirements: ITP, FAT procedure and load cases.

**What we return: complete, tested equipment**
- Built to your drawings: fabricated, machined, painted and assembled.
- Fully installed: electrical wiring, control panels, PLC and HMI software, and hydraulics pressure tested to 400 bar.
- Proven: functional, dynamic and static proof load tested.
- Certified: class-witnessed where required, with Certificate of Conformity.
- Documented: manufacturing record book, sea-fastened and ready to ship.

#### Control of IPR: your design remains your intellectual property
- An NDA is signed before your drawings, models or specifications are shared.
- Your package is used only for your order, never in our own products or for anyone else.
- Access is limited to the engineers and production staff working on your job.
- All work stays in-house, so your data is not passed down a subcontractor chain.
- Ownership of PLC and HMI software written for your machine is agreed in the contract.
- Drawings and data are returned or archived as agreed at project close.

RTG's own general arrangement drawings are issued only to named recipients,
watermarked and serialised.

### C-09 `/contract-manufacturing/send-documentation/`
Beside the form:
- An NDA is signed before your drawings, models or specifications are shared.
- **What you send us:** the same five items as on C-06.
- RTG to supply: what comes back (scope, options, indicative price) and how many working days it takes. **[C]** ("tier options" becomes "options")

Form field **Work required** (tick boxes): Fabrication, Machining, Painting,
Mechanical, Electrical, Hydraulic, Testing, Not sure. Other fields unchanged.

### Homepage band
Heading unchanged. Text **[C]** (two existing sentences joined): "Your design,
built and tested in our factory. Each discipline hands over to the next inside
the same factory and the same quality system." Grid: Fabrication, Machining,
Blasting and painting, Mechanical assembly, Electrical and automation, Hydraulic
installation, Testing.

## Accepted unless you say otherwise
- "Tier 4" stays in the Proof wording (P-04, and one P-01 blurb) until the Proof
  restructure; note it in the handoff.

## Answers (2026-12-05)
1. The C-00 label above the heading becomes "Contract manufacturing".
2. The deck numbering (Stage 1-6, Step 1-4, Step A-C) is published.
3. Photo 07_02: straight trim at x = 314 (loses the "RTG" mark on the jacket).
4. "Work required" is optional.
