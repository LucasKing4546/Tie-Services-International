# Task A: About, implementation plan and texts (2026-12-05)

Decisions in `docs/about-restructure.md` are binding. The Fugro name is
"McGonnigle".
**Status: approved and built on 2026-12-05.** Changed since approval: the Fugro
name is "McGonnigle" (from `docs/proof-restructure.md`, to confirm); the three new photos are screenshots the user supplied.
**[C]** = Claude's wording, not in the deck or on today's pages.

## Layout of `/about/`
Keep the `About` template (only A-01 uses it) and rewrite it: `PageHero`
(heading, no buttons), then four solid bands in the homepage style.

| # | Band | Photo |
|---|---|---|
| 1 | Story: 1978, 2003, today, machines delivered, trusted by | all of page 2's photos, composed beside the text |
| 2 | Experience, certification, design office, four figures | none |
| 3 | Seven steps, applications table, equipment ranges | none |
| 4 | What our clients say, four quotes in 2 x 2 | none |

Reuse the homepage's classes and `Voices.astro`. Text lives in a new
`src/data/about.ts`; `a-01.mdx` keeps frontmatter only.

## Build order
0. Build; keep a copy of `dist/` in the scratchpad.
1. Failing test first: `scripts/check-about.mjs`, chained into `npm test`. It
   checks: no reference to a removed page; no buttons; each `IMG-A01-*` photo
   used once and registered; four quotes; "McGonnigle"; "150 t" on About while
   `home.ts` keeps "48 t"; "About" after "Proof"; no footer "Careers"; five
   social links; no typed "150 Te" in `about.ts`.
2. Photos into `src/assets/about/`, from a new export of page 2 (see Photos);
   `npm run strip-exif`; register in `media.ts` with the permissions given.
3. `site.js`: `SOCIAL` list, `SITE.sameAs` from it, "About" in `NAV`, "Careers"
   out of `FOOTER_NAV`. Footer icons: inline SVG, `aria-label`, no dependency.
4. In one step (the build fails in between):
   - Workbook: delete rows A-02 to A-05, update row A-01, delete SEO Keywords
     and Image Brief rows that target the removed pages (list them to the user).
     Then `npm run pagemap`.
   - Delete `a-02.mdx` to `a-05.mdx` and `Careers.astro`.
   - Remove `Careers` from the dispatcher and `TemplateName`; remove
     `vacancies` from `content.config.ts`.
5. `about.ts`, optional props on `Voices.astro` (homepage output unchanged),
   band and 2 x 2 CSS, `About.astro`, `a-01.mdx`.
6. Comments that name careers or vacancies.
7. Docs: `CLAUDE.md` (50 pages, 15 templates, §1 figure exception, §5.7 quotes,
   §7 bands, §9.3), `package.json`, `templates.md`, handoff, decisions status,
   `graphify update .`.
8. `npm run build`, `check`, `test`. Apart from header and footer, only
   `/about/` differs from the old `dist/`. Browser at 1920, 1440, 1180, 1081 and
   390 px (the menu gains an item; raise the 1080 px breakpoint if it crowds),
   keyboard, reduced motion. TypeScript and security reviews.

## Search texts
| Field | Text |
|---|---|
| Browser title (unchanged) | About RTG \| Family Business in Deck Machinery Since 1978 |
| Search description [C] | Since 1978: British-designed deck machinery built and load tested in Satu Mare, Romania. 1,500 machines delivered, ISO 9001, ISO 14001 and EN ISO 3834-2. |
| Secondary keywords [C] | family deck machinery manufacturer; British marine equipment designer; EN ISO 3834-2 fabrication Romania |

## Photos
**The deck has changed since `canva-pictures.zip` was made** (30 November). Page
2 now shows, all beside the story:

| Photo | In the zip? | Alt [C], to check against the file |
|---|---|---|
| Factory building | yes, `page-02_01` | The factory building in Satu Mare, seen from outside. |
| Blue winch package in a workshop | no | A blue winch package on its frame in the workshop. |
| Yellow framed machine in a workshop | no | A yellow framed machine in the workshop. |
| Wide strip of machining pictures | no | Machine tools at work in the factory. |

The shop floor, boring machine, research vessel and drum lift in the zip are no
longer on page 2, so they are not used. The three new pictures are needed from
the user before step 2.

## Build notes
- Only "150 t WLL" and "Fifty years" are typed figures in `about.ts`; the rest
  come from `PROOF` and `HERO_PROOF`.
- `check-about.mjs` counts the social `aria-label` inside `.ftr-social` only.
- Quote attributions confirmed from element positions on page 2.
- Before editing the workbook: `git status`, and check no other session is
  working in this repository.

## Page text (deck page 2)

### Heading
A family business in deck machinery since 1978

### Story
- **1978, where it began.** Qualified electrical engineer Robert Turner began
  his career in the deck machinery industry.
- **2003, the next generation.** Under Robert's son, Mike Turner, the family
  business continued as Romica Tie Group, bringing together British design and
  Romanian manufacturing.
- **Today, supporting customers worldwide.** Our team of around 80 engineers,
  welders, fabricators and technicians designs, builds, tests and supports RTG
  equipment for customers around the world.
- **1,500** machines delivered.
- **Trusted by industry leaders.** Fugro has used RTG handling systems across
  seven vessels over a 14-year period. Our customers also include Gardline,
  Geoquip Marine, MMT, IHC, Hyundai Heavy Industries and Damen.

### Engineering deck machinery since 1978
Fifty years of family experience in marine deck machinery, an in-house design
office, and production certified to marine class rules.

- **A long track record.** 1978: Robert Turner enters the deck machinery
  industry. 2003: Romica Tie Group formed, combining British design with
  Romanian manufacturing. Today: around 80 engineers, welders, fabricators and
  technicians. 1,500 machines and 250 projects for over 50 clients.
- **Audited and class-approved.** ISO 9001:2015 and ISO 14001:2015, certified by
  TÜV PROFi CERT. DNV welding workshop approval. BV Mode II recognition.
  EN ISO 3834-2 welding quality.
- **Engineering in-house.** Romica Engineering 2003 design office. 3D CAD
  modelling and structural FEA. Hydraulic, mechanical and electrical system
  design. PLC and HMI software written in-house. Class drawing packages for DNV
  and BV.

Figures: 1978 family business founded; 1,500 machines delivered; 3,000 m CPT
working-depth record; 150 Te in-house load testing.

### From the specification to tested equipment [C: deck says "to a tested equipment"]
Every machine starts from the vessel, the duty and the class rules, and follows
the same seven steps.

1. Requirements: vessel, duty, deck space and class rules.
2. Design: 3D CAD, FEA and class drawings.
3. Manufacture: fabrication, machining and coating.
4. Integration: mechanical, hydraulic and electrical.
5. Factory testing: load tests to 150 Te, class witnessed.
6. Commissioning: installation and sea trials.
7. Service life: spares, refurbishment and class renewal.

| Application | Typical equipment | What matters |
|---|---|---|
| Oceanographic research | CTD, coring and trawl winches; heave-compensated umbilical winches; A-frames | Fine speed and tension control; compact footprint |
| Ocean and seabed survey | ROV and AUV LARS; umbilical and geotechnical coring winches | Continuous duty; slip rings and fibre optics |
| Seismic | Source array winches, streamer reels and heavy stern rollers | Fast deployment; cable protection |
| Cable lay | Cable tensioners (5 to 20 Te); pull-in and lifting winches | Steady tension; minimum bend radius |
| Decommissioning | Recovery tensioners; heavy lifting and pull-in winches | Margin for unknown loads; tested brakes |
| Towing, salvage and mooring | Traction, mooring and towing winches; windlasses and capstans | Constant tension; controlled release |

Equipment ranges: winches from 240 kg to 150 t WLL; launch and recovery systems
from 5 to 40 Te; cable tensioners from 5 to 20 Te; cranes and davits; hydraulic
power units; portable and containerised spreads.

### What our clients say
- "Winches have been designed to meet specific deck arrangements or deck space
  determined by Fugro. Fugro is happy to work with REL." Blair McGonnigle,
  Product Owner, Marine Seismic Operations, Fugro.
- "The quality of the design, good communication with the customer and the
  equipment delivery in time were highly appreciated." Ki-su Kim, Deputy General
  Manager, Hyundai Heavy Industries.
- "We have two winches from Romica in service and both have proven reliable in
  use. The documentation supplied is clear and detailed, which makes sourcing
  spare parts straightforward, and the team have been on hand to support us when
  we've needed them." Geophysics Director, Spectrum.
- "We've purchased bespoke winches from Romica to support our offshore
  geotechnical operations and have been very happy with the equipment's quality
  and the support we've received. From the outset, the Romica team were
  proactive in developing the equipment around our operational requirements and
  have continued to provide excellent support and service since delivery. They've
  also been responsive when we've needed modifications or further development,
  which has been particularly valuable as our requirements have evolved."
  Brenton Noakes, Atlantis Geoservices Ltd.

## Taken as follows unless the user says otherwise
1. The equipment ranges are plain text. Links would put "150 t" one click from
   the Winches page's 48 t.
2. Keyword rows for the removed pages are deleted.
