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
 * IMG-E00-A is a full-vessel cutaway CAD render, not a photograph, and its
 * ownership is unconfirmed — check it alongside the rest of the
 * non-photographic material before launch. IMG-E00-B (a real camera photo)
 * is used as E-00's hero instead; A stays on the page as a supporting image.
 *
 * The four-staff team graphic (src/assets/contact/x01-team.jpg) is not
 * registered: it has names and roles baked into the image, so PageHero's
 * caption/scrim treatment overlaps it. Register it when a plain "meet the
 * team" block exists.
 */
import type { ImageMetadata } from 'astro';

import s00a from '../assets/sectors/s00-a.jpg';
import s00d from '../assets/sectors/s00-d.jpg';
import s00e from '../assets/sectors/s00-e.jpg';
import s00f from '../assets/sectors/s00-f.png';
import s01a from '../assets/sectors/s01-a.jpg';
import s01b from '../assets/sectors/s01-b.jpg';
import s01c from '../assets/sectors/s01-c.jpg';
import s01d from '../assets/sectors/s01-d.jpg';
import s02a from '../assets/sectors/s02-a.jpg';
import s02b from '../assets/sectors/s02-b.png';
import s02c from '../assets/sectors/s02-c.jpg';
import s03a from '../assets/sectors/s03-a.jpg';
import s03b from '../assets/sectors/s03-b.png';
import s03c from '../assets/sectors/s03-c.jpg';
import s04a from '../assets/sectors/s04-a.jpg';
import s04b from '../assets/sectors/s04-b.jpg';
import s04c from '../assets/sectors/s04-c.jpg';
import s05a from '../assets/sectors/s05-a.jpg';
import s05b from '../assets/sectors/s05-b.jpg';
import s05c from '../assets/sectors/s05-c.jpg';
import s06a from '../assets/sectors/s06-a.jpg';
import s06b from '../assets/sectors/s06-b.png';
import s06c from '../assets/sectors/s06-c.png';

import homeA from '../assets/home/home-fleet-vessel.jpg';
import e00a from '../assets/equipment/e00-system-overview.jpg';
import e00b from '../assets/equipment/e00-deck-spread.jpg';
import e02a from '../assets/equipment/e02-winch-drum.jpg';
import e02b from '../assets/equipment/e02-deployment-frame.jpg';
import e02c from '../assets/equipment/e02-hpu.jpg';
import e02d from '../assets/equipment/e02-ds01-guarded.jpg';
import e02e from '../assets/equipment/e02-ds01-panel.jpg';
import e02f from '../assets/equipment/e02-ds38-hpu-b.jpg';
import e02g from '../assets/equipment/e02-ds38-winch.jpg';
import e03a from '../assets/equipment/e03-compact-winch.jpg';
import e03b from '../assets/equipment/e03-ds83-unit.jpg';
import e03c from '../assets/equipment/e03-ds83-pair.jpg';
import e04a from '../assets/equipment/e04-ds11-overall.jpg';
import e04b from '../assets/equipment/e04-ds11-drive.jpg';
import e04c from '../assets/equipment/e04-ds11-detail.jpg';
import e05a from '../assets/equipment/e05-umbilical-winch.jpg';
import e05b from '../assets/equipment/e05-ds63-aframe.jpg';
import e06a from '../assets/equipment/e06-mooring-winch.jpg';
import e06b from '../assets/equipment/e06-ds80-side.jpg';
import e06c from '../assets/equipment/e06-ds74-a.jpg';
import e06d from '../assets/equipment/e06-ds74-b.jpg';
import e06e from '../assets/equipment/e06-ds74-c.jpg';
import e07a from '../assets/equipment/e07-aframe-deployment.jpg';
import e07b from '../assets/equipment/e07-ds96-a.jpg';
import e07c from '../assets/equipment/e07-ds96-b.jpg';
import e07d from '../assets/equipment/e07-ds96-c.jpg';
import e10a from '../assets/equipment/e10-tracks-gripping.jpg';
import e10b from '../assets/equipment/e10-skid-hpu.jpg';
import l00a from '../assets/lifecycle/l00-deck-work.jpg';

export const MEDIA: Record<string, ImageMetadata> = {
  'IMG-H01-A': homeA,
  'IMG-S00-A': s00a,
  'IMG-S00-D': s00d,
  'IMG-S00-E': s00e,
  'IMG-S00-F': s00f,
  'IMG-S01-A': s01a,
  'IMG-S01-B': s01b,
  'IMG-S01-C': s01c,
  'IMG-S01-D': s01d,
  'IMG-S02-A': s02a,
  'IMG-S02-B': s02b,
  'IMG-S02-C': s02c,
  'IMG-S03-A': s03a,
  'IMG-S03-B': s03b,
  'IMG-S03-C': s03c,
  'IMG-S04-A': s04a,
  'IMG-S04-B': s04b,
  'IMG-S04-C': s04c,
  'IMG-S05-A': s05a,
  'IMG-S05-B': s05b,
  'IMG-S05-C': s05c,
  'IMG-S06-A': s06a,
  'IMG-S06-B': s06b,
  'IMG-S06-C': s06c,
  'IMG-E00-A': e00a,
  'IMG-E00-B': e00b,
  'IMG-E02-A': e02a,
  'IMG-E02-B': e02b,
  'IMG-E02-C': e02c,
  'IMG-E02-D': e02d,
  'IMG-E02-E': e02e,
  'IMG-E02-F': e02f,
  'IMG-E02-G': e02g,
  'IMG-E03-A': e03a,
  'IMG-E03-B': e03b,
  'IMG-E03-C': e03c,
  'IMG-E04-A': e04a,
  'IMG-E04-B': e04b,
  'IMG-E04-C': e04c,
  'IMG-E05-A': e05a,
  'IMG-E05-B': e05b,
  'IMG-E06-A': e06a,
  'IMG-E06-B': e06b,
  'IMG-E06-C': e06c,
  'IMG-E06-D': e06d,
  'IMG-E06-E': e06e,
  'IMG-E07-A': e07a,
  'IMG-E07-B': e07b,
  'IMG-E07-C': e07c,
  'IMG-E07-D': e07d,
  'IMG-E10-A': e10a,
  'IMG-E10-B': e10b,
  'IMG-L00-A': l00a,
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
