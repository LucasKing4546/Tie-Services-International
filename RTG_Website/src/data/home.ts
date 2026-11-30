// Homepage content as data, so a copywriter can edit it without touching a component.
// Source: RTG_Website_Copy_Concise.docx, Draft 1, October 2026.
import { PROOF } from './site.js';

export const HERO = {
  /** Mirrors the H-01 h1 in the Page Map. The middle part is the accented one. */
  h1: ['Custom', 'deck machinery', 'for research, survey and offshore vessels'],
  lede: `Winches, launch and recovery systems, tensioners and cranes, engineered to the vessel and the duty, load tested to ${PROOF.loadTestTe} Te in our own facility and supported for the full service life.`,
  ctas: [
    { label: 'Find your sector', href: '/sectors/' },
    { label: 'Find equipment', href: '/equipment/#finder' },
  ],
  note: `Family-owned deck machinery specialists since ${PROOF.since}`,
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
  body: `In ${PROOF.since} Robert Turner, a qualified electrical engineer, entered the deck machinery industry. In 2003 the family business continued as Romica Tie Group under his son Mike Turner, combining British design with Romanian manufacturing. Today a team of around ${PROOF.staff} engineers, welders, fabricators and technicians designs, builds, tests and supports RTG equipment working worldwide.`,
  trustedHeading: 'Trusted by industry leaders',
  trusted: 'Fugro has used RTG handling systems on seven vessels over fourteen years. Other clients include Gardline, Geoquip Marine, MMT, IHC, Hyundai Heavy Industries and Damen.',
  link: { label: 'Clients and references', href: '/proof/references/' },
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

/** The six equipment ranges (E-01 to E-06): the same figure, line and photo as
 *  the cards on the Equipment overview. */
export const EQUIPMENT = [
  { title: 'Winches', ref: 'IMG-E00-A', href: '/equipment/winches/',
    meta: '240 kg to 48 t WLL', blurb: 'Geotechnical, survey, seismic, ROV and umbilical, mooring and utility.' },
  { title: 'Launch and recovery systems', ref: 'IMG-E00-B', href: '/equipment/launch-recovery-systems/',
    meta: '5 to 40 Te WLL', blurb: 'A-frames and LARS for ROVs, corers and instruments.' },
  { title: 'Cranes and lifting', ref: 'IMG-E00-C', href: '/equipment/cranes-lifting/',
    meta: 'To specification', blurb: 'Knuckle boom, telescopic and utility cranes, and davits.' },
  { title: 'Cable tensioners', ref: 'IMG-E04-A', href: '/equipment/cable-pipe-tensioners/',
    meta: '5 to 20 Te', blurb: 'Cable and pipe tensioners.' },
  { title: 'Hydraulic power units', ref: 'IMG-E00-D', href: '/equipment/power-units/',
    meta: 'Flushed to NAS 1638', blurb: 'Hydraulic power units built and flushed to a defined cleanliness class.' },
  { title: 'Portable and containerised spreads', ref: 'IMG-E06-B', href: '/equipment/portable-containerised/',
    meta: 'Mobilise in days', blurb: 'Self-contained spreads for chartered vessels.' },
];

export const MANUFACTURING = {
  heading: 'Contract manufacturing',
  body: 'Your design, built and tested in our factory. Four cumulative scopes, from structural fabrication to a commissioned machine.',
  link: { label: 'Contract manufacturing', href: '/contract-manufacturing/' },
};

/** The four-tier contract-manufacturing scope ladder — C-01…C-04. */
export const TIERS = [
  { n: '01', title: 'Structural fabrication', href: '/contract-manufacturing/structural-fabrication/',
    lede: 'Welded structures to your drawings.',
    points: ['EN ISO 3834 discipline', 'NDT to ISO 9712 level 2', '100% traceability on main structural welds',
             'Machining to 12 m and 10 t in one setup'] },
  { n: '02', title: 'Mechanical assembly', href: '/contract-manufacturing/mechanical-assembly/',
    lede: 'Drums, shafts, bearings, gearboxes, brakes, sheaves and level wind.',
    points: ['Torqued, aligned and rotation checked'] },
  { n: '03', title: 'Hydraulic & electrical build', href: '/contract-manufacturing/hydraulic-electrical-build/',
    lede: 'Power units, pipework, panels and instrumentation.',
    points: ['Pipework flushed to class', 'Valve blocks', 'Panels, cabling and instrumentation'] },
  { n: '04', title: 'Automation, test & commissioning', href: '/contract-manufacturing/automation-test-commissioning/',
    lede: 'PLC and HMI loading, then proof under load.',
    points: ['Interlock proving', `Load test to ${PROOF.loadTestTe} Te under class witness`,
             'Certification dossier', 'Vessel commissioning'] },
];

export const SERVICE = {
  heading: 'Service life support',
  body: 'Condition assessment, refurbishment, upgrade, re-certification and spares for RTG equipment and machines from other manufacturers. A traction winch built by RTG in 2009 returned to offshore service in 2021 after refurbishment and re-certification.',
  ctas: [
    { label: 'Book a condition assessment', href: '/lifecycle/condition-assessment/' },
    { label: 'Talk to an engineer', href: '/contact/' },
  ],
};

/** The homepage's four case studies, in order of the scale of the work.
 *  Each `fig` is read straight from that case's blurb on the Case studies
 *  index (P-01); RTG's own headline figures are still to come (P-01 Gap). */
export const CASE_FIGS: { id: string; fig: string; photo?: string }[] = [
  { id: 'P-02', fig: 'Seven vessels, fourteen years', photo: 'IMG-H01-A' },
  { id: 'P-05', fig: 'Hyundai Heavy Industries' },
  { id: 'P-04', fig: 'Tier 4' },
  { id: 'P-03', fig: '2009 to 2021' },
];

/** "What our clients say" — the three client quotes from the concept file
 *  (romica-website-concept.html), added on the site owner's instruction of
 *  2026-11-05. Not in RTG_Website_Copy_Concise.docx, and Fisher Offshore is
 *  not among its listed clients: written permission from each person quoted
 *  is RTG's to hold before launch (CLAUDE.md §5.7). */
export const VOICES = [
  { quote: 'Winches have been designed to meet specific deck arrangements or deck space determined by Fugro. Fugro is happy to work with REL.',
    name: 'Blair McGunnigle', role: 'Product Owner, Marine Seismic Operations, Fugro' },
  { quote: 'The quality of the design, good communication with the customer and the equipment delivery in time were highly appreciated.',
    name: 'Ki-su Kim', role: 'Deputy General Manager, Hyundai Heavy Industries' },
  { quote: 'Quality new-build winches from Romica Engineering will enhance the turnkey capability and commitment to our customers.',
    name: 'Mike Robertson', role: 'Director, Commercial and Technical, Fisher Offshore' },
];

/** The company timeline: STORY.body's own sentences, one per year, plus the
 *  verified delivery figure from PROOF. */
export const TIMELINE = [
  { year: `${PROOF.since}`, text: `In ${PROOF.since} Robert Turner, a qualified electrical engineer, entered the deck machinery industry.` },
  { year: '2003', text: 'In 2003 the family business continued as Romica Tie Group under his son Mike Turner, combining British design with Romanian manufacturing.' },
  { year: 'Today', text: `Today a team of around ${PROOF.staff} engineers, welders, fabricators and technicians designs, builds, tests and supports RTG equipment working worldwide.` },
  { year: PROOF.machines.toLocaleString('en-GB'), text: 'Machines delivered' },
];
