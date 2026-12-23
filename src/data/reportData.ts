export interface CTQCheck {
  parameter: string;
  specification: string;
  inspection: string;
  highlight?: boolean;
}

export interface TrimStage {
  id: number;
  stageLabel: string;
  title: string;
  summary: string;
  cameraLabel: string;
  activities: string[];
  ctqChecks: CTQCheck[];
  processUnderstanding: string;
  clarificationNote?: string;
  xrayMode: boolean;
}

export interface ToolItem {
  id: string;
  name: string;
  category: 'Chemical / Prep' | 'Sealant / Adhesive' | 'Power / Hand Tool' | 'Measurement / QC';
  purpose: string;
  controlPoint: string;
  safetyNote: string;
  stages: string;
}

export interface ImprovementProject {
  id: number;
  title: string;
  sourceGroup: 'Trim Line Project' | 'Additional Observed Project';
  before: string[];
  after: string[];
  focus: string;
  kaizenCategories: ('Q' | 'C' | 'D' | 'M' | '5S')[];
  metricHighlight?: string;
}

export const REPORT_META = {
  title: "SAHAJ'S REPORT",
  subtitle: 'Ashok Leyland Lucknow Plant | Winter Internship Report (Dec 2026)',
  company: 'Ashok Leyland – Lucknow Plant',
  preparedBy: 'Sahaj Pharkya',
  institute: 'Birla Institute of Technology, Mesra, Ranchi',
  programme: 'B.Tech – Production & Industrial Engineering',
  period: '5 December 2026 – 30 December 2026',
  exposure: 'Bus Manufacturing – Trim Line',
  guide: 'Mr. Bhawani Shankar Mathuria',
  hrCoordinator: 'Ms. Anuradha Singh',
};

export const COMPANY_PROFILE = {
  established: '1948',
  headquarters: 'Chennai (Flagship CV company of the Hinduja Group)',
  globalReach: '50+ countries',
  rankings:
    '2nd-largest commercial-vehicle manufacturer in India, 4th-largest bus manufacturer globally, and among the leading truck manufacturers worldwide (time-sensitive corporate profile statements).',
  milestones:
    "Includes development of India's first double-decker bus, hybrid-electric mobility, and expansion across Diesel, CNG, LNG, and Battery-Electric platforms.",
  purpose: 'Transforming lives through mobility',
  tagline: 'Koi Manzil Door Nahin',
  customerPhilosophy: 'Aapki Jeet. Hamari Jeet.',
  vision:
    'Become a Top 10 global commercial-vehicle player by creating reliable and differentiated products and solutions while delivering stakeholder value.',
  lucknowPlant: {
    location: 'Sarojini Nagar Industrial Area near Lucknow Airport, Uttar Pradesh',
    area: '> 70 acres (greenfield facility)',
    inaugurationDate: '9 January 2026',
    initialCapacity: '~2,500 buses per annum',
    phasedCapacity: 'Up to 5,000 vehicles per year (phased ambition)',
    priority: 'Clean mobility with electric vehicles (EVs) as a major production priority',
    sustainability: [
      'Rooftop solar panels',
      'Energy-efficient LED lighting',
      'Battery-operated in-plant logistics',
      'Positive water-balance initiatives',
      'Zero-discharge effluent system',
      'Digital traceability of assembly parameters (e.g., torque values) across mixed propulsion models',
    ],
  },
};

export const MANUFACTURING_SYSTEMS = [
  {
    id: 'mpas',
    name: 'Manufacturing Process Assurance System (MPAS)',
    short: 'Error-proofing & tool/fixture verification',
    summary:
      'Connects operator, approved work instruction, required tool/fixture, and vehicle identity. Verifies selection of correct tools and fixtures at each workstation to prevent wrong tool use, missed operations, or incomplete process evidence.',
    layers: [
      { layer: 'ERP / IT Systems', items: 'Production Orders, BOM / Routing, Production Feedback, Analytics & Dashboards' },
      { layer: 'MPAS Platform', items: 'Process Control Logic, Error-Proofing Rules, Edge Gateway, OPC-UA / MQTT' },
      { layer: 'MES & SCADA', items: 'MES Production Management (Work Instructions, Traceability), SCADA Equipment Control & Alarms, Data Server & Historian' },
      { layer: 'Industrial IoT Layer', items: 'RFID / Barcode Scanner, Smart Tools & PLCs, Vision System (AI Inspection), Robots & Assembly Line' },
    ],
  },
  {
    id: 'amr',
    name: 'Autonomous Mobile Robots (AMRs)',
    short: 'Line-side kitting & milk-run logistics',
    summary:
      'Navigates using onboard sensors and a digital map, detects obstacles, and adjusts routes without fixed floor conveyors. Supports line-side replenishment, kitting, component movement, and controlled milk-run logistics.',
    layers: [
      { layer: 'Capabilities', items: 'Reduced manual transport, predictable delivery, pedestrian separation via speed/crossing rules' },
      { layer: 'Operational Needs', items: 'Charging discipline, route maintenance, traffic management, blocked-aisle response' },
    ],
  },
  {
    id: 'iot-chassis',
    name: 'IoT-Enabled Chassis Assembly Line',
    short: '7m–15m mixed-model digital traceability',
    summary:
      'Integrated with MPAS and IoT technology accommodating chassis variants from 7 to 15 metres. Captures equipment status, process values, torque records, station completion, and vehicle-linked history for root-cause analysis.',
    layers: [
      { layer: 'Scope', items: '7–15 m variants across EV, Diesel, CNG/LNG powertrains on a common line' },
      { layer: 'Controls', items: 'Sensor calibration, network availability, data quality, clear reaction plans' },
    ],
  },
  {
    id: 'cnc-laser',
    name: 'CNC Plywood & Metal Fibre-Laser Cutting',
    short: 'Precision nesting & repeatable blanks',
    summary:
      'Converts CAD/nesting programmes into repeatable machine movements. Fibre-laser cuts metal brackets, gussets, and blanks with controlled kerf; CNC routers cut floor and interior plywood patterns while minimizing offcuts.',
    layers: [
      { layer: 'Controls', items: 'Material grade/thickness verification, programme revision, edge quality, dust & fume extraction' },
    ],
  },
  {
    id: 'heat-stretcher',
    name: 'Electric Heat Stretcher (Panel Line)',
    short: 'Wrinkle-free side panel forming',
    summary:
      'Uses controlled heat and mechanical stretching force to form bus-body side panels, removing local waviness or wrinkles and preventing panels from becoming loose.',
    layers: [
      { layer: 'Controls', items: 'Uniform temperature, controlled stretching force, consistent clamping to avoid coating damage' },
    ],
  },
  {
    id: 'robotic-paint',
    name: 'Conveyorised Robotic Paint Line',
    short: 'Double-decker & multi-variant automated coating',
    summary:
      'Conveyorised robotic painting arrangement (including double-decker buses) maintaining repeatable spray path, gun angle, stand-off distance, overlap, and speed.',
    layers: [
      { layer: 'Controls', items: 'Surface preparation, humidity/temperature, paint viscosity, film thickness, flash-off & oven curing' },
    ],
  },
  {
    id: 'ar',
    name: 'Augmented Reality (AR)',
    short: 'Digital work instruction & inspection overlays',
    summary:
      'Overlays work instructions, component locations, wiring routes, and inspection prompts over physical assemblies to support training, maintenance, and variant differentiation.',
    layers: [
      { layer: 'Controls', items: 'Overlay must stay readable, current, and aligned with exact vehicle configuration' },
    ],
  },
  {
    id: 'cnc-cubing',
    name: 'CNC Cubing Fixture',
    short: '7m–15m dimensional gauge (<20 min setup)',
    summary:
      'Builds and verifies interconnected body structure (side panels, roof, front/rear panels, floor, door & window openings) for 7–15 m variants. Features PLC-based safety interlocks and <20 minute setup time.',
    layers: [
      { layer: 'Controls', items: 'Defined locating pins/clamps, PLC safety interlocks on doors/clamps/zones, periodic calibration' },
    ],
  },
];

export const MATERIAL_COMPOSITION = [
  {
    area: 'Main body structure / frame',
    material: 'Aluminium sections / AFR (as recorded in plant notes; exact AFR expansion & alloy/temper to be confirmed from drawing)',
    controls: 'Primary load path; supports roof, side panels, floor, doors and equipment. Joint design, fatigue, galvanic isolation and repair method are critical.',
  },
  {
    area: 'Floor base / flooring substrate',
    material: 'Plywood (grade and fire-retardant specification to be confirmed per vehicle variant)',
    controls: 'Moisture resistance, bonding, thickness, screw retention and fire performance.',
  },
  {
    area: 'Floor finish',
    material: 'Anti-skid vinyl / approved floor covering over plywood substrate',
    controls: 'Cleanability, passenger grip, adhesive compatibility, seam sealing, zero bubbles/edge lifting.',
  },
  {
    area: 'Roof outer / roof panel',
    material: 'FRP (Fibre-Reinforced Plastic); laminate build-up and resin system drawing-specific',
    controls: 'Lightweight moulded panel; laminate quality, bonding, water sealing, UV durability, fire behaviour.',
  },
  {
    area: 'Front panel / front dome',
    material: 'FRP moulding',
    controls: 'Aerodynamic styling & lamp/access integration; check fit, mounting, surface finish, cracks, bonded interfaces.',
  },
  {
    area: 'Rear panel / rear dome',
    material: 'FRP moulding',
    controls: 'Rear lamp/access/trim integration; alignment, sealing, impact robustness, service access.',
  },
  {
    area: 'Dashboard / driver fascia',
    material: 'FRP moulding (as recorded in notes)',
    controls: 'Dimensional accuracy, edge finish, mounting stiffness, visibility, fire performance.',
  },
  {
    area: 'Interior trim / moulded parts',
    material: 'FRP / ABS / other approved polymer parts depending on component and model',
    controls: 'Reduces sharp edges; polymer grade, flammability, smoke behaviour, UV ageing, fastening method.',
  },
  {
    area: 'Window / windscreen',
    material: 'Automotive safety glass as specified for the vehicle',
    controls: 'Glass type, markings, bonding, edge preparation and retention must comply with safety standards.',
  },
  {
    area: 'Insulation / NVH',
    material: '40 mm FR-grade NVH insulation (noted on Trim Line CTQ board)',
    controls: 'Reduces heat transfer and noise/vibration; thickness, coverage, retention, fire performance.',
  },
  {
    area: 'Metal brackets, rails and reinforcements',
    material: 'Approved steel / aluminium components per part drawing; GI / CR / HR grades where specified',
    controls: 'Local stiffness & mounting points; corrosion protection, weld quality, hole location, torque, fatigue resistance.',
  },
];

export const SUPPLIERS = [
  { supplier: 'Inalco Pvt. Ltd. (Bhiwadi)', component: 'Aluminium sheets (AFR)' },
  { supplier: 'Aargee Equipments (Hosur)', component: 'Tube lights, SOS switch, LED and related electrical items' },
  { supplier: 'TG Enterprises (Faridabad)', component: 'PPGI sheets, CR and HR sheets (special grade)' },
  { supplier: 'Ajay Decorative Laminates Pvt. Ltd. (Malad, Mumbai)', component: 'PVC-laminated GP sheets' },
  { supplier: 'Bharati / Safex', component: '6 kg fire-extinguisher cylinder' },
  { supplier: 'Swarna', component: 'Dashboard' },
  { supplier: 'Pacoline (Pune)', component: 'Side mirror' },
  { supplier: 'Nitin Pressings (Pune)', component: 'Air tank' },
  { supplier: 'Celstar (Alwar)', component: 'Harness' },
];

export const TRIM_OVERVIEW = {
  productRange: '5 m to 15 m (EV, ICV/MDV, Double-Decker buses)',
  shiftCapacity: '4 buses / shift',
  annualCapacity: '2,500 buses / annum',
  stages: '8 physical assembly stages + Stage 9 Final CTQ',
  headcount: '90 personnel',
  roleNote:
    'Supportive shop-floor role: assisted line staff, reinforced prescribed safety practices, observed & reported unsafe acts/conditions for timely corrective action.',
};

export const TRIM_TOOLS: ToolItem[] = [
  {
    id: 'sika-cleaner-011',
    name: 'Sika Cleaner 011',
    category: 'Chemical / Prep',
    purpose: 'Surface cleaning before primer / sealant application.',
    controlPoint: 'Used at glass / structure edges; 10-minute flash-off before primer.',
    safetyNote: 'Handle only by trained personnel; follow SDS, plant PPE, ventilation & storage rules.',
    stages: 'Stage 2, Stage 3, Stage 6',
  },
  {
    id: 'sika-primer-207',
    name: 'Sika Primer 207',
    category: 'Chemical / Prep',
    purpose: 'Primer application to specified glass / structure bonding areas.',
    controlPoint: '10-minute flash-off time on station boards; protect primed surfaces from contamination.',
    safetyNote: 'Wear nitrile gloves & eye protection; ensure adequate ventilation; observe shelf-life.',
    stages: 'Stage 2, Stage 3, Stage 6',
  },
  {
    id: 'sikaflex-263',
    name: 'Sikaflex 263 Black',
    category: 'Sealant / Adhesive',
    purpose: 'Polyurethane adhesive / sealant for window & windshield glazing.',
    controlPoint: 'Uniform 7 mm continuous bead; zero air bubbles; follow approved curing instructions.',
    safetyNote: 'Polyurethane sealant: trained handling, PPE & SDS compliance required.',
    stages: 'Stage 2, Stage 6',
  },
  {
    id: 'sika-258-ep',
    name: 'Sika 258 EP Black',
    category: 'Sealant / Adhesive',
    purpose: 'Sealant named on Stage 3 interior roof ABS panel board.',
    controlPoint: 'Uniform 7 mm bead and no air bubbles; confirm exact material label.',
    safetyNote: 'Follow station SOP, ventilation & PPE requirements.',
    stages: 'Stage 3',
  },
  {
    id: 'fevicol-sp05',
    name: 'Fevicol SP-05',
    category: 'Sealant / Adhesive',
    purpose: 'Floor vinyl adhesive named on Stage 1 CTQ board.',
    controlPoint: '10–15 minutes flash-up time (Stopwatch); zero cracks, damage or bubbles.',
    safetyNote: 'Ensure proper spread and ventilation before laying anti-skid vinyl.',
    stages: 'Stage 1',
  },
  {
    id: 'bosch-riveter',
    name: 'Bosch-Type Cordless Rivet Gun',
    category: 'Power / Hand Tool',
    purpose: 'Joining brackets or panels with blind rivets where specified.',
    controlPoint: 'Use correct rivet diameter and nosepiece; check flush seating (exact Bosch model unconfirmed).',
    safetyNote: 'Eye protection against mandrel ejection; verify battery & trigger safety.',
    stages: 'Multiple Stages',
  },
  {
    id: 'caulking-gun',
    name: 'Sealant Applicator / Caulking Gun',
    category: 'Power / Hand Tool',
    purpose: 'Dispensing sealant from compatible cartridge or sausage pack.',
    controlPoint: 'Continuous bead, correct V-nozzle cut & 7 mm bead size; avoid gaps and trapped air.',
    safetyNote: 'Inspect cartridge/sausage seal and clean nozzle after use.',
    stages: 'Stage 2, Stage 3, Stage 6',
  },
  {
    id: 'torque-wrench',
    name: 'Calibrated Torque Wrench',
    category: 'Power / Hand Tool',
    purpose: 'Tightening safety- and function-related fasteners to exact CTQ specs.',
    controlPoint: 'Use calibrated tool, correct socket/range & SOP (e.g., 25±2, 25–30, 38, 45–50, 75–85 Nm).',
    safetyNote: 'Never interchange component torque values; verify calibration sticker.',
    stages: 'Stage 1, 3, 5, 7',
  },
  {
    id: 'lint-free-cloth',
    name: 'Lint-Free Cloth / Applicator',
    category: 'Chemical / Prep',
    purpose: 'Cleaning and applying surface-preparation products.',
    controlPoint: 'Use clean cloths in single-wipe direction; avoid recontamination of glass/structure.',
    safetyNote: 'Dispose of solvent-soaked cloths in designated fire-safe bins.',
    stages: 'Stage 2, Stage 3, Stage 6',
  },
  {
    id: 'measuring-tape',
    name: 'Measuring Tape / Scale',
    category: 'Measurement / QC',
    purpose: 'Checking seat-leg clearance and gangway free space.',
    controlPoint: '280 mm seat-leg space and minimum 350 mm gangway free space.',
    safetyNote: 'Verify against model layout drawing.',
    stages: 'Stage 5 / Stage 7',
  },
  {
    id: 'stopwatch',
    name: 'Stopwatch & Visual Inspection Aids',
    category: 'Measurement / QC',
    purpose: 'Monitoring flash-off/flash-up times & inspecting scratches, cracks, alignment and finish.',
    controlPoint: '10–15 min vinyl flash-up; 10 min cleaner & primer flash-off; adequate lighting & check sheet.',
    safetyNote: 'Record deviations immediately on station CTQ board.',
    stages: 'All Stages (1–9)',
  },
];

export const TRIM_STAGES: TrimStage[] = [
  {
    id: 1,
    stageLabel: 'STAGE 1',
    title: 'Initial Fitments, Vinyl & Wire Routing',
    summary: 'Prepares the painted body shell for interior/exterior fitments: ESK roof harness routing, floor vinyl pasting, marker lamps & destination boards.',
    cameraLabel: "Bird's-Eye Top-Down Cutaway",
    xrayMode: true,
    activities: [
      'Route roof wiring harnesses for specified LH / RH systems as per ESK routing; provide protective rubber grommets at harness pass-through holes.',
      'Paste floor vinyl using Fevicol SP-05 adhesive and allow 10–15 minutes flash-up time.',
      'Fit side markers, side repeaters, front / rear top marker lamps and tall-lamp assemblies; positively lock electrical connectors.',
      'Fit the destination board (4 units: front, front inner, LH side, rear side) and brackets; tighten fasteners to 25–30 Nm.',
      'Complete associated fitments: rain channel, roof marker, licence-plate lamp, driver seat, rear light & bezel, mud flap, headlamp, reverse beeper / OVRM brackets and reflectors.',
    ],
    ctqChecks: [
      { parameter: 'Roof wire fitment', specification: 'Routing as per ESK; all harness holes to have rubber grommets.', inspection: 'Visual', highlight: true },
      { parameter: 'Floor vinyl adhesive', specification: 'Fevicol SP-05 named on board.', inspection: 'Visual' },
      { parameter: 'Floor vinyl flash-up time', specification: '10–15 minutes.', inspection: 'Stopwatch', highlight: true },
      { parameter: 'Floor vinyl appearance', specification: 'No cracks, damage or bubbles.', inspection: 'Visual' },
      { parameter: 'Side markers / repeaters', specification: 'Positive electrical connection; no cracks, scratches or damage.', inspection: 'Visual' },
      { parameter: 'Front / rear top marker lamps', specification: 'Positive electrical connection; no cracks, scratches or damage.', inspection: 'Visual' },
      { parameter: 'Tall lamp assembly', specification: 'Positive electrical connection; no cracks, scratches or damage.', inspection: 'Visual' },
      { parameter: 'Destination board', specification: 'Four units: front, front inner, LH side and rear side; bracket torque 25–30 Nm.', inspection: 'Visual / torque wrench', highlight: true },
    ],
    processUnderstanding:
      'Incorrect harness routing or missing grommets can cause chafing, electrical faults or water ingress. Poor vinyl adhesion creates bubbles and lifting.',
  },
  {
    id: 2,
    stageLabel: 'STAGE 2',
    title: 'Window Glass Fitment & NVH Insulation',
    summary: 'Surface prep, 10-min cleaner/primer flash-off, 7 mm Sikaflex 263 Black glazing bead, flush window glass installation & 40 mm FR-grade NVH insulation.',
    cameraLabel: 'Side 3/4 Elevation',
    xrayMode: true,
    activities: [
      'Prepare glass edge and corresponding body / structure bonding surface.',
      'Clean specified bonding areas using Sika Cleaner 011 and observe 10-minute flash-off period.',
      'Apply Sika Primer 207 to specified edges and observe 10-minute flash-off time.',
      'Apply Sikaflex 263 Black as a continuous, uniform 7 mm bead (air bubbles strictly prohibited).',
      'Position window glass per work instruction, maintaining alignment without disturbing the bead.',
      'Fit 40 mm FR-grade NVH insulation in all roof and side box sections, flush with structure tubes, with no loose, missing or damaged pieces.',
      'Complete floor service cover, ORVM / BVM, mirror floor profile and peep-window operations.',
    ],
    ctqChecks: [
      { parameter: 'Window glass appearance', specification: 'No cracks, damage or scratches.', inspection: 'Visual' },
      { parameter: 'Cleaner / flash-off', specification: 'Sika Cleaner 011 at glass and structure edges before primer; 10 minutes.', inspection: 'Visual / stopwatch', highlight: true },
      { parameter: 'Primer / flash-off', specification: 'Sika Primer 207 at edges before sealant; 10 minutes.', inspection: 'Visual / stopwatch', highlight: true },
      { parameter: 'Sealant application', specification: 'Sikaflex 263 Black; uniform 7 mm bead; no air bubbles.', inspection: 'Visual', highlight: true },
      { parameter: 'Roof / side insulation material', specification: '40 mm FR grade.', inspection: 'Visual', highlight: true },
      { parameter: 'NVH insertion', specification: 'All box sections filled; no loose, missing or damaged insulation; flush with structure tubes.', inspection: 'Visual' },
    ],
    processUnderstanding:
      'Glazing quality depends on clean, pre-treated bonding surfaces and a continuous adhesive bead. The 10-minute flash-off periods and 7 mm bead remain controlling.',
  },
  {
    id: 3,
    stageLabel: 'STAGE 3',
    title: 'Interior Panelling, Domes & Profiles',
    summary: 'Installs interior ABS roof/side panels using Sika 258 EP Black (7 mm bead), front/rear inner domes, finishing profiles & LH/RH ORVM assemblies.',
    cameraLabel: 'Interior Cabin Walkthrough',
    xrayMode: true,
    activities: [
      'Fit interior roof and side panels in specified sequence, ensuring correct orientation and seating.',
      'Install rear and front inner domes and roof / side finishing profiles.',
      'Prepare ABS panel bonding areas using Sika Cleaner 011 (10 min) and Sika Primer 207 (10 min).',
      'Apply Sika 258 EP Black sealant as a uniform 7 mm bead with no air bubbles before positioning.',
      'Fit LH and RH ORVM assemblies, confirm rear visibility from driver seat, and torque fasteners to 25 Nm ± 2 Nm.',
    ],
    ctqChecks: [
      { parameter: 'Interior roof ABS panel appearance', specification: 'No cracks, damage or scratches.', inspection: 'Visual' },
      { parameter: 'Cleaner / flash-off', specification: 'Sika Cleaner 011 at specified edges before primer; 10 minutes.', inspection: 'Visual / stopwatch' },
      { parameter: 'Primer', specification: 'Sika Primer 207 at edges before sealant; 10 minutes.', inspection: 'Visual' },
      { parameter: 'Sealant', specification: 'Sika 258 EP Black; uniform 7 mm bead; no air bubbles.', inspection: 'Visual', highlight: true },
      { parameter: 'LH / RH ORVM fitment', specification: 'Rear view properly visible from driver seat.', inspection: 'Visual' },
      { parameter: 'ORVM torque', specification: '25 Nm ± 2 Nm.', inspection: 'Torque wrench', highlight: true },
    ],
    processUnderstanding:
      'Panel fitment affects appearance, noise and long-term retention. Mirror positioning must provide a usable rear view from the normal driver position.',
  },
  {
    id: 4,
    stageLabel: 'STAGE 4',
    title: 'Doors, Driver Area & Emergency Accessories',
    summary: 'Fits driver, passenger & emergency doors, IRVM, sun visor, driver fan, first-aid box, fire extinguisher & emergency hammers.',
    cameraLabel: 'Front-Side Quarter View',
    xrayMode: false,
    activities: [
      'Fit driver door and emergency door, checking seating, movement and locking / closing operation.',
      'Install IRVM, sun visor, door stopper and driver grab handle.',
      'Fit first-aid box, driver fan, emergency hammer, passenger door, tool box and fire extinguisher in designated locations.',
      'Verify doors move freely without fouling and do not interfere with wiring, trim panels, passenger movement or driver field of view.',
    ],
    ctqChecks: [
      { parameter: 'Driver door fitment', specification: 'Door must not foul; door lock must function.', inspection: 'Manual', highlight: true },
      { parameter: 'Sun visor fitment', specification: 'No loose fitment or scratches; smooth guiding without sticking.', inspection: 'Manual / visual' },
      { parameter: 'First-aid box fitment', specification: 'Mounting properly tightened.', inspection: 'Visual' },
      { parameter: 'Passenger door fitment', specification: 'Open / close function should be smooth.', inspection: 'Manual / visual', highlight: true },
      { parameter: 'Driver fan fitment', specification: 'Mounting properly tightened.', inspection: 'Visual' },
    ],
    processUnderstanding:
      'Smooth door operation and unobstructed access to emergency equipment are critical passenger safety requirements.',
    clarificationNote:
      'Source Note: Stage-wise activity sheet assigns these items to Stage 4, while the photographed CTQ board is labelled Stage 5 (also listing M8: 25–30 Nm, M10: 75–85 Nm seat fasteners, 280 mm leg clearance, min 350 mm gangway). Retained as recorded.',
  },
  {
    id: 5,
    stageLabel: 'STAGE 5',
    title: 'Hatrack, Dashboard & Partitions',
    summary: 'Installs overhead hatracks, window guard rails, FRP dashboard assembly, nacelle cover, bonnet FDSS, and stanchion/driver/passenger partitions.',
    cameraLabel: 'Interior Front-Facing View',
    xrayMode: true,
    activities: [
      'Install hatrack and window guard rail, checking alignment with body structure and adjacent trim.',
      'Fit dashboard assembly and nacelle cover, ensuring mounting points and interfaces are correctly engaged.',
      'Install bonnet FDSS and stanchion, driver and passenger partitions per applicable model layout.',
      'Check panel gaps, edge finish, secure mounting and clearance for wiring, controls, doors and passenger movement.',
    ],
    ctqChecks: [
      { parameter: 'Hatrack / window guard rail', specification: 'Correct fitment and secure mounting as per drawing / SOP.', inspection: 'Visual / manual' },
      { parameter: 'Dashboard / nacelle cover', specification: 'Alignment, fitment and finish; no damage or interference.', inspection: 'Visual' },
      { parameter: 'Partitions', specification: 'Correct location and secure mounting as per model layout.', inspection: 'Visual / manual' },
    ],
    processUnderstanding:
      'Detailed torque values for Stage 5 dashboard, hatrack and partition fasteners were not visible in the supplied photographs and must be taken from the applicable model drawing or station SOP.',
  },
  {
    id: 6,
    stageLabel: 'STAGE 6',
    title: 'Roof Hatch, Switches & Windshields',
    summary: 'Installs butyl-sealed roof hatch, SOS switch, interior LED lamps, 4kg+4kg+2kg fire extinguishers, VIN plate & front/rear windshields.',
    cameraLabel: 'High Front-Top Angle',
    xrayMode: false,
    activities: [
      'Fit roof hatch and apply butyl tape at specified joint / interface.',
      'Install SOS switch and interior lamp; verify secure mounting and electrical connection.',
      'Prepare front and rear windshield bonding areas using Sika Cleaner 011 (10 min) and Sika Primer 207 (10 min).',
      'Apply Sikaflex 263 Black as a uniform 7 mm bead (no air bubbles) and position windshields.',
      'Fit VIN number plate and verify bus-body / chassis and motor numbers against vehicle record.',
      'Check fire extinguisher bracket and cylinder condition (4 kg + 4 kg + 2 kg; pressure gauge needle in green zone).',
    ],
    ctqChecks: [
      { parameter: 'Fire extinguisher bracket', specification: 'Bracket mounting properly secured.', inspection: 'Visual' },
      { parameter: 'Fire extinguisher capacity', specification: 'Board lists 4 kg + 4 kg + 2 kg.', inspection: 'Visual / document', highlight: true },
      { parameter: 'Pressure gauge', specification: 'Needle should be in green zone.', inspection: 'Visual', highlight: true },
      { parameter: 'Safety hammer', specification: 'As per drawing; no damage.', inspection: 'Visual' },
      { parameter: 'Windshield appearance', specification: 'No cracks, damage or scratches.', inspection: 'Visual' },
      { parameter: 'Cleaner / primer', specification: 'Sika Cleaner 011 then Sika Primer 207; 10-minute flash-off each.', inspection: 'Visual / stopwatch', highlight: true },
      { parameter: 'Windshield sealant', specification: 'Sikaflex 263 Black; uniform 7 mm bead; no air bubbles.', inspection: 'Visual', highlight: true },
      { parameter: 'VIN number plate', specification: 'Bus-body / chassis and motor numbers as per chassis VIN plate.', inspection: 'Visual' },
    ],
    processUnderstanding:
      'Windshield bonding is safety-critical. Surface prep, bead continuity, glass positioning and curing protection must follow the approved glazing procedure.',
  },
  {
    id: 7,
    stageLabel: 'STAGE 7',
    title: 'Seats, Wheelchair Lifter & Identification',
    summary: 'Installs passenger seats (280 mm leg / 350 mm gangway), driver seat (38 Nm) & belt (45–50 Nm), wheelchair lifter (75–85 Nm) & badges/reflectors.',
    cameraLabel: 'Elevated Isometric Cutaway',
    xrayMode: true,
    activities: [
      'Mount passenger seats (M8: 25–30 Nm; M10: 75–85 Nm) and verify 280 mm seat-leg clearance & minimum 350 mm gangway.',
      'Mount driver seat (38 Nm) and seat-belt assembly (45–50 Nm); verify horizontal sliding, recline and belt lock/unlock.',
      'Fit wheelchair lifter (M10 bolts: 75–85 Nm) and verify operation per SOP.',
      'Apply stickers, reflective tapes and Hinduja Group badges cleanly without scratches or bubbles.',
    ],
    ctqChecks: [
      { parameter: 'Wheelchair lifter M10 bolts', specification: '75–85 Nm.', inspection: 'Torque wrench', highlight: true },
      { parameter: 'Wheelchair lifter function', specification: 'Should operate as per SOP.', inspection: 'Visual / functional' },
      { parameter: 'Wheelchair lifter appearance', specification: 'No damage or peel-off.', inspection: 'Visual' },
      { parameter: 'Driver seat and belt', specification: 'Horizontal sliding / recline; belt locks and unlocks correctly.', inspection: 'Manual' },
      { parameter: 'Driver seat mounting torque', specification: '38 Nm.', inspection: 'Torque wrench', highlight: true },
      { parameter: 'Driver belt assembly torque', specification: '45–50 Nm.', inspection: 'Torque wrench', highlight: true },
      { parameter: 'Stickers / reflective tapes / badges', specification: 'Clean area before pasting; no scratches or bubbles; as per drawing / layout.', inspection: 'Visual' },
    ],
    processUnderstanding:
      'Torque values are strictly component-specific. Never interchange driver-seat (38 Nm), belt-assembly (45–50 Nm), and wheelchair-lifter (75–85 Nm) values.',
  },
  {
    id: 8,
    stageLabel: 'STAGE 8',
    title: 'Wiper Kit, Headlamp Alignment & Under-Pit Work',
    summary: 'Completes wiper kit linkage, headlamp alignment, front bezel fitment and under-pit routing/fitment checks prior to Stage 9 CTQ.',
    cameraLabel: 'Low Front Elevation → Under-Pit',
    xrayMode: false,
    activities: [
      'Install wiper kit module and ensure linkage moves without obstruction or fouling harnesses.',
      'Align front headlamps using approved alignment equipment and fit the front bezel flush.',
      'Complete assigned under-pit operations, checking routing and fitment from below the vehicle.',
      'Hand over the vehicle for final CTQ checks on the Stage 9 board.',
    ],
    ctqChecks: [
      { parameter: 'Wiper kit module', specification: 'Fitment as per work instruction; linkage moves without obstruction.', inspection: 'Visual / manual' },
      { parameter: 'Headlamp alignment', specification: 'Set using approved headlamp alignment equipment.', inspection: 'Alignment check', highlight: true },
      { parameter: 'Front bezel', specification: 'Correct fitment, flushness and finish.', inspection: 'Visual' },
      { parameter: 'Under-pit work', specification: 'Complete as per station checklist / model requirements.', inspection: 'Visual / checklist' },
    ],
    processUnderstanding:
      'No separate Stage 8 CTQ board was in the supplied photographs; details follow the stage-wise activity sheet, with final acceptance checks on Stage 9.',
  },
  {
    id: 9,
    stageLabel: 'STAGE 9',
    title: 'Final Electrical, Lamp & Wiper Quality Check',
    summary: 'Final Trim Line CTQ checkpoint verifying fog lamps, headlamps, full electrical function check sheet and wiper-arm home return.',
    cameraLabel: 'Hero 360° Inspection + Shower Test',
    xrayMode: false,
    activities: [
      'Inspect fog-lamp fitment, confirm positively locked wiring and zero cracks/scratches.',
      'Verify headlamp alignment after setting and confirm zero misalignment.',
      'Execute full electrical function test using the prescribed check sheet.',
      'Operate wiper arm, confirm link rod does not foul wiring harness, verify home-position return, and recheck locked electrical connector.',
    ],
    ctqChecks: [
      { parameter: 'Fog lamp fitment', specification: 'Wiring connection positively locked; no cracks, scratches or damage.', inspection: 'Visual', highlight: true },
      { parameter: 'Headlamp fitment', specification: 'No misalignment after headlamp setting.', inspection: 'Visual' },
      { parameter: 'Electrical function test', specification: 'All electrical checking as per check sheet.', inspection: 'Manual', highlight: true },
      { parameter: 'Wiper-arm operation', specification: 'Link rod must not foul wiring harness; wiper returns to home position.', inspection: 'Visual / functional', highlight: true },
      { parameter: 'Wiper-arm connections', specification: 'Wiring connection positively locked.', inspection: 'Visual' },
    ],
    processUnderstanding:
      'Verifies components installed across multiple stations. Any failure must be recorded, corrected and rechecked before moving to Trim Quality Gate and Shower Test.',
  },
];

export const DOWNSTREAM_GATES = [
  {
    checkpoint: 'Trim Quality Gate',
    focus: 'Consolidated review of fitment, appearance, functionality and CTQ completion before the next process.',
    note: 'Listed after Stage 8 on the stage-wise activity sheet.',
  },
  {
    checkpoint: 'Shower test',
    focus: 'Checks water ingress / leakage around glazing, roof joints, doors and sealed interfaces.',
    note: 'Shower station is listed; detailed test criteria were not supplied.',
  },
  {
    checkpoint: 'PDI – Pre-Delivery Inspection',
    focus: 'Broader vehicle inspection before release, including completion of checks and defect closure.',
    note: 'PDI is listed; detailed PDI checklist was not supplied.',
  },
  {
    checkpoint: 'Executive / final handover',
    focus: 'Final production coordination and completion / closure activity.',
    note: 'Executive row is listed; exact duties were not specified.',
  },
];

export const QUICK_REF_CTQ = [
  { item: 'Floor vinyl flash-up time', value: '10–15 minutes', stage: 'Stage 1' },
  { item: 'Destination-board bracket torque', value: '25–30 Nm', stage: 'Stage 1' },
  { item: 'Glass cleaner flash-off (Sika Cleaner 011)', value: '10 minutes', stage: 'Stage 2 / Stage 6' },
  { item: 'Primer flash-off (Sika Primer 207)', value: '10 minutes', stage: 'Stage 2 / Stage 6' },
  { item: 'Glazing sealant bead (Sikaflex 263 / Sika 258 EP)', value: 'Uniform 7 mm; no air bubbles', stage: 'Stage 2 / Stage 3 / Stage 6' },
  { item: 'Roof / side NVH insulation', value: '40 mm FR grade; no missing/loose/damaged pieces', stage: 'Stage 2' },
  { item: 'ORVM torque', value: '25 Nm ± 2 Nm', stage: 'Stage 3' },
  { item: 'Seat fasteners', value: 'M8: 25–30 Nm; M10: 75–85 Nm', stage: 'Door / seat CTQ board (Stage 5)' },
  { item: 'Seat-leg clearance', value: '280 mm', stage: 'Door / seat CTQ board (Stage 5)' },
  { item: 'Gangway free space', value: 'Minimum 350 mm', stage: 'Door / seat CTQ board (Stage 5)' },
  { item: 'Wheelchair-lifter M10 bolts', value: '75–85 Nm', stage: 'Stage 7' },
  { item: 'Driver seat mounting torque', value: '38 Nm', stage: 'Stage 7' },
  { item: 'Driver belt assembly torque', value: '45–50 Nm', stage: 'Stage 7' },
];

export const IMPROVEMENT_PROJECTS: ImprovementProject[] = [
  {
    id: 1,
    title: 'Rust & Poor Paint Finish Protection on Footstep Area',
    sourceGroup: 'Trim Line Project',
    before: [
      'Paint overspray and poor paint finish observed in the footstep area during painting and PDI operations.',
      'Absence of a proper covering arrangement resulted in paint defects and rework.',
    ],
    after: [
      'Developed a reusable template / cover using waste material to protect the footstep area during painting.',
      'Prevents paint overspray and reduces paint defects and rework.',
    ],
    focus: 'Quality improvement; waste reduction; defect prevention',
    kaizenCategories: ['Q', 'C'],
  },
  {
    id: 2,
    title: 'Seat Rail Bottom Inner GI Panel Standardisation (Oyster Models)',
    sourceGroup: 'Trim Line Project',
    before: [
      'Seat rail bottom inner GI panel dimensions varied across different Oyster models.',
      'Operators manually trimmed ~12–14 mm of material to achieve assembly clearance, causing extra labour, scrap and uneven finish.',
    ],
    after: [
      'Standardised panel dimensions across all Oyster models and updated CNC cutting programmes.',
      'Proper assembly clearance eliminated manual trimming and improved consistency.',
    ],
    focus: 'Standardisation; CNC process control; elimination of non-value-added work',
    kaizenCategories: ['Q', 'C', 'D'],
    metricHighlight: '12–14 mm manual trim eliminated',
  },
  {
    id: 3,
    title: 'Trim Line Stage 5 Hatrack Pre-Drilling Jig (Elimination of Overhead Drilling)',
    sourceGroup: 'Trim Line Project',
    before: [
      'Hatrack strips were installed through overhead drilling inside the vehicle in awkward postures.',
      'Created hazards from metal chips, flying particles, burrs and tool slippage.',
    ],
    after: [
      'Eliminated overhead drilling inside the vehicle by shifting pre-drilling outside using a dedicated jig.',
      'Improved operator ergonomics and reduced workplace safety risks.',
    ],
    focus: 'Safety; ergonomics; process redesign',
    kaizenCategories: ['M'],
  },
  {
    id: 4,
    title: 'Lightweight Seat-Layout Marking Template',
    sourceGroup: 'Trim Line Project',
    before: [
      'Operators manually carried heavy passenger seats beside the bus to mark reference holes according to layout.',
      'Repeated lifting made the process time-consuming and ergonomically unsafe.',
    ],
    after: [
      'Introduced a lightweight replica template for reference-hole marking.',
      'Eliminated heavy seat lifting, reduced physical strain and shortened marking time.',
    ],
    focus: 'Ergonomics; time reduction; standard work',
    kaizenCategories: ['M'],
  },
  {
    id: 5,
    title: 'Hinduja Group Badge-Pasting Poka-Yoke Template',
    sourceGroup: 'Trim Line Project',
    before: [
      'Badges applied manually by operators frequently resulted in tapered, uneven and inconsistent positioning.',
    ],
    after: [
      'Developed an in-house poka-yoke template ensuring uniform alignment and consistent application quality.',
      'Reduced operator dependency and improved productivity.',
    ],
    focus: 'Quality standardisation; poka-yoke guidance; productivity',
    kaizenCategories: ['Q', 'D'],
  },
  {
    id: 6,
    title: 'Window Guard Rail Tube Cutting Yield Improvement',
    sourceGroup: 'Trim Line Project',
    before: [
      'Existing window guard rail tube cutting arrangement resulted in excess material consumption and scrap.',
    ],
    after: [
      'Optimised positioning and cutting arrangement of the window guard rail tube.',
      'Improved material yield from approximately 77% to 93% and reduced scrap.',
    ],
    focus: 'Material yield; waste reduction; process optimisation',
    kaizenCategories: ['C', 'D'],
    metricHighlight: '77% → 93% Yield',
  },
  {
    id: 7,
    title: 'Oil Spillage Prevention Collection Tray During Filling',
    sourceGroup: 'Additional Observed Project',
    before: ['Oil dripping after filling resulted in material wastage and spillage risk around the workstation.'],
    after: ['Placed a collection tray beneath the filling area to capture excess oil dripping and prevent spillage.'],
    focus: 'Waste reduction & 5S cleanliness',
    kaizenCategories: ['C', '5S'],
  },
  {
    id: 8,
    title: 'Harness & Hose Routing Clamps Near ICE Propeller Shaft',
    sourceGroup: 'Additional Observed Project',
    before: ['Improper routing of harnesses and hose pipes near the propeller shaft in ICE vehicles risked interference with nearby components.'],
    after: ['Provided additional clamps, clips and straps at specified locations to secure harnesses and maintain proper routing.'],
    focus: 'Quality and safety',
    kaizenCategories: ['Q', '5S'],
  },
  {
    id: 9,
    title: 'Trolley Material Segregation (1S / 2S)',
    sourceGroup: 'Additional Observed Project',
    before: ['Different materials were mixed together on the trolley, making organisation and identification difficult.'],
    after: ['Organised and segregated materials on the trolley in line with 1S and 2S practices.'],
    focus: '5S and workplace organisation',
    kaizenCategories: ['5S'],
  },
  {
    id: 10,
    title: 'Stool-Type Trolley for Tagging Ergonomics',
    sourceGroup: 'Additional Observed Project',
    before: ['Operators had to kneel on the floor while carrying out tagging operations, causing uncomfortable posture.'],
    after: ['Provided a stool-type trolley to support the operator during tagging, improving posture and ergonomics.'],
    focus: 'Ergonomics',
    kaizenCategories: ['M', '5S'],
  },
  {
    id: 11,
    title: 'Pedestal Pre-Fitment at Alwar to Reduce Fall Hazards',
    sourceGroup: 'Additional Observed Project',
    before: ['Pedestal fitment carried out on the chassis created a potential fall hazard during the operation.'],
    after: ['Introduced pedestal pre-fitment at the Alwar plant to reduce on-line fitment activity and minimise safety risk.'],
    focus: 'Process improvement and safety',
    kaizenCategories: ['D', 'M'],
  },
  {
    id: 12,
    title: 'Hydraulic Lifter for EATS / AdBlue Tank Handling',
    sourceGroup: 'Additional Observed Project',
    before: ['EATS / AdBlue tank was handled from top or side using a tackle, creating a finger-pinching risk during positioning.'],
    after: ['Provided a hydraulic lifter for handling and positioning the AdBlue tank, reducing manual difficulty and pinch injury risk.'],
    focus: 'Material handling and safety',
    kaizenCategories: ['M', '5S'],
  },
];

export const TRIM_PROPOSALS = {
  proposalA: {
    title: 'Proposal A: Spring-Loaded Retractable Pneumatic Hose Reel',
    status: 'Concept for Pilot Evaluation',
    observedConditions: [
      { condition: 'Hoses left in loose loops on the floor', effect: 'Potential trip hazard for operators and other personnel.' },
      { condition: 'Hoses spread across the Trim Line', effect: 'Obstructed movement and a less orderly workstation.' },
      { condition: 'Manual handling and repositioning after use', effect: 'Extra operator effort and inconsistent storage.' },
      { condition: 'No clearly defined return position visible', effect: 'Hose may not be returned to a consistent location.' },
    ],
    workflow: [
      '1. Standby position – hose remains wound on drum with short end and approved nozzle accessible.',
      '2. Pull and use – operator pulls hose to required length; ratchet/locking feature holds extension.',
      '3. Release – operator follows release method; hose is guided back without whipping.',
      '4. Return to storage – hose winds back onto designated overhead drum, keeping floor clear.',
    ],
    optionsCompared: [
      { option: 'Spring-rewind hose reel', desc: 'Hose winds onto a drum and retracts when released.', assessment: 'Preferred option for pneumatic hose, subject to technical checks.' },
      { option: 'Coiled pneumatic hose', desc: 'Spiral hose contracts naturally after stretching.', assessment: 'Lower-complexity alternative, but may still hang into work area.' },
      { option: 'Spring balancer / suspension', desc: 'Supports and lifts a hose assembly or tool.', assessment: 'Keeps hose elevated, but not a substitute for a pressure-rated hose reel.' },
    ],
    pilotPlan: [
      { step: '1. Study work area', activity: 'Observe each hose point and cleaning movement.', confirm: 'Working envelope, bus positions & walking paths.' },
      { step: '2. Measure existing line', activity: 'Record hose length, ID, fittings and supply pressure.', confirm: 'Required air flow & pressure at nozzle.' },
      { step: '3. Select suitable reel', activity: 'Shortlist industrial spring-rewind reels.', confirm: 'Pressure rating, compatibility, locking & controlled rewind.' },
      { step: '4. Check mounting', activity: 'Identify approved overhead beam or column.', confirm: 'Structural capacity, clearances & safe maintenance access.' },
      { step: '5. Install pilot unit', activity: 'Connect via approved branch line & isolation valve.', confirm: 'Leak test, secure mounting & correct routing.' },
      { step: '6. Trial with operators', activity: 'Run reel through normal cleaning tasks.', confirm: 'Reach, pulling effort, lock function & retraction speed.' },
      { step: '7. Review results', activity: 'Collect operator and safety-team feedback.', confirm: 'Hose on floor, obstructions, downtime & maintenance.' },
      { step: '8. Extend if successful', activity: 'Standardise at remaining points (5 points noted).', confirm: 'Final layout and number of reels required.' },
    ],
    safetyChecks: [
      'Reel, hose and fittings must be rated for plant compressed-air pressure and required flow.',
      'Controlled spring rewind — nozzle must not whip back toward operator or bus body.',
      'Mount only to Engineering/Maintenance-approved overhead structure; provide isolation & depressurisation.',
      'Air and electrical services must NOT be combined on a standard pneumatic hose reel.',
    ],
    referenceVideo: {
      label: "Flexzilla Retractable Air Hose Reels – Zip's 360 (YouTube Reference)",
      note: 'Illustrative external demonstration retained from source proposal; does not approve a specific brand/model.',
    },
  },
  proposalB: {
    title: 'Proposal B: Automatic Power Cut-Off for Selected Electrical Tools',
    status: 'Concept Only — Technical Feasibility & EHS Review Required',
    concept:
      'An inactivity-monitoring unit connected to an individually controlled tool outlet disconnects power via an industrial switching device if the tool is confirmed idle for ~15–16 seconds (initial suggestion for evaluation).',
    sequence: [
      '1. Operator switches on and uses the electrical tool.',
      '2. Monitoring unit detects active use (trigger/enable signal or validated current/load monitoring).',
      '3. If genuinely idle for the selected delay (~15–16s), controller opens the individual power circuit.',
      '4. Operator performs an intentional reset/start action before outlet is re-energised (prevents unexpected restart).',
    ],
    reviewChecklist: [
      'Identify suitable tools and verify tool manufacturer requirements.',
      'Determine reliable inactivity detection (current sensing alone may not distinguish all idle vs normal states).',
      'Confirm delay will not interrupt work cycles or cause nuisance cut-offs.',
      'Specify industrial-rated controller/switching with overload, short-circuit protection, earthing & enclosure rating.',
      'Require deliberate operator reset/start; obtain Electrical Maintenance, Production & EHS approval before trial.',
    ],
  },
};

export const LEARNINGS_DATA = {
  becc: {
    title: 'BECC — Business Excellence Communication Centre',
    description:
      'Centralised shop-floor visual management boards connecting daily workstation activities to plant-level safety performance, quality losses, delivery, cost, employee involvement, target-vs-actual status, and ongoing Kaizen actions with clear ownership and due dates.',
  },
  metrics: [
    {
      code: 'OEE',
      name: 'Overall Equipment Effectiveness',
      formula: 'OEE = Availability × Performance × Quality',
      desc: 'Measures equipment effectiveness during planned production time, separating availability losses (planned/unplanned stops), speed/performance losses, and quality losses (scrap & rework).',
    },
    {
      code: 'OOE',
      name: 'Overall Operations Effectiveness',
      formula: 'Time Base: Factory Total Operating Time',
      desc: 'Measures how effectively total operating time available for operations is converted into good output time (differs from OEE in including unscheduled time during operating hours).',
    },
    {
      code: 'TEEP',
      name: 'Total Effective Equipment Performance',
      formula: 'TEEP = OEE × (Scheduled Time / Calendar Time)',
      desc: 'Measures overall equipment utilisation against full 24/7 calendar time (365 days × 24h) to reveal hidden capacity opportunities.',
    },
    {
      code: 'PEE',
      name: 'Production Equipment Effectiveness',
      formula: 'PEE = A^wA × P^wP × Q^wQ',
      desc: 'Weighted equipment effectiveness model reflecting relative importance of Availability, Performance, and Quality per plant-defined weights.',
    },
  ],
  kpis: [
    { name: 'Reportable accidents', meaning: 'Workplace accidents meeting prescribed statutory reporting criteria.' },
    { name: 'Non-reportable accidents', meaning: 'Minor incidents not falling under reportable accident criteria.' },
    { name: 'Near-miss incidents', meaning: 'Events that could have resulted in injury or damage but did not.' },
    { name: 'First-aid accidents', meaning: 'Minor workplace injuries requiring basic first-aid treatment.' },
    { name: 'VPRC', meaning: 'Pre-Sale Warranty Claims / plant-specific indicator displayed on monitoring boards.' },
    { name: 'DPTV', meaning: 'Plant-specific performance indicator monitored through production reports.' },
    { name: 'Field issues reported', meaning: 'Quality or performance problems identified after vehicles reach customers.' },
    { name: 'POH cost', meaning: 'Cost associated with Post-Order Handling tracked by the plant.' },
    { name: 'DPV – Defects Per Vehicle', meaning: 'Average number of defects identified per vehicle.' },
    { name: 'Customer gate defects', meaning: 'Defects identified during customer inspection or at customer receiving gate.' },
  ],
  fiveS: [
    { step: '1S — Seiri (Sort)', meaning: 'Remove unnecessary items from the workstation.' },
    { step: '2S — Seiton (Set in Order)', meaning: 'Arrange necessary items systematically with defined locations.' },
    { step: '3S — Seiso (Shine)', meaning: 'Keep the workplace, tools and equipment clean.' },
    { step: '4S — Seiketsu (Standardise)', meaning: 'Establish visual standards for maintaining the first three practices.' },
    { step: '5S — Shitsuke (Sustain)', meaning: 'Develop discipline and audits to sustain the system.' },
  ],
  alpsPillars: [
    {
      pillar: 'Safe Workplace',
      objective: 'Zero-Harm Culture',
      kpis: 'Frequency Severity Index; EHS (Environment, Health & Safety) certification.',
    },
    {
      pillar: 'Quality Culture',
      objective: 'Improve Build Quality',
      kpis: 'DPV – Chassis; DPV – Fully Built Bus; ALVES Score – Fully Built Bus; Pre-Sale Warranty Claims (VPRC); IATF Certification.',
    },
    {
      pillar: 'Cost Innovation',
      objective: 'Cost Optimization',
      kpis: 'Conversion cost per chassis; conversion cost per fully built bus; cost savings achieved through projects.',
    },
    {
      pillar: 'Agile Delivery',
      objective: 'On-Time Delivery',
      kpis: 'Volume adherence for chassis; monthly service level for fully built buses; new model introduction; capacity enhancement & utilisation.',
    },
    {
      pillar: 'Empowered Teams',
      objective: 'Enhance Excellence Culture',
      kpis: 'ALPS audit adherence; Employee Satisfaction Index; Total Employee Involvement.',
    },
  ],
  alpsTargets: [
    { metric: 'Chassis DPV', fy26Actual: '12.6', fy27Target: '5', unit: 'defects/veh' },
    { metric: 'Fully Built Bus DPV', fy26Actual: '85', fy27Target: '30', unit: 'defects/veh' },
    { metric: 'ALVES Score (Fully Built Bus)', fy26Actual: 'Tracked', fy27Target: '250', unit: 'score' },
    { metric: 'Pre-Sale Warranty Claims (VPRC)', fy26Actual: 'Tracked', fy27Target: '4', unit: 'claims' },
  ],
  nalandaNote:
    'Source report records exposure to the Nalanda Training Centre as part of the learning context (no separate course title or duration specified in source notes).',
  regulations: [
    {
      rule: 'Motor Vehicles Act, 1988 & CMVR, 1989',
      relevance: 'Parent legal framework for registration, roadworthiness, safety, vehicle construction and operation.',
    },
    {
      rule: 'CMVR Rule 93 — Overall Dimensions',
      relevance:
        'Max Width: 2.6 m. Max Length: 12 m (rigid 2+ axles), 15 m (3-axle passenger), 16 m (articulated >2 axles), 18 m (single-articulated passenger / truck-trailer), 25 m (double-articulated passenger). Max Height: 3.8 m (standard) / 4.75 m (double-decked).',
    },
    {
      rule: 'CMVR Rule 125C — Body Building & Approval',
      relevance:
        'Buses with 13+ passenger seats (excl. driver) linked to AIS-052 (Rev.1). School buses linked to AIS-063. 2024 Amendment adds AIS-153 for buses >22 passengers (excl. driver). N2/N3 goods vehicles linked to AIS-093.',
    },
    {
      rule: 'AIS-052 (Rev.1) — Bus Body Design & Approval',
      relevance: 'Covers bus classification, dimensions, doors & exits, seating, aisle/gangway, structure and approval for 13+ passenger buses.',
    },
    {
      rule: 'AIS-153 — Additional Bus Construction Requirements',
      relevance: 'Mandatory under 2024 CMVR Rule 125C amendment for applicable fully built buses exceeding 22 passengers (excl. driver).',
    },
    {
      rule: 'AIS-063 & AIS-119 (Rev.1)',
      relevance: 'AIS-063 covers school-bus safety/construction; AIS-119 (Rev.1) covers sleeper coaches including fire-retardant materials & structure.',
    },
    {
      rule: 'Accessibility & GVW / Axle-Load Impact',
      relevance:
        'Priority seating, signage, handrails/stanchions, wheelchair access/housing/locking must be built into layout. Modifications affect tare mass, axle distribution, CoG and certified GVW.',
    },
  ],
};

