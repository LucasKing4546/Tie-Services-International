// Homepage content as data, so a copywriter can edit it without touching a component.
// Source: RTG_Website_Copy_Concise.docx, Draft 1, October 2026.
import { PROOF } from './site.js';

export const HERO = {
  /** Mirrors the H-01 h1 in the Page Map. The middle part is the accented one. */
  h1: ['Custom', 'deck machinery', 'built for research, survey and offshore vessels'],
  lede: `Winches, launch and recovery systems (LARS), tensioners, handling systems and cranes, engineered for your vessel and its operations. Load tested to ${PROOF.loadTestTe} Te at our own facility and supported throughout their service life.`,
};

/** The four figures just under the waterline. Values come from PROOF only. */
export const HERO_PROOF = [
  { value: `${PROOF.since}`, label: 'Family business founded' },
  { value: PROOF.machines.toLocaleString('en-GB'), label: 'Machines delivered' },
  { value: `${PROOF.cptDepthM.toLocaleString('en-GB')} m`, label: 'CPT working-depth record' },
  { value: `${PROOF.loadTestTe} Te`, label: 'In-house load testing' },
];

/** Client names here are published on the user's instruction of 2026-10-08
 *  (see CLAUDE.md §5.7). */
export const STORY = {
  heading: `A family business in deck machinery since ${PROOF.since}`,
  body: `In ${PROOF.since} Robert Turner, a qualified electrical engineer, entered the deck machinery industry. In 2003, under Robert’s son Mike Turner, the family business continued as Romica Tie Group, bringing together British design and Romanian manufacturing. Today a team of around ${PROOF.staff} engineers, welders, fabricators and technicians designs, builds, tests and supports RTG equipment working worldwide.`,
  trustedHeading: 'Trusted by industry leaders',
  trusted: 'Fugro has used RTG handling systems across seven vessels over a 14-year period. Our customers also include Gardline, Geoquip Marine, MMT, IHC, Hyundai Heavy Industries and Damen.',
  link: { label: 'Clients and references', href: '/about/#clients' },
};

export const CONDITIONS = {
  heading: 'Engineered for offshore conditions',
  /** `lead` is the figure or term the line turns on, set large beside it;
   *  `text` is the copy document's sentence, unchanged. */
  points: [
    { lead: '3.9 m Hs', text: 'A-frames rated to 3.9 m significant wave height' },
    { lead: '1.5 × WLL', text: 'Spring-applied fail-safe brakes: minimum 1.5 × WLL on winches, 1.8 × SWL on tensioners' },
    { lead: 'Lebus drums', text: 'Lebus grooved drums and controlled level wind as standard' },
    { lead: 'Proof loaded', text: 'Every machine proof load, brake, render and speed tested before dispatch; class witness on request' },
  ],
};

/** Mirrors S-01…S-06 in the Page Map. */
export const SECTORS = [
  { id: 'S-01', ref: 'IMG-S01-A', name: 'Oceanographic research vessel', href: '/sectors/oceanographic-research/',
    blurb: 'Winches for research vessels and science programmes.' },
  { id: 'S-02', ref: 'IMG-S02-A', name: 'Ocean and seabed survey', href: '/sectors/ocean-seabed-survey/',
    blurb: 'Handling systems for geophysical and geotechnical survey.' },
  { id: 'S-03', ref: 'IMG-S03-A', name: 'Seismic', href: '/sectors/seismic/',
    blurb: 'Source and recording equipment handling.' },
  { id: 'S-04', ref: 'IMG-S04-A', name: 'Cable lay', href: '/sectors/cable-lay/',
    blurb: 'Tensioners and winches for power and telecom cables.' },
  { id: 'S-05', ref: 'IMG-S05-A', name: 'Decommissioning', href: '/sectors/decommissioning/',
    blurb: 'Recovery and heavy lifting for end-of-life assets.' },
  { id: 'S-06', ref: 'IMG-S06-A', name: 'Towing, salvage and mooring', href: '/sectors/towing-salvage-mooring/',
    blurb: 'Traction, towing and mooring winches.' },
];

/** The six equipment ranges (E-01 to E-06): the same figure and line as the
 *  cards on the Equipment overview. Winches, cranes and power units use a
 *  different, landscape photo: portraits do not fit the carousel frame. */
export const EQUIPMENT = [
  { title: 'Winches', ref: 'IMG-E01-D', href: '/equipment/winches/',
    meta: '240 kg to 50 Te WLL', blurb: 'Geotechnical, survey, seismic, ROV and umbilical, mooring and utility.' },
  { title: 'Launch and recovery systems', ref: 'IMG-E02-A', href: '/equipment/launch-recovery-systems/',
    meta: '5 to 40 Te WLL', blurb: 'A-frames and LARS for ROVs, corers and instruments.' },
  { title: 'A-frames and deck handling systems', ref: 'IMG-E03-A', href: '/equipment/cranes-lifting/',
    meta: '5 to 40 Te WLL, to specification', blurb: 'Knuckle boom, telescopic and utility cranes, and davits.' },
  { title: 'Cable handling systems', ref: 'IMG-E04-A', href: '/equipment/cable-pipe-tensioners/',
    meta: '5 to 20 Te WLL', blurb: 'Tensioners that hold cable and pipe at steady tension during lay and recovery, protecting the product from damage.' },
  { title: 'Hydraulic power units', ref: 'IMG-E05-A', href: '/equipment/power-units/',
    meta: 'Flushed to NAS 1638', blurb: 'Hydraulic power units built and flushed to a predefined cleanliness class, with a built-in, in-line contamination monitor.' },
  { title: 'Portable and containerised systems', ref: 'IMG-E06-B', href: '/equipment/portable-containerised/',
    meta: 'Rapid mobilisation', blurb: 'Self-contained spreads for chartered vessels.' },
];

export const MANUFACTURING = {
  heading: 'Contract manufacturing',
  body: 'Your design, built and tested in our factory. Each discipline hands over to the next inside the same factory and the same quality system.',
  link: { label: 'Contract manufacturing', href: '/contract-manufacturing/' },
};

/** The seven in-house disciplines, as C-00 sets them out. */
export const DISCIPLINES = [
  'Fabrication', 'Machining', 'Blasting and painting', 'Mechanical assembly',
  'Electrical and automation', 'Hydraulic installation', 'Testing',
];

export const SERVICE = {
  heading: 'Service life support',
  body: 'Condition assessment, refurbishment, upgrade, re-certification and spares for RTG equipment and machines from other manufacturers. A traction winch built by RTG in 2009 returned to offshore service in 2021 after refurbishment and re-certification.',
  ctas: [
    { label: 'Book a condition assessment', href: '/lifecycle/condition-assessment/' },
  ],
};

/** The line under the homepage's "Case studies" heading. */
export const CASE_INTRO = `Since ${PROOF.since}: more than ${PROOF.machines.toLocaleString('en-GB')} deck machines and ${PROOF.projects} projects for over ${PROOF.clients} clients worldwide.`;

/** The homepage's four case studies, in order of the scale of the work.
 *  Each `fig` is read straight from that case's blurb on the Case studies
 *  index (K-00); RTG's own headline figures are still to come (K-00 Gap). */
export const CASE_FIGS: { id: string; fig: string; photo?: string }[] = [
  { id: 'K-01', fig: 'Seven vessels, fourteen years', photo: 'IMG-H01-A' },
  { id: 'K-04', fig: 'Hyundai Heavy Industries' },
  { id: 'K-03', fig: 'Complete machines' },
  { id: 'K-02', fig: '2009 to 2021' },
];

/** "What our clients say": the quotes that are also in the Canva deck. Written
 *  permission from each person quoted is RTG's to hold before launch
 *  (CLAUDE.md §5.7). */
export const VOICES = [
  { quote: 'Winches have been designed to meet specific deck arrangements or deck space determined by Fugro. Fugro is happy to work with REL.',
    name: 'Blair McGonnigle', role: 'Product Owner, Marine Seismic Operations, Fugro' },
  { quote: 'The quality of the design, good communication with the customer and the equipment delivery in time were highly appreciated.',
    name: 'Ki-su Kim', role: 'Deputy General Manager, Hyundai Heavy Industries' },
  { quote: 'We have two winches from Romica in service and both have proven reliable in use. The documentation supplied is clear and detailed, which makes sourcing spare parts straightforward, and the team have been on hand to support us when we’ve needed them.',
    name: 'Geophysics Director', role: 'Spectrum' },
];

/** The company timeline: STORY.body's own sentences, one per year, plus the
 *  verified delivery figure from PROOF. */
export const TIMELINE = [
  { year: `${PROOF.since}`, text: `In ${PROOF.since} Robert Turner, a qualified electrical engineer, entered the deck machinery industry.` },
  { year: '2003', text: 'In 2003, under Robert’s son Mike Turner, the family business continued as Romica Tie Group, bringing together British design and Romanian manufacturing.' },
  { year: 'Today', text: `Today a team of around ${PROOF.staff} engineers, welders, fabricators and technicians designs, builds, tests and supports RTG equipment working worldwide.` },
  { year: PROOF.machines.toLocaleString('en-GB'), text: 'Machines delivered' },
];
