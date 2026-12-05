# Task A: About restructure (decisions, 2026-12-05)

**Status: confirmed by the user and built on 2026-12-05.**

Source: Canva deck `DAHcNR8uI7M`, page 2 only ("ABOUT RTG - Homepage"). Pages 8
and 9 are not part of About. Nothing deploys until the whole restructure is done.

## Pages

| ID | Address | What happens |
|---|---|---|
| A-01 | `/about/` | One page, built from deck page 2. Keeps its ID and heading |
| A-02, A-03, A-04 | people and facility, QHSE, sustainability | Removed |
| A-05 | `/about/careers/` | Removed, with the footer "Careers" link |

No redirects: the new site has never been public.

**Superseded later on 2026-12-05:** Careers is back, as H-02 at `/careers/`,
directly under Home, with the text it had before.

## Decided by the user
- The page looks like the homepage (solid bands, each a shade deeper) and tells
  a story the way the homepage does, in its own sections.
- Careers, values, "Visit us", QHSE, sustainability and the "RTG to supply"
  placeholders are dropped.
- **Figures follow the deck on this page:** "winches from 240 kg to 150 t WLL"
  and "Fifty years of family experience". The rest of the site keeps 48 t and
  "since 1978". The user was told the pages would disagree.
- **Quotes:** the deck's four (Fugro, Hyundai Heavy Industries, Spectrum,
  Atlantis Geoservices). The homepage keeps its three. RTG must hold written
  permission from each person quoted before launch.
- **Social icons** in the footer on every page: Facebook, X, Instagram,
  LinkedIn, YouTube.
- **Photos:** page 2's own. The user's "use all five" was answered about the old
  zip pictures; the deck has since changed (see `docs/about-plan.md`).
- **Menu:** "About" is added after "Proof".

## Not asked, taken as follows unless the user says otherwise
- Section order follows the deck: story (1978, 2003, today, machines delivered,
  trusted by), experience and certification with four figures, seven-step
  process with the applications table and equipment ranges, client quotes.
- Deck text as written, clear typos fixed. Section numbers are not published.
- No buttons and no closing contact section, as the deck page has none.
- The homepage does not change.
- Social addresses, taken from today's live site:
  - `https://www.facebook.com/profile.php?id=228650280545572`
  - `https://twitter.com/romicaengineer1`
  - `https://www.instagram.com/romicaengineering/`
  - `https://www.linkedin.com/company/romica-engineering`
  - `https://www.youtube.com/channel/UCykVMDI8lQjUoDZO03wy8bg`
- Browser title, search description, keywords and photo alt text: Claude drafts
  them with the plan; the user approves.

- The Fugro person is built as "McGonnigle", following
  `docs/proof-restructure.md`, which was still awaiting confirmation. The user
  had earlier given "McGunnigle" here. To be confirmed.

## For the planner
- Manufacturing is committed (`c0593395`, `d9de1dc2`): start from those page and
  template counts.
- Deck page 2 states ISO 9001:2015, ISO 14001:2015 and EN ISO 3834-2, while
  Y-03 still marks ISO 9001 and 3834-2 "TO SUPPLY". Y-03 is not changed here.
- `CLAUDE.md`: record the figure exception (§1), the quotes (§5.7), the page and
  template counts, and the homepage-style bands on About (§7).
- Removing A-05 leaves the Careers template and `vacancies` unused.
- Check SEO Keywords rows that target A-02 to A-05, and links to the removed
  pages.
