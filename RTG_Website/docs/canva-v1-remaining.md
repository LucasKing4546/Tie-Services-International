# Canva Ver 1: remaining work, split between agents

Date: 2026-12-26. Context: `docs/canva-v1-plan.md`. Changes are uncommitted.
Last full run of `npm run build` and `npm test`: passed.

## Rules for every agent

- No commit, push or deploy.
- Edit only the files in your own row.
- Leave the footer preview (`Base.astro`, `ocean.css`), `src/assets/canva-presentation*` and `docs/RTG-information-requests-*.pdf` alone.
- Only the lead runs `npm run build` (`dist/` is shared).
- Don't rewrite RTG's copy. Fix clear typos only.

## Order

1. Lead: build, then `npx astro preview --port 4329` (one may still be running).
2. Agents A, B, C in parallel.
3. Agent D, after A.
4. Agent E, last.

## Agents

| Agent | Type | Writes | Job |
|---|---|---|---|
| A. Visual check | e2e-runner | nothing | Screenshot and report defects |
| B. Canva spelling | general-purpose | Canva only | Finish the spelling pass |
| C. Project notes | general-purpose | `CLAUDE.md`, `docs/` | Bring notes up to date |
| D. Fixes | general-purpose | `src/` | Fix what A reports |
| E. Review | code-reviewer | nothing | Check the diff against the deck |

### A. Visual check

Pages: `/`, `/about/`, `/sectors/` and its six pages, `/equipment/` and its six ranges, `/lifecycle/` and L-01 to L-04, `/contract-manufacturing/`, `/total-quality-management/`, `/contact/`. Desktop and phone width.

Look for: badly cropped photos (certificates and drawings especially), black backgrounds, portrait photos in the homepage carousels, wrong alt text, the DNV/BV logos (only E-01, E-02, E-06), the S-00 collage, the L-00 mission sentence.

### B. Canva spelling

Design `DAHcNR8uI7M`.

- Check "NAS 1638ld" (Equipment page) and fix it if it shows.
- Read all 10 pages for other spelling mistakes.
- Canva could not render a preview last time: read the text back before saving.
- Report, don't change: postcode "450278" (site says 440278) and "400 bar" on Manufacturing (site says 500).

### C. Project notes

- `CLAUDE.md`: old range names in the Equipment bullet.
- `CLAUDE.md` §6 exception: the risk was spelled out for the winch assembly drawing and the two certificates. The bush drawing (L-04) and the monitor showing a maker's name (C-00) were covered only by "every image is good".
- `docs/HANDOFF-restructure.md`: add this pass.

### D. Fixes

Fix A's defects. Images are in `src/assets/`, registered in `src/data/media.ts`. High-resolution deck export (temporary, may be gone): `C:\Users\lucas\AppData\Local\Temp\claude\4bce495dcd828f62\51be8093-b98a-4ce0-8550-b8ae8503ba34\scratchpad\pro.pdf`.

### E. Review

Compare the diff with the deck text and the decisions in `canva-v1-plan.md`. Then the lead runs `npm run build`, `npm test`, `npm run check` and stops the preview.

## Tell the owner at the end

- In-house load testing changed from **150 Te to 50 Te** across the site.
- Canva was edited without a visual preview.
- The pressure test photo on Quality is still a placeholder.
- Questions: which postcode is right, and is there a phone number for "call today"?
