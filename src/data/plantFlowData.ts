export interface ShopOperation {
  name: string;
  equipment: string;
  description: string;
  controls: string;
}

export interface ShopUnit {
  id: string;
  shop: 'Shop 1' | 'Shop 2' | 'Shop 3';
  title: string;
  subtitle: string;
  animKey: string;
  operations: ShopOperation[];
}

export const PLANT_FLOW_SHOPS: ShopUnit[] = [
  {
    id: 'shop1-machine',
    shop: 'Shop 1',
    title: 'A. Machine Shop',
    subtitle: 'Raw material conversion into dimensionally controlled blanks, tubes & plywood parts (10 Operations)',
    animKey: 'machine-shop',
    operations: [
      {
        name: 'CNC plywood cutting',
        equipment: 'CNC router / cutting table, vacuum bed, nesting software, dust extraction',
        description: 'Cuts floor and interior plywood parts from approved CAD / CNC programmes.',
        controls: 'Dimensions, edge quality, part ID, nesting utilisation, dust extraction.',
      },
      {
        name: 'CNC fibre-laser cutting',
        equipment: 'Fibre laser source, cutting head, CNC motion system, assist gas, fume extraction',
        description: 'Cuts metal sheets into brackets, gussets and formed-part blanks.',
        controls: 'Material grade/thickness, programme revision, burrs, edge condition, guarding.',
      },
      {
        name: 'Vertical drilling',
        equipment: 'Drill press, fixtures, clamps and cutting tools',
        description: 'Produces accurate holes for fasteners and assembly interfaces.',
        controls: 'Drill size, clamping, hole position, deburring, eye/hand protection.',
      },
      {
        name: 'Shearing',
        equipment: 'Hydraulic / mechanical shearing machine and back gauge',
        description: 'Cuts sheet metal to required blank dimensions before forming.',
        controls: 'Blade condition, back-gauge setting, squareness, burrs, safe hand clearance.',
      },
      {
        name: 'Roll forming',
        equipment: 'Roll stands, forming rolls and drive system',
        description: 'Progressively forms long profiles or sections to a consistent cross-section.',
        controls: 'Roll alignment, feed stability, profile dimensions, surface damage.',
      },
      {
        name: 'CNC press brake',
        equipment: 'Press brake, punch / die set, back gauge and CNC controller',
        description: 'Bends sheet-metal blanks to specified angles and profiles.',
        controls: 'Tool selection, bend allowance, springback, angle measurement, guarding.',
      },
      {
        name: 'Roof / shoulder panel forming',
        equipment: 'Dedicated forming rolls / stretch-forming arrangement',
        description: 'Produces curved roof and shoulder panels for body geometry.',
        controls: 'Panel profile, waviness, wrinkles, edge condition, variant identification.',
      },
      {
        name: 'Three-roller bending',
        equipment: 'Three-roll bending machine',
        description: 'Forms curved sheets or profiles to a required radius.',
        controls: 'Radius consistency, springback, edge alignment, pinch-point protection.',
      },
      {
        name: 'Tube cutting and bending',
        equipment: 'Tube cutter, single-axis tube bender, mandrels and gauges',
        description: 'Produces cut and bent tubes for structural and support assemblies.',
        controls: 'Cut length, bend angle, ovality, end condition, part traceability.',
      },
      {
        name: 'CNC cubing / dimensional fixture',
        equipment: 'CNC reference fixture, clamps, locating pins and PLC interlocks',
        description: 'Holds and checks body geometry across 7–15 m bus variants (<20 min setup).',
        controls: 'Fixture calibration, datum condition, PLC interlock function, dimensional report.',
      },
    ],
  },
  {
    id: 'shop1-frame',
    shop: 'Shop 1',
    title: 'B. Frame Assembly',
    subtitle: 'Ladder frame pairing, cross-members, brackets, VIN marking & air tank torquing (Stages 1–5)',
    animKey: 'frame-assembly',
    operations: [
      {
        name: 'Stage 1 – Flitch matching',
        equipment: 'Matching / locating fixtures, clamps and measuring tools',
        description: 'Pairs and positions longitudinal frame members / flitches to required assembly geometry.',
        controls: 'Part identity, matching, straightness, datum alignment, distortion.',
      },
      {
        name: 'Stage 2 – Cross-members, valves and brackets',
        equipment: 'Assembly jig, clamps, pneumatic / electric tools, approved fasteners',
        description: 'Installs cross-members and listed valve / bracket fitments for frame rigidity.',
        controls: 'Correct part, location, orientation, fastener tightening, downstream access.',
      },
      {
        name: 'Stage 3 – Radiator / engine brackets and L-clamps',
        equipment: 'Dedicated fixtures, clamps, welding / fastening equipment',
        description: 'Completes cross-member and major mounting-bracket fitment (radiator & engine supports).',
        controls: 'Mounting-hole location, bracket alignment, weld/joint quality, dimensional checks.',
      },
      {
        name: 'Stage 4 – Remaining fitments and VIN marking',
        equipment: 'Marking equipment, approved fixtures and inspection tools',
        description: 'Completes remaining frame items and vehicle identification number (VIN) marking.',
        controls: 'VIN legibility, location, traceability, record verification.',
      },
      {
        name: 'Stage 5 – Air tank fitment and torquing',
        equipment: 'Lifting aid, mounting brackets and calibrated torque wrench',
        description: 'Fits air tanks and tightens mounting fasteners to specified values.',
        controls: 'Tank orientation, secure mounting, torque record, damage-free lines.',
      },
    ],
  },
  {
    id: 'shop1-structure',
    shop: 'Shop 1',
    title: 'C. Structure Line',
    subtitle: 'Body shell add-ons, wheel-hump & passenger footstep integration, alignment & grinding',
    animKey: 'structure-line',
    operations: [
      {
        name: 'Shell add-on',
        equipment: 'Body structure jig, locating fixtures, clamps and lifting aids',
        description: 'Adds successive body shell sections to the base structure in controlled sequence.',
        controls: 'Datum alignment, weld/joint integrity, dimensional accuracy, safe lifting.',
      },
      {
        name: 'Wheel-hump fitment',
        equipment: 'Dedicated wheel-hump fixture, clamps and approved joining tools',
        description: 'Installs wheel-hump assemblies and checks clearance around wheel/suspension envelope.',
        controls: 'LH/RH orientation, symmetry, clearance, joint quality, corrosion protection.',
      },
      {
        name: 'Passenger footstep fitment',
        equipment: 'Footstep fixture, lifting aid, fasteners and torque tools',
        description: 'Integrates passenger access step structures into the body.',
        controls: 'Step height/position, strength, anti-slip provision, sharp edges, fastener security.',
      },
      {
        name: 'Body alignment and grinding',
        equipment: 'Alignment gauges, measuring tools, grinding equipment and extraction',
        description: 'Corrects body geometry and finishes selected joints/surfaces before panel & paint stages.',
        controls: 'Dimensional reference, distortion, grinding quality, spark control, PPE.',
      },
    ],
  },
  {
    id: 'shop1-panel',
    shop: 'Shop 1',
    title: 'D. Panel Line',
    subtitle: 'Exterior stretched panels, FRP domes, beading, lamp bezels & door fitment (7 Operations)',
    animKey: 'panel-line',
    operations: [
      {
        name: 'Stretch / mudguard panel assembly',
        equipment: 'Stretch-forming equipment, panel fixtures and clamps',
        description: 'Forms and assembles exterior side / mudguard panels to required contour.',
        controls: 'Panel profile, waviness, fit, edge condition, corrosion protection.',
      },
      {
        name: 'Body wiring, wiper and skirt panel fitment',
        equipment: 'Harness routing aids, wiper fixtures, hand / pneumatic tools',
        description: 'Routes selected body wiring and fits wiper-related and skirt-panel items.',
        controls: 'Correct routing, grommets, connector locking, clearance, zero chafing.',
      },
      {
        name: 'Roof centre panel and flap door',
        equipment: 'Roof panel fixture, clamps, lifting aids and fasteners',
        description: 'Fits roof centre panels and flap-door assemblies.',
        controls: 'Roof alignment, joint sealing, panel gaps, safe handling at height.',
      },
      {
        name: 'Front / rear FRP fitment',
        equipment: 'Lifting aids, bonding tools, sealant applicators and templates',
        description: 'Positions and secures moulded FRP front and rear panels.',
        controls: 'No cracks, alignment, bonding/fastening, sealing, finish.',
      },
      {
        name: 'Bumper, plywood and outer panel fitment',
        equipment: 'Panel fixtures, adhesives, fasteners and cutting / trimming tools',
        description: 'Installs bumper parts, plywood elements and exterior panels.',
        controls: 'Part dimensions, bonding, fastener retention, surface finish, fire-grade material.',
      },
      {
        name: 'Aluminium beading and lamp bezels',
        equipment: 'Profile cutting tools, rivet / fastening tools and templates',
        description: 'Fits aluminium finishing beading and front/rear FOP head and tail lamp bezels.',
        controls: 'Profile continuity, joint finish, sharp edges, lamp alignment, secure fit.',
      },
      {
        name: 'Driver / emergency doors',
        equipment: 'Door fixtures, hinges, locks, sealant and hand tools',
        description: 'Fits door assemblies and associated hardware.',
        controls: 'Door opening/closing, emergency access, lock function, sealing, clearance.',
      },
    ],
  },
  {
    id: 'shop2-chassis',
    shop: 'Shop 2',
    title: 'A. Chassis Assembly Line',
    subtitle: 'Running systems integration: axles, EATS/traction motor, steering, engine, ECOS & wheels (9 Stages)',
    animKey: 'chassis-line',
    operations: [
      {
        name: '1. Axle assembly',
        equipment: 'Axle handling fixtures, lifting aids, torque tools',
        description: 'Fits front and rear axle assemblies and related components to chassis.',
        controls: 'Correct axle variant, alignment, torque, brake/suspension interfaces.',
      },
      {
        name: '2. EATS / traction motor assembly',
        equipment: 'Lifting equipment, locating fixtures, torque tools, HV electrical safety gear',
        description: 'Installs Exhaust After-Treatment System (ICE) or Traction Motor (EV).',
        controls: 'Variant verification, lifting plan, HV isolation for EV, connector/fastener checks.',
      },
      {
        name: '3. Steering box, drag link and battery',
        equipment: 'Steering fixtures, lifting aids, torque tools, electrical connectors',
        description: 'Fits steering components and battery assemblies.',
        controls: 'Steering geometry, joint security, battery polarity/isolation, cable routing.',
      },
      {
        name: '4. Engine, CSO cable and radiator',
        equipment: 'Engine lifting aid, alignment tools, hose / cable routing tools',
        description: 'Installs engine-related components, control cable and radiator on relevant powertrains.',
        controls: 'Mounting, hose routing, clearances, fluid connections, variant checks.',
      },
      {
        name: '5. FES / chiller, COWL and UJ connection',
        equipment: 'Lifting aids, fixtures and fastening tools',
        description: 'Fits cooling/thermal management assemblies and steering-column COWL/UJ interfaces.',
        controls: 'Connection security, clearance, leak checks, steering joint engagement.',
      },
      {
        name: '6. Propeller shaft, greasing and fluid filling',
        equipment: 'Torque tools, grease gun, filling equipment and spill controls',
        description: 'Fits driveline components and completes lubrication / coolant / hydraulic / clutch filling.',
        controls: 'Fastener torque, alignment, correct fluid & quantity, cleanliness, leak checks.',
      },
      {
        name: '7. ECOS test, front/rear & spare wheels',
        equipment: 'Diagnostic equipment, wheel handling tools and torque wrench',
        description: 'Performs ECOS diagnostic checks and fits front, rear and spare wheels.',
        controls: 'Diagnostic pass/fail, wheel torque, tyre condition, traceability.',
      },
      {
        name: '8. Vehicle flashing and troubleshooting',
        equipment: 'Diagnostic interface, approved software and electrical test tools',
        description: 'Loads / updates ECU software and investigates reported fault codes.',
        controls: 'Software version, battery support, fault-code closure, configuration control.',
      },
      {
        name: '9. Chassis off-track',
        equipment: 'Transfer equipment and handover checklist',
        description: 'Moves completed chassis from assembly track to next process.',
        controls: 'Handover completeness, component protection, route safety.',
      },
    ],
  },
  {
    id: 'shop2-paint',
    shop: 'Shop 2',
    title: 'B. Paint Line (Strictly Before Trim Line)',
    subtitle: 'Surface prep, robotic spray booth, EV (55°C/55 min) & Diesel (80°C/30 min) baking, cooling & top coat',
    animKey: 'paint-line',
    operations: [
      {
        name: 'Preparation 01',
        equipment: 'Cleaning / surface preparation tools and inspection lighting',
        description: 'Initial surface preparation removes dirt, oil and loose contamination before coating.',
        controls: 'Surface cleanliness, contamination control, PPE, chemical handling.',
      },
      {
        name: 'Preparation 02',
        equipment: 'Masking materials, sanding / wiping tools, pretreatment equipment',
        description: 'Completes subsequent preparation and masking for consistent paint application.',
        controls: 'Masking boundaries, sanding marks, dry surface, protection of openings/threads.',
      },
      {
        name: 'Robotic painting booth',
        equipment: 'Robotic arms, spray guns, paint circulation and ventilation',
        description: 'Applies coating along programmed paths with controlled overlap and atomisation.',
        controls: 'Film thickness, atomisation, gun distance, booth cleanliness, fire safety.',
      },
      {
        name: 'Baking Oven 01 – EV',
        equipment: 'Controlled curing oven and temperature monitoring',
        description: 'Source notes record 55°C for 55 minutes for EV paint baking.',
        controls: 'Verify current recipe, actual part temperature, time, loading & uniformity.',
      },
      {
        name: 'Baking Oven 01 – Diesel',
        equipment: 'Controlled curing oven and temperature monitoring',
        description: 'Source notes record 80°C for 30 minutes for diesel paint baking.',
        controls: 'Verify current recipe, actual part temperature, time, loading & uniformity.',
      },
      {
        name: 'Cooling Booth 01',
        equipment: 'Controlled cooling / conveyor area',
        description: 'Source notes specify a minimum 15-minute cooling period.',
        controls: 'Avoid handling before adequate cooling; prevent dust deposition & surface damage.',
      },
      {
        name: 'Top Coat Booth',
        equipment: 'Manual spray guns, paint mixing / viscosity controls, ventilation',
        description: 'Applies final top coat and completes visual finish prior to Trim Line entry.',
        controls: 'Colour match, gloss, film thickness, runs/sags, dust inclusions, PPE.',
      },
    ],
  },
  {
    id: 'shop2-trim',
    shop: 'Shop 2',
    title: 'C. Trim Line (Stages 1–9)',
    subtitle: 'Interior & exterior fitment, glazing, wiring, seating, wheelchair lifter & final electrical/wiper CTQ (9 Stages)',
    animKey: 'trim-line',
    operations: [
      {
        name: 'Stages 1–2 – Vinyl, Wiring, Glazing & NVH',
        equipment: 'Fevicol SP-05, Sika Cleaner 011, Primer 207, Sikaflex 263 Black, stopwatch',
        description: 'Routes ESK roof harnesses, lays anti-skid vinyl (10–15 min flash-up), bonds side windows (7 mm bead) and fits 40 mm FR NVH insulation.',
        controls: 'Grommet protection, 10-min flash-off, bubble-free 7 mm bead, flush NVH batts.',
      },
      {
        name: 'Stages 3–5 – Interior ABS, Doors, Hatrack & Dashboard',
        equipment: 'Sika 258 EP Black, cordless rivet gun, torque wrench',
        description: 'Installs interior roof/side ABS panels, ORVMs (25 ± 2 Nm), doors, emergency gear, hatracks, guard rails, FRP dashboard & partitions.',
        controls: 'ORVM rear visibility & torque, smooth door travel, interference-free clearances.',
      },
      {
        name: 'Stages 6–7 – Roof Hatch, Windshields, Seats & Lifter',
        equipment: 'Butyl tape, Sikaflex 263 Black, calibrated torque wrenches',
        description: 'Installs roof hatch, windshields, VIN plate, passenger seats (280 mm leg / ≥350 mm gangway), driver seat (38 Nm) & wheelchair lifter (75–85 Nm).',
        controls: 'Fire extinguisher green zone, component-specific torques, badges & reflectors.',
      },
      {
        name: 'Stages 8–9 – Wipers, Headlamps, Under-Pit & Final CTQ',
        equipment: 'Headlamp alignment rig, electrical check sheet, Shower Test bay',
        description: 'Completes wiper kit, headlamp alignment, front bezel, under-pit checks, final Stage 9 CTQ, Trim Quality Gate & Shower Test.',
        controls: 'Wiper home return, locked connectors, zero water ingress.',
      },
    ],
  },
  {
    id: 'shop3-vts',
    shop: 'Shop 3',
    title: 'VTS — Vehicle Testing Shop',
    subtitle: 'Final dynamic & statutory verification: pneumatic leaks, wheel alignment, MBT brake test, ABS & PDI (Stages 01–04)',
    animKey: 'vts-shop',
    operations: [
      {
        name: 'Stage 01 – Air leak and wheel alignment',
        equipment: 'Air-pressure test arrangement, leak-detection solution, wheel alignment rig',
        description: 'Checks pneumatic-system integrity and front/rear wheel alignment.',
        controls: 'Leak points, pressure retention, alignment values and test record.',
      },
      {
        name: 'Stage 02 – Lock-to-lock and smoke test',
        equipment: 'Steering sweep check, smoke meter / emission test equipment',
        description: 'Checks steering movement from lock to lock and emission/smoke performance.',
        controls: 'No interference, abnormal noise or binding; emission values within limits.',
      },
      {
        name: 'Stage 03 – MBT and ABS calibration',
        equipment: 'Machine Brake Tester (MBT), ABS diagnostic / calibration equipment',
        description: 'Tests braking performance on rollers and verifies ABS calibration / function.',
        controls: 'Brake force balance, brake efficiency, ABS fault status, calibration record.',
      },
      {
        name: 'Stage 04 – Chassis PDI / Quality Gate',
        equipment: 'Inspection checklist, diagnostic tools and visual inspection aids',
        description: 'Completes chassis pre-delivery inspection and final quality-gate release review.',
        controls: 'Defect closure, document completeness, safety items, release authorisation.',
      },
    ],
  },
];

export const CLARIFICATIONS = [
  'The Trim Line overview board listed eight assembly stages, while the supplied activity sheet and CTQ record include Stage 9 as the final inspection checkpoint. Both descriptions have been retained.',
  'The Stage 4 activity sheet and the related CTQ board differ in labelling: the activity sheet assigns the door / driver-area activities to Stage 4, while the photographed CTQ board is labelled Stage 5.',
  'The supplied photographs did not include a separate Stage 8 CTQ board. Stage 8 details therefore follow the stage-wise activity sheet, with final checks taken from the Stage 9 board.',
  'Detailed torque values for Stage 5 dashboard, hatrack and partition fasteners were not visible and have not been assumed.',
  'Tool photographs in the Trim Line report are illustrative product-style images and do not confirm the exact make or model used at the plant.',
  'The hose-reel proposal and electrical-tool auto-cut suggestion are concepts for feasibility review, not approved or completed installations.',
  'The source notes identify 1S / 2S terminology and EATS assembly terminology for confirmation before final submission.',
  'The original Trim Line report refers to a major-materials table, but component-wise table entries were not readable; no unsupported material mapping has been added.',
];

export const REFERENCES = [
  { id: 'R1', text: 'Ashok Leyland, "Ashok Leyland inaugurates Greenfield Factory in Lucknow focused on Clean Mobility", 9 Jan 2026.', url: 'https://www.ashokleyland.com/in/pressrelease/ashok-leyland-inaugurates-greenfield-factory-in-lucknow-focused-on-clean-mobility' },
  { id: 'R2', text: 'Ashok Leyland, Manufacturing: Plants & Quality – Lucknow plant overview.', url: 'https://www.ashokleyland.com/in/manufacturing' },
  { id: 'R3', text: 'Ashok Leyland, "Ashok Leyland commits to transforming lives through mobility – Koi Manzil Door Nahin", 9 Jan 2023.', url: 'https://ashokleyland.com/in/pressrelease/ashok-leyland-commits-to-transforming-lives-through-mobility-launches-new-tagline-and-ad-campaign-koi-manzil-door-nahin' },
  { id: 'R4', text: 'Government of India, Central Motor Vehicles Rules, 1989 (Rule 93 & Rule 125C).', url: 'https://thc.nic.in/Central%20Governmental%20Rules/Central%20Motor%20Vehicles%20Rules%2C%201989.pdf' },
  { id: 'R5', text: 'AISC / MoRTH, AIS-052 (Rev.1): Code of Practice for Bus Body Design and Approval.', url: 'https://cgtransport.gov.in/Notification/AIS-052.pdf' },
  { id: 'R6', text: 'MoRTH, AIS-153: Additional Requirements for Bus Construction.', url: 'https://morth.gov.in/sites/default/files/ASI/517201934108PMAIS-153withAmd1%2C23and4.pdf' },
  { id: 'R7', text: 'PIB / MoRTH, "Disabled Friendly Buses", 27 Jul 2022.', url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=1845316&lang=2&reg=48' },
  { id: 'R8', text: 'ARAI, "ARAI Introduces Several Initiatives to Ease Compliance and Enable Cost Optimisation for Bus Body Certification".', url: 'https://www.araiindia.com/archives/press-releases/arai-introduces-several-initiatives-to-ease-compliance-and-cost-optimisation-for-bus-body-certification' },
  { id: 'R9', text: 'Ashok Leyland, Sustainability Report FY 2025–26, domestic manufacturing presence and Lucknow facility.', url: 'https://www.ashokleyland.com/backend/wp-content/uploads/2026/11/AL_Sustainability-Report_V19_low-res.pdf' },
  { id: 'R10', text: 'Manufacturing literature: "Managing OEE to Optimize Factory Performance" (OEE, TEEP and PEE).', url: 'https://www.intechopen.com/chapters/42996' },
  { id: 'R11', text: 'OEE.com, OEE FAQ – OEE and TEEP definitions and calculation.', url: 'https://www.oee.com/faq/' },
  { id: 'R12', text: 'Ashok Leyland, About Us – company profile, history, product portfolio and global footprint.', url: 'https://www.ashokleyland.com/in/aboutus' },
  { id: 'R13', text: 'Ashok Leyland, Global Presence – operational footprint and market reach.', url: 'https://www.ashokleyland.com/in/global-presence' },
  { id: 'R14', text: 'Ashok Leyland, "A rich legacy of seven decades" – corporate history and milestone timeline.', url: 'https://www.ashokleyland.com/backend/wp-content/uploads/2024/05/stockexchangeintimnconcallpresentationfeb182021.pdf' },
  { id: 'R15', text: 'Autocar Professional, "Exclusive: Ashok Leyland’s Lucknow Plant to Reach Full Capacity by Q4 FY27", 1 Dec 2026.', url: 'https://www.autocarpro.in/news/exclusive-ashok-leylands-lucknow-plant-to-reach-full-capacity-by-q4-fy27' },
  { id: 'R16', text: 'Gazette of India, Central Motor Vehicles (Fourth Amendment) Rules, 2024 (effective 1 Sep 2025; AIS-052 & AIS-153).', url: 'https://egazette.gov.in/WriteReadData/2024/252690.pdf' },
];
