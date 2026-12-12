// About (A-01) as data, so a copywriter can edit it without touching the
// template. Text: page 2 of RTG's Canva deck (docs/about-plan.md); the supply
// chain band is page 9 and the client list came from the old references page
// (docs/proof-plan.md). On this page only, the winch range and "fifty years" follow the deck; the rest of
// the site keeps 48 t and "since 1978" (docs/about-restructure.md).
import { PROOF, SITE } from './site.js';

const machines = PROOF.machines.toLocaleString('en-GB');

export const STORY = {
  /** The timeline, left to right. There is no photo from 1978, so the photos
   *  are one band under all three periods (below), not one per column. */
  points: [
    { year: `${PROOF.since}`, title: 'Where it began',
      text: 'Qualified electrical engineer Robert Turner began his career in the deck machinery industry.', },
    { year: SITE.founded, title: 'The next generation',
      text: 'Under Robert’s son, Mike Turner, the family business continued as Romica Tie Group, bringing together British design and Romanian manufacturing.',
 },
    { year: 'Today', title: 'Supporting customers worldwide',
      text: `Our team of around ${PROOF.staff} engineers, welders, fabricators and technicians designs, builds, tests and supports RTG equipment for customers around the world.`, },
  ],
  /** First is the wide shot, the rest the workshop. */
  photos: [
    { ref: 'IMG-A01-A', alt: 'The factory building in Satu Mare, seen from outside.' },
    { ref: 'IMG-A01-B', alt: 'A blue winch package on its frame in the workshop.' },
    { ref: 'IMG-A01-C', alt: 'A yellow framed machine in the workshop.' },
    { ref: 'IMG-A01-D', alt: 'Machine tools at work in the factory.' },
  ],
  delivered: { figure: machines, label: 'machines delivered' },
  trustedHeading: 'Trusted by industry leaders',
  trusted: 'Fugro has used RTG handling systems across seven vessels over a 14-year period. Our customers also include Gardline, Geoquip Marine, MMT, IHC, Hyundai Heavy Industries and Damen.',
};

export const EXPERIENCE = {
  heading: `Engineering deck machinery since ${PROOF.since}`,
  lede: 'Fifty years of family experience in marine deck machinery, an in-house design office, and production certified to marine class rules.',
  columns: [
    { title: 'A long track record', items: [
      `${PROOF.since}: Robert Turner enters the deck machinery industry.`,
      `${SITE.founded}: Romica Tie Group formed, combining British design with Romanian manufacturing.`,
      `Today: around ${PROOF.staff} engineers, welders, fabricators and technicians.`,
      `${machines} machines and ${PROOF.projects} projects for over ${PROOF.clients} clients.`,
    ] },
    { title: 'Audited and class-approved', items: [
      'ISO 9001:2015 and ISO 14001:2015, certified by TÜV PROFi CERT.',
      'DNV welding workshop approval.',
      'BV Mode II recognition.',
      'EN ISO 3834-2 welding quality.',
    ] },
    { title: 'Engineering in-house', items: [
      'Romica Engineering 2003 design office.',
      '3D CAD modelling and structural FEA.',
      'Hydraulic, mechanical and electrical system design.',
      'PLC and HMI software written in-house.',
      'Class drawing packages for DNV and BV.',
    ] },
  ],
};

export const PROCESS = {
  heading: 'From the specification to tested equipment',
  lede: 'Every machine starts from the vessel, the duty and the class rules, and follows the same seven steps.',
  steps: [
    { title: 'Requirements', text: 'Vessel, duty, deck space and class rules.' },
    { title: 'Design', text: '3D CAD, FEA and class drawings.' },
    { title: 'Manufacture', text: 'Fabrication, machining and coating.' },
    { title: 'Integration', text: 'Mechanical, hydraulic and electrical.' },
    { title: 'Factory testing', text: `Load tests to ${PROOF.loadTestTe} Te, class witnessed.` },
    { title: 'Commissioning', text: 'Installation and sea trials.' },
    { title: 'Service life', text: 'Spares, refurbishment and class renewal.' },
  ],
  applications: [
    ['Oceanographic research', 'CTD, coring and trawl winches; heave-compensated umbilical winches; A-frames', 'Fine speed and tension control; compact footprint'],
    ['Ocean and seabed survey', 'ROV and AUV LARS; umbilical and geotechnical coring winches', 'Continuous duty; slip rings and fibre optics'],
    ['Seismic', 'Source array winches, streamer reels and heavy stern rollers', 'Fast deployment; cable protection'],
    ['Cable lay', 'Cable tensioners (5 to 20 Te); pull-in and lifting winches', 'Steady tension; minimum bend radius'],
    ['Decommissioning', 'Recovery tensioners; heavy lifting and pull-in winches', 'Margin for unknown loads; tested brakes'],
    ['Towing, salvage and mooring', 'Traction, mooring and towing winches; windlasses and capstans', 'Constant tension; controlled release'],
  ],
  rangesHeading: 'Equipment ranges',
  // Plain text, not links: "150 t" must not sit one click from 48 t.
  ranges: [
    'Winches from 240 kg to 150 t WLL',
    'Launch and recovery systems from 5 to 40 Te',
    'Cable tensioners from 5 to 20 Te',
    'Cranes and davits',
    'Hydraulic power units',
    'Portable and containerised spreads',
  ],
};

/** The deck's four quotes. Written permission from each person quoted is RTG's
 *  to hold before launch (CLAUDE.md §5.7). */
export const QUOTES = [
  { quote: 'Winches have been designed to meet specific deck arrangements or deck space determined by Fugro. Fugro is happy to work with REL.',
    name: 'Blair McGonnigle', role: 'Product Owner, Marine Seismic Operations, Fugro' },
  { quote: 'The quality of the design, good communication with the customer and the equipment delivery in time were highly appreciated.',
    name: 'Ki-su Kim', role: 'Deputy General Manager, Hyundai Heavy Industries' },
  { quote: 'We have two winches from Romica in service and both have proven reliable in use. The documentation supplied is clear and detailed, which makes sourcing spare parts straightforward, and the team have been on hand to support us when we’ve needed them.',
    name: 'Geophysics Director', role: 'Spectrum' },
  { quote: 'We’ve purchased bespoke winches from Romica to support our offshore geotechnical operations and have been very happy with the equipment’s quality and the support we’ve received. From the outset, the Romica team were proactive in developing the equipment around our operational requirements and have continued to provide excellent support and service since delivery. They’ve also been responsive when we’ve needed modifications or further development, which has been particularly valuable as our requirements have evolved.',
    name: 'Brenton Noakes', role: 'Atlantis Geoservices Ltd' },
];

/** One card per name; logos replace the names when RTG supplies them. Written
 *  permission for each name is RTG's to hold (CLAUDE.md §5.7). */
export const CLIENTS = {
  heading: 'Clients by sector',
  groups: [
    { sector: 'Survey and subsea operators', names: 'Fugro, Ocean Infinity, Gardline, Atlantis, Geoforce, Geoquip Marine, TDI-Brooks, Geo.xyz, DeepOcean, MMT, Osiris' },
    { sector: 'Equipment manufacturers', names: 'IHC, Parkburn, Evotec, Geomil, Kongsberg, Osbit, MAATS, SMD, MacArtney, Hydrauvision, Red Rock, Palfinger' },
    { sector: 'Shipyards', names: 'Hyundai Heavy Industries, Damen, Fassmer, Freire, Seatrium, PaxOcean, STX, Manor Marine, Triyards' },
  ],
};

/** Deck page 9, supplier and partnership. */
export const SUPPLY = {
  heading: 'Lower risk in your deck machinery and fabrication procurement',
  columns: [
    { title: 'Sub-supplier and risk control', items: [
      ['Audited vendor list', 'annual ISO 9001 supplier qualification audits.'],
      ['Tier-1 OEM partners', 'certified motors, gearboxes, brakes and PLCs.'],
      ['Material checks', '3.1/3.2 verification before release.'],
      ['8D root cause', 'structured corrective action to prevent repeat deviations.'],
    ] },
    { title: 'Why partner with Romica Tie Group', items: [
      ['Single-roof control', 'engineering, CNC boring, welding, coating, electrical, hydraulics and testing in-house.'],
      ['Dual class readiness', 'DNV, BV Mode II, EN ISO 3834-2 and ISO 9001/14001.'],
      ['Full vessel lifecycle', 'sea trials, 24-hour support and a 20+ year spares archive.'],
      ['Controlled IPR', 'NDA first, in-house work only, your design used for your order alone.'],
    ] },
  ],
  audit: 'We welcome your quality audit and technical review',
  addresses: [
    { country: 'Romania', text: 'Tie Services International S.R.L. and Romica Engineering 2003 S.R.L. · Str. Spicului nr. 17, 440278 Satu Mare · Engineering, manufacturing and testing' },
    { country: 'United Kingdom', text: 'Romica Engineering Limited · 19 Albion Street, Hull HU1 3TG · Customer support, sales and consultancy' },
  ],
  desk: 'Sales and technical desk',
  email: 'sales@romica.co.uk',
};
