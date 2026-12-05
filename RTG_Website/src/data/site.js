// Site-level constants. Plain .js so astro.config.mjs can import it too.

/** The company's profiles, as the live site links them. Footer icons and the
 *  Organization sameAs both read this list. */
export const SOCIAL = [
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=228650280545572' },
  { id: 'x', label: 'X', href: 'https://twitter.com/romicaengineer1' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/romicaengineering/' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/romica-engineering' },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/channel/UCykVMDI8lQjUoDZO03wy8bg' },
];

export const SITE = {
  /** BLOCKING DECISION before launch — see CLAUDE.md. Every canonical, OG tag,
   *  sitemap entry and schema node depends on this value. */
  origin: 'https://www.romicatiegroup.com',
  name: 'Romica Tie Group',
  shortName: 'RTG',
  tagline: 'Custom deck machinery for research, survey and offshore vessels',
  founded: '2003',
  locations: [
    { country: 'GB', locality: 'United Kingdom', role: 'Design' },
    { country: 'RO', locality: 'Satu Mare', role: 'Manufacture' },
  ],
  sameAs: SOCIAL.map((s) => s.href),
  ogImageDir: '/assets/og',
};

/** Primary navigation, in the order the site owner set. "Quality" points at the
 *  test facility until the Proof restructure builds its replacement. */
export const NAV = [
  { label: 'About us', href: '/about/' },
  { label: 'Sectors', href: '/sectors/' },
  { label: 'Equipment', href: '/equipment/' },
  { label: 'Manufacturing', href: '/contract-manufacturing/' },
  { label: 'Lifecycle', href: '/lifecycle/' },
  { label: 'Quality', href: '/proof/test-facility/' },
  { label: 'Case studies', href: '/proof/case-studies/' },
];

export const FOOTER_NAV = [
  {
    heading: 'Buying',
    links: [
      { label: 'Sectors', href: '/sectors/' },
      { label: 'Equipment', href: '/equipment/' },
      { label: 'Lifecycle', href: '/lifecycle/' },
      { label: 'Contract manufacturing', href: '/contract-manufacturing/' },
    ],
  },
  {
    heading: 'Capabilities',
    links: [
      { label: 'Case studies', href: '/proof/case-studies/' },
      { label: 'Test facility', href: '/proof/test-facility/' },
      { label: 'Certifications', href: '/proof/certifications-approvals/' },
      { label: 'Datasheets', href: '/resources/datasheets/' },
      { label: 'Catalogues', href: '/resources/catalogues/' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About RTG', href: '/about/' },
      { label: 'Careers', href: '/careers/' },
      { label: 'Contact', href: '/contact/' },
    ],
  },
];

/** Consent and the two services it holds back. The same accounts the legacy
 *  site uses, so analytics history and the OneTrust configuration carry
 *  over. OneTrust's category ids are fixed by that configuration:
 *  C0002 Performance, C0003 Functional. */
export const CONSENT = {
  oneTrust: '413a8916-90f2-4a76-a336-3f3839d743d3',
  analytics: 'G-E3LKWVYPMK',
  chatra: 'iraKxKmohhNY38Mu9',
  performance: 'C0002',
  functional: 'C0003',
};

export const LEGAL_NAV = [
  { label: 'Privacy', href: '/privacy/' },
  { label: 'Cookies', href: '/cookies/' },
  { label: 'Terms', href: '/terms/' },
  { label: 'Accessibility', href: '/accessibility/' },
];

/** Verified proof figures. Any number shown on the site comes from here so a
 *  single correction propagates everywhere. */
export const PROOF = {
  /** The family business. Romica Tie Group itself dates from 2003 (SITE.founded). */
  since: 1978,
  staff: 80,
  machines: 1500,
  projects: 250,
  clients: 50,
  cptDepthM: 3000,
  loadTestTe: 150,
  /** Workshop figures from the Manufacturing page of the deck. */
  disciplines: 7,
  envelopeM: 12,
  envelopeT: 25,
  pressureBar: 400,
};

/**
 * Display form of each PROOF figure — pre-formatted value for the .ct
 * count-up (src/lib/motion.ts) plus a generic label. Used by ProofBar.astro
 * and Fig.astro. The homepage (src/data/home.ts) reads PROOF directly.
 */
export const PROOF_DISPLAY = {
  // 'Since 1978', not a bare 1978: a bare number counts up and prints as 1,978.
  since: { value: `Since ${PROOF.since}`, label: 'Family business' },
  staff: { value: `${PROOF.staff}`, label: 'Engineers, welders, fitters and technicians' },
  machines: { value: PROOF.machines.toLocaleString('en-GB'), label: 'Machines delivered' },
  projects: { value: `${PROOF.projects}+`, label: `Projects for ${PROOF.clients}+ clients` },
  clients: { value: `${PROOF.clients}+`, label: 'Clients served' },
  cptDepthM: { value: `${PROOF.cptDepthM.toLocaleString('en-GB')} m`, label: 'Proven CPT sampling working depth' },
  loadTestTe: { value: `${PROOF.loadTestTe} Te`, label: 'Load tested in-house' },
  disciplines: { value: `${PROOF.disciplines}`, label: 'Disciplines in-house, from plate cutting to load testing' },
  envelope: { value: `${PROOF.envelopeM} m / ${PROOF.envelopeT} t`, label: 'Blasting, painting and crane envelope' },
  pressureBar: { value: `${PROOF.pressureBar} bar`, label: 'Hydraulic pressure testing' },
  classMarks: { value: 'DNV & BV', label: 'Class-certified marine production' },
};

/** Fills "{loadTestTe}"-style tokens in frontmatter text, which cannot use
 *  <Fig>. Unknown tokens (Hub's "{designs}") are left for their own caller.
 *  @param {string | undefined} s
 *  @returns {string | undefined} */
export const withFigs = (s) => s?.replace(/\{(\w+)\}/g, (token, key) => PROOF_DISPLAY[key]?.value ?? token);
