# Task Y: remove the Shipyards section (decisions and plan, 2026-12-05)

**Status: decisions answered and plan approved by the user on 2026-12-05;
built.** Done before the Manufacturing build.

## Decisions

| ID | What happens |
|---|---|
| Y-00, Y-01, Y-02 | Removed, with their menu and footer links |
| Y-03 Certifications | Kept, moved under Proof |
| Y-04 Vendor qualification pack | Kept as it is. The user will move it later (destination not yet given) |

- The text on Y-00, Y-01 and Y-02 is dropped. None of it moves.
- No redirects: the new site has never been public.

Done during the build, beyond the plan:
- The workbook's SEO Keywords sheet loses the four rows that targeted removed
  pages: "shipyard subcontract fabrication" (High), "marine steel subcontractor"
  (High), "sea fastening fabrication" (Medium), all Y-01, and "newbuild vessel
  deck machinery" (Medium, Y-02).
- The Y-03 workbook row sits after P-08, so Certifications stays the last card on
  the Proof page.

Not asked, kept as they are unless the user says otherwise:
- Y-03's new address is `/proof/certifications-approvals/`. Its ID, text, title
  and vendor pack button do not change.
- The `AV03` buyer route (yards and integrators) stays as a tag on other pages.

## Plan
1. Workbook (edit through Excel): delete rows Y-00, Y-01, Y-02; Y-03 gets
   section "Proof" and the new address. Then `npm run pagemap`.
2. Delete `y-00.mdx`, `y-01.mdx`, `y-02.mdx`.
3. `src/data/site.js`: remove "Shipyards" from `NAV` and "Shipyards &
   integrators" from `FOOTER_NAV`; point the footer "Certifications" link at the
   new address.
4. Correct the comments that name the old address or Y-00 (`Hub.astro`).
5. `CLAUDE.md`: page count (63 to 60), template counts (Hub 9 to 8, Service 6 to
   4).
6. `npm run build` (includes the audits), `npm test`, `graphify update .`. Check
   the header, footer and Proof page in the browser.
7. `docs/HANDOFF-restructure.md`: add the Y row.
8. Afterwards, update the page counts in `docs/manufacturing-plan.md`.
