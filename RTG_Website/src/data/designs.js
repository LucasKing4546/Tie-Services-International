// @ts-check
/**
 * What the generated list (equipment.ts) does not hold: the two designs missing
 * from RTG's datasheet index, and the published spec tables, keyed by machine
 * page slug. Plain JS so scripts/check-finder.mjs can import it. Same content
 * rules as every public page (CLAUDE.md §6).
 */

/** A design's machine page address part: its datasheet number, else its name.
 *  @param {{ code: string, name: string }} e */
export const designSlug = (e) =>
  e.code ? e.code.split(' ')[0].toLowerCase() : e.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

/** Figures come from each design's own spec table below. `family` is the legacy
 *  grouping key finder-state.js reads.
 *  @type {import('./equipment').EquipmentItem[]} */
export const EXTRA = [
  { code: 'DS63', name: 'Hydraulic umbilical winch', type: 'winch', apps: ['rov'], drive: 'hydraulic', wllKg: 3586, capM: 1600, cap: '1,600 m', speed: 40, family: 'E-05' },
  { code: '', name: '10 Te cable tensioner', type: 'other', apps: [], drive: null, wllKg: 10000, capM: null, cap: null, speed: 20, family: 'E-10' },
];

/** @typedef {{ caption: string, label?: string, rows: import('../lib/blocks').SpecRow[], footnote?: string, media: import('../lib/blocks').ImgBrief[] }} DesignSpec */

/** @type {Record<string, DesignSpec>} */
export const SPECS = {
  "ds01": {
    "caption": "2.75 Te WLL, 3,500 m electric winch",
    "rows": [
      {
        "k": "Working load limit, first layer",
        "v": "2,760 kg"
      },
      {
        "k": "Working load limit, top layer",
        "v": "1,500 kg"
      },
      {
        "k": "Line speed",
        "v": "78 m/min"
      },
      {
        "k": "Cable capacity",
        "v": "3,500 m",
        "note": "at 14 mm cable"
      },
      {
        "k": "Static brake holding, first layer",
        "v": "4,140 kg",
        "note": "minimum 1.5 × WLL"
      },
      {
        "k": "Static brake holding, top layer",
        "v": "2,250 kg",
        "note": "minimum 1.5 × WLL"
      },
      {
        "k": "Cable lead-off angle",
        "v": "±15° horizontal, 0° to 45° vertical"
      },
      {
        "k": "Drive",
        "v": "Electric, 30 kW"
      },
      {
        "k": "Overall envelope L×W×H",
        "v": "2,570 × 2,020 × 1,811 mm"
      },
      {
        "k": "Dry weight, without cable",
        "v": "4,032 kg"
      }
    ],
    "footnote": "One real configuration in this family; every unit is engineered to the duty and the deck. Full specifications, including the general arrangement drawing, are issued on request.",
    "media": [
      {
        "ref": "IMG-DS01-A",
        "brief": "Electric winch with its guards fitted, three-quarter view."
      },
      {
        "ref": "IMG-DS01-B",
        "brief": "The same winch open on the shop floor, drum and level wind visible."
      },
      {
        "ref": "IMG-DS01-C",
        "brief": "Control panel side of the same winch."
      }
    ]
  },
  "ds38": {
    "caption": "12 Te WLL, 2,300 m hydraulic winch with power unit",
    "rows": [
      {
        "k": "Working load limit, first layer",
        "v": "12,000 kg"
      },
      {
        "k": "Working load limit, top layer",
        "v": "7,360 kg"
      },
      {
        "k": "Line speed",
        "v": "90 m/min"
      },
      {
        "k": "Cable capacity",
        "v": "2,300 m",
        "note": "at 28 mm umbilical"
      },
      {
        "k": "Static brake holding, first layer",
        "v": "20,900 kg",
        "note": "minimum 1.5 × WLL"
      },
      {
        "k": "Static brake holding, top layer",
        "v": "12,000 kg",
        "note": "minimum 1.5 × WLL"
      },
      {
        "k": "Cable lead-off angle",
        "v": "±75.2° horizontal, −3° to +60° vertical"
      },
      {
        "k": "Drive",
        "v": "Hydraulic, from a dedicated 2 × 55 kW power unit"
      },
      {
        "k": "Level wind",
        "v": "Hydraulic, passive, automatic or manual"
      },
      {
        "k": "Winch envelope L×W×H",
        "v": "3,194 × 2,304 × 3,714 mm",
        "note": "with level wind fitted"
      },
      {
        "k": "Winch dry weight, without cable",
        "v": "9,300 kg"
      },
      {
        "k": "Power unit envelope L×W×H",
        "v": "1,800 × 1,700 × 2,065 mm"
      },
      {
        "k": "Power unit dry weight",
        "v": "3,200 kg"
      }
    ],
    "footnote": "One real configuration in this family; every unit is engineered to the duty and the deck. Full specifications, including the general arrangement drawing, are issued on request.",
    "media": [
      {
        "ref": "IMG-DS38-A",
        "brief": "Hydraulic winch with wire on the drum."
      },
      {
        "ref": "IMG-DS38-B",
        "brief": "The dedicated hydraulic power unit, control panel and gauges visible."
      },
      {
        "ref": "IMG-DS38-C",
        "brief": "Power unit, second view."
      }
    ]
  },
  "ds61": {
    "caption": "5 Te WLL hydraulic gravity corer chute",
    "rows": [
      {
        "k": "Working load limit",
        "v": "5,000 kg"
      },
      {
        "k": "Drive",
        "v": "Hydraulic luffing cylinder, 160 bar, 16 l/min"
      },
      {
        "k": "Footprint",
        "v": "1,600 × 743 mm"
      },
      {
        "k": "Dry weight",
        "v": "1,150 kg",
        "note": "empty"
      },
      {
        "k": "Overall envelope, stowed and deployed",
        "v": "TO SUPPLY"
      }
    ],
    "footnote": "A handling chute rather than a drum winch, built for gravity corers. Full specifications, including the general arrangement drawing, are issued on request.",
    "media": [
      {
        "ref": "IMG-DS61-A",
        "brief": "Gravity corer chute built up on the shop floor."
      }
    ]
  },
  "ds83": {
    "caption": "0.24 Te WLL compact electric winch",
    "rows": [
      {
        "k": "Working load limit, first layer",
        "v": "240 kg"
      },
      {
        "k": "Working load limit, top layer",
        "v": "170 kg"
      },
      {
        "k": "Line speed",
        "v": "35 m/min"
      },
      {
        "k": "Cable capacity",
        "v": "6 mm: 1,250 m · 8.18 mm: 750 m · 10 mm: 510 m · 12 mm: 330 m",
        "note": "sprocket and chain changed to suit the cable"
      },
      {
        "k": "Static brake holding, first layer",
        "v": "360 kg",
        "note": "minimum 1.5 × WLL"
      },
      {
        "k": "Static brake holding, top layer",
        "v": "250 kg",
        "note": "minimum 1.5 × WLL"
      },
      {
        "k": "Cable lead-off angle",
        "v": "±15° horizontal, 0° to 65° vertical"
      },
      {
        "k": "Drive",
        "v": "Electric, 2.2 kW, single phase 220-254 V"
      },
      {
        "k": "Overall envelope L×W×H",
        "v": "1,336 × 805 × 1,276 mm"
      },
      {
        "k": "Dry weight, without cable",
        "v": "388 kg"
      }
    ],
    "footnote": "One real configuration in this family; every unit is engineered to the duty and the deck. Full specifications, including the general arrangement drawing, are issued on request.",
    "media": [
      {
        "ref": "IMG-DS83-A",
        "brief": "Compact electric survey winch with its control box."
      },
      {
        "ref": "IMG-DS83-B",
        "brief": "Two units on pallets, ready for dispatch."
      },
      {
        "ref": "IMG-DS83-C",
        "brief": "Drum and chain-driven spooling gear, close."
      }
    ]
  },
  "ds11": {
    "caption": "2.1 Te WLL, 1,500 m hydraulic reel winch",
    "rows": [
      {
        "k": "Working load limit, first layer",
        "v": "2,110 kg"
      },
      {
        "k": "Working load limit, top layer",
        "v": "1,500 kg"
      },
      {
        "k": "Line speed",
        "v": "15 m/min"
      },
      {
        "k": "Cable capacity",
        "v": "1,500 m",
        "note": "at 56 mm digital streamer cable"
      },
      {
        "k": "Static brake holding, first layer",
        "v": "3,170 kg",
        "note": "minimum 1.5 × WLL"
      },
      {
        "k": "Static brake holding, top layer",
        "v": "2,250 kg",
        "note": "minimum 1.5 × WLL"
      },
      {
        "k": "Cable lead-off angle",
        "v": "+5° to +25° vertical"
      },
      {
        "k": "Drive",
        "v": "Hydraulic, slew-ring mounted, 180 bar, 100 l/min"
      },
      {
        "k": "Overall envelope L×W×H",
        "v": "3,830 × 1,780 × 4,657 mm"
      },
      {
        "k": "Dry weight, without cable",
        "v": "10,000 kg"
      }
    ],
    "footnote": "One real configuration in this family; the drum barrel is mounted directly on a slew-ring bearing. Every unit is engineered to the spread; full specifications, including the general arrangement drawing, are issued on request.",
    "media": [
      {
        "ref": "IMG-DS11-A",
        "brief": "Seismic reel winch, overall view."
      },
      {
        "ref": "IMG-DS11-B",
        "brief": "The two drive and brake units."
      },
      {
        "ref": "IMG-DS11-C",
        "brief": "Drive and brake area, close."
      }
    ]
  },
  "ds63": {
    "caption": "3.5 Te WLL, 1,600 m hydraulic umbilical winch",
    "rows": [
      {
        "k": "Working load limit, first layer",
        "v": "3,586 kg"
      },
      {
        "k": "Working load limit, top layer",
        "v": "2,314 kg"
      },
      {
        "k": "Line speed",
        "v": "40 m/min"
      },
      {
        "k": "Cable capacity",
        "v": "1,600 m",
        "note": "at 32 mm umbilical"
      },
      {
        "k": "Static brake holding, first layer",
        "v": "7,510 kg",
        "note": "minimum 1.5 × WLL"
      },
      {
        "k": "Static brake holding, top layer",
        "v": "4,847 kg",
        "note": "minimum 1.5 × WLL"
      },
      {
        "k": "Cable lead-off angle",
        "v": "±15° horizontal, 30° to 60° vertical"
      },
      {
        "k": "Drive",
        "v": "Hydraulic, 200 bar, 90 l/min"
      },
      {
        "k": "Level wind",
        "v": "Electrically actuated, automatic with manual override"
      },
      {
        "k": "Overall envelope L×W×H",
        "v": "1,750 × 2,436 × 1,756 mm",
        "note": "without level wind"
      },
      {
        "k": "Dry weight, without cable",
        "v": "3,677 kg"
      }
    ],
    "footnote": "One real configuration in this family; every unit is engineered to the duty and the deck. Full specifications, including the general arrangement drawing, are issued on request.",
    "media": [
      {
        "ref": "IMG-DS63-A",
        "brief": "Umbilical winch on a skid with the A-frame folded alongside."
      },
      {
        "ref": "IMG-DS63-B",
        "brief": "The skid-mounted A-frame arm deployed."
      }
    ]
  },
  "ds74": {
    "caption": "30 Te WLL, 350 m hydraulic winch with level wind",
    "label": "30 Te with level wind",
    "rows": [
      {
        "k": "Working load limit, first layer",
        "v": "30,000 kg"
      },
      {
        "k": "Working load limit, top layer",
        "v": "20,300 kg"
      },
      {
        "k": "Line speed",
        "v": "20 m/min"
      },
      {
        "k": "Cable capacity",
        "v": "350 m",
        "note": "at 32-36 mm steel wire rope"
      },
      {
        "k": "Static brake holding, first layer",
        "v": "45,000 kg",
        "note": "minimum 1.5 × WLL"
      },
      {
        "k": "Static brake holding, top layer",
        "v": "30,450 kg",
        "note": "minimum 1.5 × WLL"
      },
      {
        "k": "Cable lead-off angle",
        "v": "−3.37° to +10.62°"
      },
      {
        "k": "Drive",
        "v": "Hydraulic, 210 bar, 300 l/min"
      },
      {
        "k": "Rendering",
        "v": "Load control valve prevents peak loads in slack towing conditions"
      },
      {
        "k": "Level wind",
        "v": "Mechanical, chain driven"
      },
      {
        "k": "Overall envelope L×W×H",
        "v": "1,529 × 1,947 × 1,960 mm"
      },
      {
        "k": "Dry weight, without cable",
        "v": "TO SUPPLY"
      }
    ],
    "footnote": "One real configuration in this family; every unit is engineered to the duty and the deck. Full specifications, including the general arrangement drawing, are issued on request.",
    "media": [
      {
        "ref": "IMG-DS74-A",
        "brief": "Mooring winch with chain-driven level wind."
      },
      {
        "ref": "IMG-DS74-B",
        "brief": "The same winch, second view."
      },
      {
        "ref": "IMG-DS74-C",
        "brief": "The same winch, wider shot."
      }
    ]
  },
  "ds80": {
    "caption": "30 Te WLL, 350 m hydraulic winch without level wind",
    "label": "30 Te without level wind",
    "rows": [
      {
        "k": "Working load limit, first layer",
        "v": "30,000 kg"
      },
      {
        "k": "Working load limit, top layer",
        "v": "20,300 kg"
      },
      {
        "k": "Line speed",
        "v": "20 m/min"
      },
      {
        "k": "Cable capacity",
        "v": "350 m",
        "note": "at 32-36 mm steel wire rope"
      },
      {
        "k": "Static brake holding, first layer",
        "v": "45,000 kg",
        "note": "minimum 1.5 × WLL"
      },
      {
        "k": "Static brake holding, top layer",
        "v": "30,450 kg",
        "note": "minimum 1.5 × WLL"
      },
      {
        "k": "Cable lead-off angle",
        "v": "−3.37° to +10.62°"
      },
      {
        "k": "Drive",
        "v": "Hydraulic, 210 bar, 300 l/min"
      },
      {
        "k": "Footprint",
        "v": "1,120 × 1,500 mm"
      },
      {
        "k": "Overall envelope L×W",
        "v": "1,815 × 1,670 mm"
      },
      {
        "k": "Overall height",
        "v": "TO SUPPLY"
      },
      {
        "k": "Dry weight, without cable",
        "v": "TO SUPPLY"
      }
    ],
    "footnote": "One real configuration in this family; every unit is engineered to the duty and the deck. Full specifications, including the general arrangement drawing, are issued on request.",
    "media": [
      {
        "ref": "IMG-DS80-A",
        "brief": "Winch without level wind, front view."
      }
    ]
  },
  "ds96": {
    "caption": "20 Te WLL A-frame",
    "rows": [
      {
        "k": "Working load limit",
        "v": "20 Te",
        "note": "12 Te safe working load"
      },
      {
        "k": "Sea state",
        "v": "Beaufort 5"
      },
      {
        "k": "Significant wave height",
        "v": "3.9 m"
      },
      {
        "k": "Maximum outreach overboard",
        "v": "5 m"
      },
      {
        "k": "Maximum reach inboard",
        "v": "6.7 m"
      },
      {
        "k": "Angle inboard / outboard",
        "v": "30° / 20°"
      },
      {
        "k": "Height under cross beam",
        "v": "4.3 m to 5.2 m"
      },
      {
        "k": "Distance between legs",
        "v": "3.5 m"
      },
      {
        "k": "Hydraulic supply",
        "v": "200 bar, 150 l/min"
      },
      {
        "k": "Auxiliary winches",
        "v": "2 off, 3,000 kg"
      },
      {
        "k": "Control",
        "v": "Local and remote proportional"
      },
      {
        "k": "Overall envelope L×W×H",
        "v": "3,517 × 4,950 × 5,225 mm",
        "note": "extended"
      },
      {
        "k": "Dry weight, without cable",
        "v": "24,000 kg"
      }
    ],
    "footnote": "Built in modular segments for road transport. Full specifications, including the general arrangement drawing, are issued on request.",
    "media": [
      {
        "ref": "IMG-DS96-A",
        "brief": "A-frame on the test frame, both cylinders visible."
      },
      {
        "ref": "IMG-DS96-B",
        "brief": "The same A-frame raised."
      },
      {
        "ref": "IMG-DS96-C",
        "brief": "The same A-frame, full view."
      }
    ]
  },
  "ds33": {
    "caption": "40 Te WLL A-frame",
    "rows": [
      {
        "k": "Working load limit",
        "v": "40 Te",
        "note": "20 Te safe working load"
      },
      {
        "k": "Sea state",
        "v": "Beaufort 5 to 6"
      },
      {
        "k": "Significant wave height",
        "v": "3.9 m"
      },
      {
        "k": "Angle inboard / outboard",
        "v": "30° / 45°"
      },
      {
        "k": "Height under cross beam",
        "v": "12 m"
      },
      {
        "k": "Distance between legs",
        "v": "5 m"
      },
      {
        "k": "Hydraulic supply",
        "v": "200 bar, 240 l/min"
      },
      {
        "k": "Head sheave",
        "v": "Wireless load cell, 29 Te"
      },
      {
        "k": "Auxiliary winch",
        "v": "3.5 Te WLL, 40 m"
      },
      {
        "k": "Control",
        "v": "Local and remote proportional"
      },
      {
        "k": "Overall envelope L×W×H",
        "v": "4,350 × 7,958 × 13,103 mm"
      },
      {
        "k": "Dry weight, without cable",
        "v": "28,200 kg"
      }
    ],
    "footnote": "Built in modular segments for road transport. Full specifications, including the general arrangement drawing, are issued on request.",
    "media": [
      {
        "ref": "IMG-DS33-A",
        "brief": "A-frame launching over the side of a vessel in port."
      }
    ]
  },
  "10-te-cable-tensioner": {
    "caption": "10 Te unit, self-contained on one skid",
    "label": "10 Te unit",
    "rows": [
      {
        "k": "Maximum tension (bi-directional)",
        "v": "0 to 10 Te",
        "note": "manually varied"
      },
      {
        "k": "Linear speed",
        "v": "0 to 1,200 m/hr (20 m/min)"
      },
      {
        "k": "Squeeze tension",
        "v": "0.5 to 25 Te"
      },
      {
        "k": "Static parking brake",
        "v": "18 Te maximum holding",
        "note": "fail-safe, minimum 1.8 × SWL"
      },
      {
        "k": "Hydraulic drives",
        "v": "2 off fail-safe braked hydraulic geared motors"
      },
      {
        "k": "Track configuration",
        "v": "Dual track, vertically aligned, 600 mm stroke"
      },
      {
        "k": "Track length",
        "v": "2.5 m, symmetrical guide opening"
      },
      {
        "k": "Product diameter (standard pad)",
        "v": "50 to 450 mm"
      },
      {
        "k": "Controls",
        "v": "Local, and remote within a control cabin"
      },
      {
        "k": "Supply required",
        "v": "3-phase 380/480 V, 50/60 Hz, dual supply"
      },
      {
        "k": "Tensioner dry weight",
        "v": "17,500 kg",
        "note": "without cable"
      },
      {
        "k": "Tensioner envelope L×W×H",
        "v": "5,900 × 2,400 × 2,950 mm"
      },
      {
        "k": "Control cabin dry weight",
        "v": "2,580 kg"
      },
      {
        "k": "Control cabin envelope L×W×H",
        "v": "1,500 × 1,500 × 2,000 mm"
      }
    ],
    "footnote": "Full specifications, including the general arrangement drawing, are issued on request.",
    "media": [
      {
        "ref": "IMG-10TE-A",
        "brief": "Tensioner tracks gripping a pipe, close and mechanical."
      },
      {
        "ref": "IMG-10TE-B",
        "brief": "Self-contained skid with integrated power unit and control cabinet."
      }
    ]
  },
  "ds57": {
    "caption": "15 Te electro-hydraulic unit with integrated power unit",
    "label": "15 Te unit",
    "rows": [
      {
        "k": "Maximum tension (bi-directional)",
        "v": "TO SUPPLY"
      },
      {
        "k": "Linear speed",
        "v": "0 to 1,200 m/hr (20 m/min)"
      },
      {
        "k": "Squeeze tension",
        "v": "0.5 to 25 Te"
      },
      {
        "k": "Static parking brake",
        "v": "TO SUPPLY"
      },
      {
        "k": "Hydraulic drives",
        "v": "2 off fail-safe braked hydraulic geared motors"
      },
      {
        "k": "Track configuration",
        "v": "Dual track, vertically aligned, 600 mm stroke"
      },
      {
        "k": "Product diameter (standard pad)",
        "v": "50 to 450 mm"
      },
      {
        "k": "Power unit",
        "v": "Integrated, 2 × 55 kW closed loop"
      },
      {
        "k": "Controls",
        "v": "Local and remote, 9-inch HMI"
      },
      {
        "k": "Supply required",
        "v": "3-phase 380/480 V, 50/60 Hz, dual supply"
      },
      {
        "k": "Tensioner dry weight",
        "v": "17,500 kg",
        "note": "without cable"
      },
      {
        "k": "Tensioner envelope L×W×H",
        "v": "5,900 × 2,505 × 2,931 mm"
      },
      {
        "k": "Control cabin dry weight",
        "v": "2,580 kg"
      },
      {
        "k": "Control cabin envelope L×W×H",
        "v": "1,500 × 1,500 × 2,000 mm"
      }
    ],
    "footnote": "Full specifications, including the general arrangement drawing, are issued on request.",
    "media": [
      {
        "ref": "IMG-10TE-B",
        "brief": "Self-contained skid with integrated power unit and control cabinet."
      },
      {
        "ref": "IMG-10TE-A",
        "brief": "Tensioner tracks, close."
      }
    ]
  }
};
