# Technical Requirements Document (TRD)
## Ashok Leyland Lucknow Plant — 3D Scrollytelling Architecture

### 1. Technology Stack
- **Framework:** React 18 + TypeScript 5.6 + Vite 5.4
- **Styling:** Tailwind CSS 3.4 + custom CAD blueprint grid & glassmorphic utilities
- **3D Engine:** Three.js 0.169 (`@react-three/fiber` v8, `@react-three/drei` v9)
- **Scroll & Animation:** GSAP 3.12 (`ScrollTrigger`) + smooth RAF interpolation in `useFrame`
- **Icons:** `lucide-react`

### 2. 3D Scene Graph (`src/components/three/BusAssemblyScene.tsx`)
The bus is modeled in real-world proportional scale (`1 unit = 1m`, centered at origin: `12.0m` L × `2.6m` W × `3.4m` H) with separable, named `<group>` sub-assemblies:
- `conveyorRails`: Floor conveyor tracks, pit inspection bay, and alignment pads
- `chassisFrame`: Longitudinal flitches, cross-members, air tanks, and suspension brackets
- `powertrainGroup`: Front/rear axles, EATS/traction motor, steering box, battery packs, engine/radiator, propeller shaft, and 6 multi-spoke wheels/tires
- `bodySkeleton`: Ribbed aluminium/AFR pillars, cantrails, roof bows, wheel humps, and passenger footstep
- `exteriorPanels`: Stretched side panels, curved FRP front/rear domes, bumpers, and robotic paint finish (supports dynamic metallic-to-clearcoat transition + thermal oven glow)
- `floorAndWiring`: Plywood substrate, Fevicol SP-05 sweep applicator, unrolling anti-skid vinyl, roof ESK wire harnesses with glowing grommets, and marker/destination boards
- `glazingAndNVH`: 40mm FR NVH insulation batts in box sections, animated 7mm Sikaflex 263 bead traces, side window glass panes, front/rear windshields
- `interiorFinish`: ABS roof/side panels, inner domes, hatracks, window guard rails, FRP dashboard, nacelle cover, stanchion/driver/passenger partitions
- `doorsAndSafety`: Animated driver/passenger/emergency doors, ORVMs, IRVM, sun visor, first-aid box, fire extinguishers, emergency hammers, roof hatch, SOS switch, interior LEDs
- `seatingAndAccess`: Row-by-row passenger seats (with `280mm` leg-space & `350mm` gangway laser dimension lines), driver seat (`38 Nm`), deploying wheelchair lifter (`75–85 Nm`), Hinduja badge & reflectors
- `frontEndAndTest`: Wiper kit linkage (sweeping animation), headlamps/fog lamps with calibration beam projection, front bezel, Shower Test water-droplet particle curtain, and VTS alignment/MBT roller rig

### 3. X-Ray / Cutaway & Camera Choreography
- **X-Ray Mode:** Automatically adjusts outer panel & roof material opacity (`0.14`–`0.22`) during interior stages (Stages 1, 2, 3, 5, 6, 7) so cabin operations remain unobstructed.
- **Camera Rig:** Smoothly interpolates `camera.position` and `controls.target` per active stage/shop using damped `THREE.Vector3.lerp`, matching every prescribed camera angle (Hero 3/4, Bird's-Eye Top-Down Cutaway, Side 3/4 Elevation, Interior Cabin Walkthrough, Front-Side Quarter, Interior Front-Facing, High Front-Top, Elevated Isometric Cutaway, Low Front → Under-Pit, Hero 360° Inspection, and Shop 1/2/3 views).

### 4. Responsive Breakpoints & Performance Budget
- **Desktop (`>= 1024px`):** Fixed full-screen 3D canvas (`100vw × 100vh`) behind a `460px–520px` scrollable left/right glassmorphic stage rail.
- **Tablet / Mobile (`< 1024px`):** Sticky top 3D viewport (`42vh`, `min-h-[260px]`) with touch-scrollable stage cards below, `dpr={[1, 1.5]}`, and collapsible table accordions.
- **Bundle & Runtime:** Zero external runtime assets required (100% procedural PBR geometry + embedded SVG/HTML diagrams); downloadable `/docs/*.md` served directly from `public/docs/`.
