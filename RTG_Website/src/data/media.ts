/**
 * Real photography, keyed by the same Image Brief ref an MDX file uses.
 * ImageSlot looks a ref up here: a hit renders an optimised <Image>, a miss
 * renders the placeholder plate.
 *
 * Imported rather than served from public/, so Astro fingerprints each file
 * and sharp emits responsive AVIF/WebP.
 *
 * The ORIGINAL can ship too: Astro keeps an imported file in the build
 * whenever code reads a property of it (width, height — ImageSlot, MediaBand
 * and orientationOf below all do). So every file here must be safe to
 * publish as-is: run `npm run strip-exif` after adding a photograph, which
 * bakes in the rotation and removes camera metadata (GPS, device, time).
 * `npm run audit:protection` fails on any image that still carries it.
 *
 * PROVENANCE (copyright-sensitive — check this before adding or re-enabling
 * any entry): only photographs RTG owns or holds the rights to are listed
 * here. Files that read as third-party press or stock stay out until
 * ownership or licence is confirmed — publishing them would be a copyright
 * exposure (CLAUDE.md §6).
 *
 * The sector photographs (assets/sectors/s00-* to s06-*) come from page 3 of
 * RTG's Canva deck. On 2026-11-30 the site owner confirmed that RTG has the
 * rights to the stock-looking ones, that those which had looked
 * AI-generated are real, and that the ones showing other branding
 * (IMG-S00-F among them) may be published as they are. IMG-S00-F has had its
 * white background cut away. It and IMG-S00-D, the overview's header, are
 * upscaled with Real-ESRGAN from originals under 500 px wide, so their fine
 * detail is partly generated (the maker's badge on IMG-S00-F is kept from the
 * original pixels); replace them if larger originals turn up.
 *
 * IMG-H01-A (homepage hero) shows a client's vessel with the client's name
 * visible on the wheelhouse, published on the user's explicit instruction
 * ("we can use the Fugro picture"). On 2026-10-07 the user also authorised
 * naming the client in the homepage vessel banner (home/Fleet.astro). That
 * covers that one block; no written permission is on file (CLAUDE.md §5.7),
 * so no other page text names them.
 *
 * IMG-E0* are the Equipment photos from RTG's Canva deck (pages 3 and 4). On
 * 2026-11-30 the site owner confirmed IMG-E01-E, which had looked
 * AI-generated, is real, and that IMG-E02-B may be published with its
 * "romica engineering" / "REL" lettering, and the same for IMG-E04-B and
 * IMG-E05-F, which show the old name too. IMG-DS* and IMG-10TE-* are the
 * machine pages' photos.
 *
 * IMG-L* are the Lifecycle photos from RTG's Canva deck (pages 5 and 6),
 * placed by the site owner's decisions of 2026-11-30
 * (docs/lifecycle-restructure.md). Retouched: IMG-L00-A (slide number cropped
 * off), IMG-L03-B (a shop crane's lettering and a camera date stamp cropped
 * off), IMG-L03-A (vessel name and port painted out; the water bag maker's
 * lettering stays). Used as they are by the site owner's decision, as
 * exceptions to CLAUDE.md §6 on component makes: IMG-L00-C, IMG-L03-F and
 * IMG-L03-H show marks on bought-in parts. IMG-L03-G is used as it is with a
 * shop crane's "Street" lettering and a worker whose face is visible;
 * IMG-L03-H also shows a worker's face and is used as it is. IMG-L04-A is the
 * former IMG-L00-A and is not from the deck. A ref may appear on several
 * Lifecycle pages, never twice on one page.
 *
 * IMG-A01-* are page 2 of the Canva deck, for About. A is the factory
 * building (old TIE and REL signs, parked cars whose
 * number plates are blurred); B to D were supplied by the
 * site owner on 2026-12-05 as small screenshots, so replace them with larger
 * originals when there are any. B and C show a shop crane's lettering.
 *
 * The four-staff team graphic (src/assets/contact/x01-team.jpg) is not
 * registered: it has names and roles baked into the image, so PageHero's
 * caption/scrim treatment overlaps it. Register it when a plain "meet the
 * team" block exists.
 *
 * 2026-12-28: casual and repeated photos were replaced (files ending -v2, -v3,
 * from the Canva export and the old deployed site), so the notes below about
 * C00-C and -M describe the photos they held before.
 *
 * IMG-C00-* are the Manufacturing photos from page 7 of the deck. On
 * 2026-12-03 the site owner confirmed that IMG-C00-C, -D, -E and -H, which
 * look like stock or maker's images, may be published, that logos on workshop
 * machines stay, and that IMG-C00-L and -M are used as they are although they
 * show recognisable faces, a cap logo and printed supplier boxes. IMG-C00-J
 * shows the shop crane lettering "Street". Trimmed to rectangles: IMG-C00-B,
 * -F, -G, -H, -K, -L, -M (IMG-C00-B loses part of the jacket logo, decided
 * 2026-12-05).
 */
import type { ImageMetadata } from 'astro';

import e06c from '../assets/equipment/e06-c.jpg';
import l04b from '../assets/lifecycle/l04-b.jpg';
import l04c from '../assets/lifecycle/l04-c.jpg';
import l04d from '../assets/lifecycle/l04-d.jpg';
import l04e from '../assets/lifecycle/l04-e.jpg';
import l04f from '../assets/lifecycle/l04-f.jpg';
import l04g from '../assets/lifecycle/l04-g.jpg';
import l04h from '../assets/lifecycle/l04-h.jpg';
import c00z from '../assets/manufacturing/c00-z.jpg';
import c00aa from '../assets/manufacturing/c00-aa.jpg';
import l04m from '../assets/lifecycle/l04-m.jpg';
import c00qv2 from '../assets/manufacturing/c00-q-v2.jpg';
import c00mv2 from '../assets/manufacturing/c00-m-v2.jpg';
import c00iv2 from '../assets/manufacturing/c00-i-v2.jpg';
import q00iv2 from '../assets/quality/q00-i-v2.jpg';
import q00jv2 from '../assets/quality/q00-j-v2.jpg';
import q00bv2 from '../assets/quality/q00-b-v3.jpg';
import q00kv2 from '../assets/quality/q00-k-v2.jpg';
import q00lv2 from '../assets/quality/q00-l-v2.jpg';
import h02av2 from '../assets/home/h02-a-v2.jpg';
import h02bv2 from '../assets/home/h02-b-v2.jpg';
import e06ev2 from '../assets/equipment/e06-e-v2.jpg';
import s00jv2 from '../assets/sectors/s00-j-v2.jpg';
import s04cv2 from '../assets/sectors/s04-c-v2.jpg';
import e01ev3 from '../assets/equipment/e01-e-v3.jpg';
import s02bv3 from '../assets/sectors/s02-b-v3.jpg';
import s04bv3 from '../assets/sectors/s04-b-v3.jpg';
import e06dv3 from '../assets/equipment/e06-d-v3.jpg';
import c00cv3 from '../assets/manufacturing/c00-c-v3.jpg';
import q00cv3 from '../assets/quality/q00-c-v3.jpg';
import q00ev3 from '../assets/quality/q00-e-v3.jpg';
import q00gv3 from '../assets/quality/q00-g-v3.jpg';
import h02cv3 from '../assets/home/h02-c-v3.jpg';
import l00dv3 from '../assets/lifecycle/l00-d-v3.jpg';
import l01dv3 from '../assets/lifecycle/l01-d-v3.jpg';
import l00ev3 from '../assets/lifecycle/l00-e-v3.jpg';
import l03iv3 from '../assets/lifecycle/l03-i-v3.jpg';
import l00fv3 from '../assets/lifecycle/l00-f-v3.jpg';
import l01ev3 from '../assets/lifecycle/l01-e-v3.jpg';
import l01fv3 from '../assets/lifecycle/l01-f-v3.jpg';
import l01gv3 from '../assets/lifecycle/l01-g-v3.jpg';
import l03jv3 from '../assets/lifecycle/l03-j-v3.jpg';
import l03kv3 from '../assets/lifecycle/l03-k-v3.jpg';
import l04nv3 from '../assets/lifecycle/l04-n-v3.jpg';
import l04jv3 from '../assets/lifecycle/l04-j-v3.jpg';
import l04kv3 from '../assets/lifecycle/l04-k-v3.jpg';
import l04lv3 from '../assets/lifecycle/l04-l-v3.jpg';
import l05av3 from '../assets/lifecycle/l05-a-v3.jpg';
import c00o from '../assets/manufacturing/c00-o.jpg';
import c00p from '../assets/manufacturing/c00-p.jpg';
import c00r from '../assets/manufacturing/c00-r.jpg';
import c00s from '../assets/manufacturing/c00-s.jpg';
import c00t from '../assets/manufacturing/c00-t.jpg';
import c00u from '../assets/manufacturing/c00-u.jpg';
import c00v from '../assets/manufacturing/c00-v.jpg';
import c00w from '../assets/manufacturing/c00-w.jpg';
import q00a from '../assets/quality/q00-a.jpg';
import q00d from '../assets/quality/q00-d.jpg';
import e03d from '../assets/equipment/e03-d.jpg';
import l04i from '../assets/lifecycle/l04-i.jpg';
import c00x from '../assets/manufacturing/c00-x.jpg';
import c00y from '../assets/manufacturing/c00-y.jpg';
import q00h from '../assets/quality/q00-h.jpg';
import q00hero from '../assets/quality/q00-hero.jpg';
import s00g from '../assets/sectors/s00-g.jpg';
import s00a from '../assets/sectors/s00-a.jpg';
import s00d from '../assets/sectors/s00-d.jpg';
import s00e from '../assets/sectors/s00-e.jpg';
import s00f from '../assets/sectors/s00-f.png';
import s00h from '../assets/sectors/s00-h.jpg';
import s00i from '../assets/sectors/s00-i.png';
import s01a from '../assets/sectors/s01-a.jpg';
import s01c from '../assets/sectors/s01-c.jpg';
import s01d from '../assets/sectors/s01-d.jpg';
import s02a from '../assets/sectors/s02-a.jpg';
import s02c from '../assets/sectors/s02-c.jpg';
import s03a from '../assets/sectors/s03-a.jpg';
import s03b from '../assets/sectors/s03-b.png';
import s03c from '../assets/sectors/s03-c.jpg';
import s04a from '../assets/sectors/s04-a.jpg';
import s05a from '../assets/sectors/s05-a.jpg';
import s05b from '../assets/sectors/s05-b.jpg';
import s05c from '../assets/sectors/s05-c.jpg';
import s06a from '../assets/sectors/s06-a.jpg';
import s06b from '../assets/sectors/s06-b.png';
import s06c from '../assets/sectors/s06-c.png';

import c00a from '../assets/manufacturing/c00-a.jpg';
import c00b from '../assets/manufacturing/c00-b.jpg';
import c00d from '../assets/manufacturing/c00-d.jpg';
import c00e from '../assets/manufacturing/c00-e.jpg';
import c00f from '../assets/manufacturing/c00-f.jpg';
import c00g from '../assets/manufacturing/c00-g.jpg';
import c00h from '../assets/manufacturing/c00-h.jpg';
import c00j from '../assets/manufacturing/c00-j.jpg';
import c00k from '../assets/manufacturing/c00-k.jpg';
import c00l from '../assets/manufacturing/c00-l.jpg';
import homeA from '../assets/home/home-fleet-vessel.jpg';
import e00carda from '../assets/equipment/e00-card-a.jpg';
import e00cardb from '../assets/equipment/e00-card-b.jpg';
import e00cardc from '../assets/equipment/e00-card-c.jpg';
import e00cardd from '../assets/equipment/e00-card-d.jpg';
import e00hero from '../assets/equipment/e00-deck-spread.jpg';
import e01a from '../assets/equipment/e01-a.jpg';
import e01b from '../assets/equipment/e01-b.jpg';
import e01c from '../assets/equipment/e01-c.jpg';
import e01d from '../assets/equipment/e01-d.jpg';
import e01f from '../assets/equipment/e01-f.jpg';
import e02a from '../assets/equipment/e02-a.jpg';
import e02b from '../assets/equipment/e02-b.jpg';
import e02c from '../assets/equipment/e02-c.png';
import e02d from '../assets/equipment/e02-d.jpg';
import e03a from '../assets/equipment/e03-a.jpg';
import e03b from '../assets/equipment/e03-b.jpg';
import e03c from '../assets/equipment/e03-c.jpg';
import e04a from '../assets/equipment/e04-a.jpg';
import e04b from '../assets/equipment/e04-b.jpg';
import e04c from '../assets/equipment/e04-c.jpg';
import e05a from '../assets/equipment/e05-a.jpg';
import e05b from '../assets/equipment/e05-b.jpg';
import e05c from '../assets/equipment/e05-c.jpg';
import e05d from '../assets/equipment/e05-d.jpg';
import e05e from '../assets/equipment/e05-e.jpg';
import e05f from '../assets/equipment/e05-f.jpg';
import e06a from '../assets/equipment/e06-a.jpg';
import e06b from '../assets/equipment/e06-b.jpg';
import ds01b from '../assets/designs/ds01-b.jpg';
import ds61a from '../assets/designs/ds61-a.jpg';
import ds38b from '../assets/designs/ds38-b.jpg';
import ds01a from '../assets/designs/ds01-a.jpg';
import ds01c from '../assets/designs/ds01-c.jpg';
import ds38c from '../assets/designs/ds38-c.jpg';
import ds38a from '../assets/designs/ds38-a.jpg';
import ds83c from '../assets/designs/ds83-c.jpg';
import ds83a from '../assets/designs/ds83-a.jpg';
import ds83b from '../assets/designs/ds83-b.jpg';
import ds11a from '../assets/designs/ds11-a.jpg';
import ds11b from '../assets/designs/ds11-b.jpg';
import ds11c from '../assets/designs/ds11-c.jpg';
import ds63a from '../assets/designs/ds63-a.jpg';
import ds63b from '../assets/designs/ds63-b.jpg';
import ds80a from '../assets/designs/ds80-a.jpg';
import ds74a from '../assets/designs/ds74-a.jpg';
import ds74b from '../assets/designs/ds74-b.jpg';
import ds74c from '../assets/designs/ds74-c.jpg';
import ds33a from '../assets/designs/ds33-a.jpg';
import ds96a from '../assets/designs/ds96-a.jpg';
import ds96b from '../assets/designs/ds96-b.jpg';
import ds96c from '../assets/designs/ds96-c.jpg';
import te10a from '../assets/designs/10-te-cable-tensioner-a.jpg';
import te10b from '../assets/designs/10-te-cable-tensioner-b.jpg';
import l00a from '../assets/lifecycle/l00-a.jpg';
import l00b from '../assets/lifecycle/l00-b.jpg';
import l00c from '../assets/lifecycle/l00-c.jpg';
import l01a from '../assets/lifecycle/l01-a.jpg';
import l01b from '../assets/lifecycle/l01-b.jpg';
import l01c from '../assets/lifecycle/l01-c.jpg';
import l03a from '../assets/lifecycle/l03-a.jpg';
import l03b from '../assets/lifecycle/l03-b.jpg';
import l03c from '../assets/lifecycle/l03-c.jpg';
import l03d from '../assets/lifecycle/l03-d.jpg';
import l03e from '../assets/lifecycle/l03-e.jpg';
import l03f from '../assets/lifecycle/l03-f.jpg';
import l03g from '../assets/lifecycle/l03-g.jpg';
import l03h from '../assets/lifecycle/l03-h.jpg';
import l04a from '../assets/lifecycle/l04-a.jpg';

import a01a from '../assets/about/a01-a.jpg';
import a01b from '../assets/about/a01-b.png';
import a01c from '../assets/about/a01-c.png';
import a01d from '../assets/about/a01-d.png';

export const MEDIA: Record<string, ImageMetadata> = {
  'IMG-E00-A': e00carda,
  'IMG-E00-B': e00cardb,
  'IMG-E00-C': e00cardc,
  'IMG-E00-D': e00cardd,
  'IMG-E00-H': e00hero,
  'IMG-E01-A': e01a,
  'IMG-E01-B': e01b,
  'IMG-E01-C': e01c,
  'IMG-E01-D': e01d,
  'IMG-E01-E': e01ev3,
  'IMG-E01-F': e01f,
  'IMG-E02-A': e02a,
  'IMG-E02-B': e02b,
  'IMG-E02-C': e02c,
  'IMG-E02-D': e02d,
  'IMG-E03-A': e03a,
  'IMG-E03-B': e03b,
  'IMG-E03-C': e03c,
  'IMG-E04-A': e04a,
  'IMG-E04-B': e04b,
  'IMG-E04-C': e04c,
  'IMG-E05-A': e05a,
  'IMG-E05-B': e05b,
  'IMG-E05-C': e05c,
  'IMG-E05-D': e05d,
  'IMG-E05-E': e05e,
  'IMG-E05-F': e05f,
  'IMG-E06-A': e06a,
  'IMG-E06-B': e06b,
  'IMG-H01-A': homeA,
  'IMG-S00-A': s00a,
  'IMG-S00-D': s00d,
  'IMG-S00-E': s00e,
  'IMG-S00-F': s00f,
  'IMG-S00-H': s00h,
  'IMG-S00-I': s00i,
  'IMG-S01-A': s01a,
  'IMG-S01-C': s01c,
  'IMG-S01-D': s01d,
  'IMG-E06-C': e06c,
  'IMG-L04-B': l04b,
  'IMG-L04-C': l04c,
  'IMG-L04-D': l04d,
  'IMG-L04-E': l04e,
  'IMG-L04-F': l04f,
  'IMG-L04-G': l04g,
  'IMG-L04-H': l04h,
  'IMG-Q00-I': q00iv2,
  'IMG-Q00-J': q00jv2,
  'IMG-Q00-K': q00kv2,
  'IMG-Q00-L': q00lv2,
  'IMG-C00-Z': c00z,
  'IMG-C00-Y2': c00aa,
  'IMG-L00-D': l00dv3,
  'IMG-L00-E': l00ev3,
  'IMG-L01-D': l01dv3,
  'IMG-L01-E': l01ev3,
  'IMG-L01-F': l01fv3,
  'IMG-L03-I': l03iv3,
  'IMG-L03-J': l03jv3,
  'IMG-L04-J': l04jv3,
  'IMG-L04-K': l04kv3,
  'IMG-L04-L': l04lv3,
  'IMG-L04-M': l04m,
  'IMG-L00-F': l00fv3,
  'IMG-L01-G': l01gv3,
  'IMG-L03-K': l03kv3,
  'IMG-L04-N': l04nv3,
  'IMG-L05-A': l05av3,
  'IMG-H02-A': h02av2,
  'IMG-H02-B': h02bv2,
  'IMG-H02-C': h02cv3,
  'IMG-E06-D': e06dv3,
  'IMG-E06-E': e06ev2,
  'IMG-S00-J': s00jv2,
  'IMG-C00-O': c00o,
  'IMG-C00-P': c00p,
  'IMG-C00-Q': c00qv2,
  'IMG-C00-R': c00r,
  'IMG-C00-S': c00s,
  'IMG-C00-T': c00t,
  'IMG-C00-U': c00u,
  'IMG-C00-V': c00v,
  'IMG-C00-W': c00w,
  'IMG-Q00-A': q00a,
  'IMG-Q00-B': q00bv2,
  'IMG-Q00-C': q00cv3,
  'IMG-Q00-D': q00d,
  'IMG-Q00-E': q00ev3,
  'IMG-Q00-G': q00gv3,
  'IMG-E03-D': e03d,
  'IMG-L04-I': l04i,
  'IMG-C00-X': c00x,
  'IMG-C00-Y': c00y,
  'IMG-Q00-H': q00h,
  'IMG-Q00-TOP': q00hero,
  'IMG-S00-G': s00g,
  'IMG-S02-A': s02a,
  'IMG-S02-B': s02bv3,
  'IMG-S02-C': s02c,
  'IMG-S03-A': s03a,
  'IMG-S03-B': s03b,
  'IMG-S03-C': s03c,
  'IMG-S04-A': s04a,
  'IMG-S04-B': s04bv3,
  'IMG-S04-C': s04cv2,
  'IMG-S05-A': s05a,
  'IMG-S05-B': s05b,
  'IMG-S05-C': s05c,
  'IMG-S06-A': s06a,
  'IMG-S06-B': s06b,
  'IMG-S06-C': s06c,
  'IMG-DS01-B': ds01b,
  'IMG-DS61-A': ds61a,
  'IMG-DS38-B': ds38b,
  'IMG-DS01-A': ds01a,
  'IMG-DS01-C': ds01c,
  'IMG-DS38-C': ds38c,
  'IMG-DS38-A': ds38a,
  'IMG-DS83-C': ds83c,
  'IMG-DS83-A': ds83a,
  'IMG-DS83-B': ds83b,
  'IMG-DS11-A': ds11a,
  'IMG-DS11-B': ds11b,
  'IMG-DS11-C': ds11c,
  'IMG-DS63-A': ds63a,
  'IMG-DS63-B': ds63b,
  'IMG-DS80-A': ds80a,
  'IMG-DS74-A': ds74a,
  'IMG-DS74-B': ds74b,
  'IMG-DS74-C': ds74c,
  'IMG-DS33-A': ds33a,
  'IMG-DS96-A': ds96a,
  'IMG-DS96-B': ds96b,
  'IMG-DS96-C': ds96c,
  'IMG-10TE-A': te10a,
  'IMG-10TE-B': te10b,
  'IMG-C00-A': c00a,
  'IMG-C00-B': c00b,
  'IMG-C00-C': c00cv3,
  'IMG-C00-D': c00d,
  'IMG-C00-E': c00e,
  'IMG-C00-F': c00f,
  'IMG-C00-G': c00g,
  'IMG-C00-H': c00h,
  'IMG-C00-I': c00iv2,
  'IMG-C00-J': c00j,
  'IMG-C00-K': c00k,
  'IMG-C00-L': c00l,
  'IMG-C00-M': c00mv2,
  'IMG-L00-A': l00a,
  'IMG-L00-B': l00b,
  'IMG-L00-C': l00c,
  'IMG-L01-A': l01a,
  'IMG-L01-B': l01b,
  'IMG-L01-C': l01c,
  'IMG-L03-A': l03a,
  'IMG-L03-B': l03b,
  'IMG-L03-C': l03c,
  'IMG-L03-D': l03d,
  'IMG-L03-E': l03e,
  'IMG-L03-F': l03f,
  'IMG-L03-G': l03g,
  'IMG-L03-H': l03h,
  'IMG-L04-A': l04a,
  'IMG-A01-A': a01a,
  'IMG-A01-B': a01b,
  'IMG-A01-C': a01c,
  'IMG-A01-D': a01d,
};

/** The photograph for an Image Brief ref, or undefined while it is unshot. */
export function mediaFor(ref: string): ImageMetadata | undefined {
  return MEDIA[ref];
}

/**
 * The shape of a photograph, so a template can put it where it belongs.
 *
 * Most of RTG's own equipment photographs are portrait despite raw pixel
 * dimensions suggesting landscape — camera files carry EXIF rotation, which
 * `npm run strip-exif` bakes into the pixels, so width/height here are correct.
 * A template that assumes landscape will crop the machine in half.
 *
 * Returns undefined ("unknown", not "landscape") when there is no photograph yet.
 */
export function orientationOf(ref: string): 'portrait' | 'square' | 'landscape' | undefined {
  const m = MEDIA[ref];
  if (!m) return undefined;
  const r = m.width / m.height;
  return r < 0.95 ? 'portrait' : r < 1.15 ? 'square' : 'landscape';
}
