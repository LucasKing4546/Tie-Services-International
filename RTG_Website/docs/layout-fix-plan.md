# Layout fix: four Claude sessions in parallel

Date: 2026-12-26. All four work in the same folder, on `main`. No commits.

## The layout to copy

Commit `b7ec483e` (2026-12-12), "alternating text and photo rows":
text and photos sit side by side, sides alternate, the page width is filled.
See it with `git show b7ec483e -- RTG_Website/src/content/pages/q-00.mdx RTG_Website/src/styles/blocks.css`.

Rules for every page:

- Each photo belongs to the text beside it. No loose stacks of photos between sections.
- A row's photos end level with its text. No holes, no thin slivers, no heavy crops.
- Too many photos for a row: use the best two or three and leave the rest out.
  List what was left out for the owner.
- Never crop a drawing or a certificate.

## Who owns what

| Session | Pages | Writes only |
|---|---|---|
| 1 Quality | Q-00 | `q-00.mdx`, `quality.css`, `check-proof.mjs` |
| 2 Manufacturing | C-00 | `c-00.mdx`, `manufacturing.css`, `check-manufacturing.mjs` |
| 3 Lifecycle | L-00 to L-05 | `l-0*.mdx`, `lifecycle.css`, `Service.astro`, `Guide.astro`, `check-lifecycle.mjs` |
| 4 Sectors | S-00 to S-06 | `s-0*.mdx`, `sectors.css`, `Sector.astro`, `Hub.astro` |

Each session creates its own CSS file in `src/styles/`, imports it from its own
files, and scopes every rule to its own pages.

Frozen for all four: `blocks.css`, `tokens.css`, `media.ts`, `pages.ts`,
`MediaBand.astro`, `FeatureRow.astro`, `ImageSlot.astro`, `CLAUDE.md`,
`graphify-out/`. If a change there is unavoidable, write it in the final report
and it is done after all four finish.

`Hub.astro` also renders L-00 and E-00. Session 4 must leave both looking the
same. Session 3 fixes L-00 from `l-00.mdx` and `lifecycle.css` only.

## Certificates move from Manufacturing to Quality

- Session 2 removes `IMG-C00-T` (material certificate) and `IMG-C00-U` (DNV
  certificate) from C-00.
- Session 1 adds them to Q-00, in the certifications section, readable and whole.
- The winch drawing stays on C-00.

## Prompts to paste

All four can start at once, in `RTG_Website`.

**Session 1, Quality**

> Read RTG_Website/docs/layout-fix-plan.md. You are session 1 (Quality). Fix the
> layout of /total-quality-management/ following "The layout to copy". Add the two
> certificates IMG-C00-T and IMG-C00-U to the certifications section.

**Session 2, Manufacturing**

> Read RTG_Website/docs/layout-fix-plan.md. You are session 2 (Manufacturing). Fix
> the layout of /contract-manufacturing/ following "The layout to copy". Remove the
> two certificates IMG-C00-T and IMG-C00-U from the page.

**Session 3, Lifecycle**

> Read RTG_Website/docs/layout-fix-plan.md. You are session 3 (Lifecycle). Fix the
> layout of /lifecycle/ and all five pages under it following "The layout to copy".

**Session 4, Sectors**

> Read RTG_Website/docs/layout-fix-plan.md. You are session 4 (Sectors). Delete the
> eight-picture collage (IMG-S00-G) from /sectors/ and redo that page's layout
> following "The layout to copy". The page looks bad as a whole, not only the
> collage. Check the six sector pages the same way.

## Rules for every session

- No commit, push or deploy.
- The folder is shared and nothing is committed, so never run `git checkout`,
  `restore`, `reset`, `stash` or `clean`. They would wipe other sessions' work.
  `git show` and `git diff` are fine.
- Don't rewrite RTG's copy.
- Use the dev server at http://localhost:4321/ (start `npm run dev` only if it is
  down). Don't stop it.
- Don't run `npm run build`: `dist/` is shared.
- Check your own pages with screenshots at 1440, 1000 and 390 px and fix what
  looks wrong. Don't wait for the owner.
- `npm test` and `npm run check` pass. A failure in another session's files is
  not yours to fix.

## After all four finish (one session)

Make any frozen-file changes they reported, move the certificate exception in
`CLAUDE.md` §6 from C-00 to Q-00, run build, test and check, look at all the
pages once more, and run `graphify update .`.
