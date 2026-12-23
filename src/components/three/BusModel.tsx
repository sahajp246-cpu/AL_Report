import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import {
  BusVariant,
  STAGE_ANIM_DURATION_MS,
  sceneState,
  subscribeSceneUI,
} from '../../store/useSceneStore';

const PILLAR_Z = [-5.4, -4.2, -3.0, -1.8, -0.6, 0.6, 1.8, 3.0, 4.2, 5.4];
const WINDOW_Z = [-4.8, -3.6, -2.4, -1.2, 0.0, 1.2, 2.4, 3.6];
const SEAT_ROWS_Z = [-4.5, -3.6, -2.7, -1.8, -0.9, 0.0, 0.9, 1.8, 2.7, 3.6];

const XRAY_STAGES = new Set(['trim-1', 'trim-2', 'trim-3', 'trim-5', 'trim-7', 'shop2-trim']);

const AR_CALLOUTS: Record<string, { pos: [number, number, number]; label: string; spec: string }> = {
  'trim-1': { pos: [0, 1.4, 1.5], label: 'STAGE 1 • FLOOR & HARNESS', spec: 'Fevicol SP-05 (10–15 min) • Dest. 25–30 Nm' },
  'trim-2': { pos: [1.5, 2.6, 0.5], label: 'STAGE 2 • GLAZING & NVH', spec: 'Sikaflex 263 (7 mm) • 40 mm FR NVH' },
  'trim-3': { pos: [-1.6, 2.3, 4.8], label: 'STAGE 3 • ABS & ORVM', spec: 'Sika 258 EP (7 mm) • ORVM 25 ± 2 Nm' },
  'trim-4': { pos: [1.5, 2.0, 4.6], label: 'STAGE 4 • DOORS & SAFETY', spec: 'Smooth Door Travel • Fire Ext 4+4+2 kg' },
  'trim-5': { pos: [-0.6, 2.4, 4.8], label: 'STAGE 5 • HATRACK & DASH', spec: 'FRP Dashboard • Hatrack Pre-Drill Jig' },
  'trim-6': { pos: [0, 3.6, 1.5], label: 'STAGE 6 • ROOF & WINDSHIELD', spec: 'Butyl Hatch • Sika 10-min Flash-Off' },
  'trim-7': { pos: [0.9, 1.8, 2.2], label: 'STAGE 7 • SEATING & LIFTER', spec: 'Driver 38 Nm • Lifter 75–85 Nm • ≥350 mm' },
  'trim-8': { pos: [0, 1.4, 6.2], label: 'STAGE 8 • WIPER & ALIGNMENT', spec: 'Headlamp Beam Rig • Under-Pit Check' },
  'trim-9': { pos: [0, 2.8, 4.0], label: 'STAGE 9 • FINAL CTQ & SHOWER', spec: 'Home Return • Zero Water Ingress' },
  'shop2-paint': { pos: [0, 3.6, 0], label: 'SHOP 2 • PAINT LINE', spec: 'EV: 55°C/55m | Diesel: 80°C/30m' },
  'shop2-trim': { pos: [0, 2.8, 1.2], label: 'SHOP 2 • TRIM LINE', spec: '9-Stage Interior, Glazing & Electrical' },
  'shop3-vts': { pos: [1.3, 1.2, 3.4], label: 'SHOP 3 • VTS TESTING', spec: 'Air Leak • Lock-to-Lock • MBT & ABS' },
};

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

export function BusModel() {
  const [uiStage, setUiStage] = useState(sceneState.current.activeStage);
  const [variant, setVariant] = useState<BusVariant>(sceneState.current.variant);
  const { size } = useThree();
  const showArPins = size.width >= 768;

  useEffect(() => {
    return subscribeSceneUI(() => {
      setUiStage(sceneState.current.activeStage);
      setVariant(sceneState.current.variant);
    });
  }, []);

  // Damped progress for slow, smooth, visible animations even on fast scroll
  const smoothProg = useRef(1);
  const lastStage = useRef('hero');

  // Top-level assembly groups
  const chassisRef = useRef<THREE.Group>(null);
  const powertrainRef = useRef<THREE.Group>(null);
  const structureRef = useRef<THREE.Group>(null);
  const exteriorRef = useRef<THREE.Group>(null);
  const arOverlayRef = useRef<THREE.Group>(null);

  // Stage-specific animated refs
  const fevicolSweepRef = useRef<THREE.Mesh>(null);
  const vinylRollRef = useRef<THREE.Mesh>(null);
  const harnessRef = useRef<THREE.Group>(null);
  const destBoardsRef = useRef<THREE.Group>(null);

  const windowBeadsRef = useRef<THREE.Group>(null);
  const sideWindowsLRef = useRef<THREE.Group>(null);
  const sideWindowsRRef = useRef<THREE.Group>(null);
  const nvhBattsRef = useRef<THREE.Group>(null);

  const absPanelsRef = useRef<THREE.Group>(null);
  const orvmGroupRef = useRef<THREE.Group>(null);

  const driverDoorRef = useRef<THREE.Group>(null);
  const passDoorRef = useRef<THREE.Group>(null);
  const emergDoorRef = useRef<THREE.Group>(null);
  const safetyEquipRef = useRef<THREE.Group>(null);

  const hatracksRef = useRef<THREE.Group>(null);
  const dashRef = useRef<THREE.Group>(null);

  const roofHatchRef = useRef<THREE.Group>(null);
  const windshieldsRef = useRef<THREE.Group>(null);
  const interiorLedsRef = useRef<THREE.Group>(null);

  const seatsGroupRef = useRef<THREE.Group>(null);
  const driverSeatRef = useRef<THREE.Group>(null);
  const wheelchairLiftRef = useRef<THREE.Group>(null);
  const dimLinesRef = useRef<THREE.Group>(null);

  const wiperLRef = useRef<THREE.Group>(null);
  const wiperRRef = useRef<THREE.Group>(null);
  const frontBezelRef = useRef<THREE.Group>(null);
  const headBeamsRef = useRef<THREE.Group>(null);
  const showerRef = useRef<THREE.Points>(null);

  const wheelRefs = useRef<(THREE.Group | null)[]>([]);

  // Realistic PBR Materials
  const bodyMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#eef0f4'),
        metalness: 0.28,
        roughness: 0.18,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        transparent: true,
        opacity: 1,
      }),
    []
  );

  const roofMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#f8fafc'),
        metalness: 0.15,
        roughness: 0.22,
        clearcoat: 0.9,
        transparent: true,
        opacity: 1,
      }),
    []
  );

  const glassMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#0f2537'),
        metalness: 0.45,
        roughness: 0.08,
        transparent: true,
        opacity: 0.56,
      }),
    []
  );

  // Shower test droplet particle positions
  const showerGeo = useMemo(() => {
    const count = 420;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 3.4;
      positions[i * 3 + 1] = Math.random() * 4.2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12.6;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const { activeStage, stageEnteredAt, xrayOverride } = sceneState.current;

    if (lastStage.current !== activeStage) {
      lastStage.current = activeStage;
      smoothProg.current = 0;
    }

    // Guaranteed smooth 0 -> 1.0 playback over STAGE_ANIM_DURATION_MS on every stage entry (Mobile + Desktop)
    const elapsedMs = Math.max(0, performance.now() - stageEnteredAt);
    const targetProg = Math.min(1, elapsedMs / STAGE_ANIM_DURATION_MS);
    const lerpSpeed = 1 - Math.exp(-3.2 * Math.min(delta, 0.1));
    smoothProg.current = THREE.MathUtils.lerp(smoothProg.current, targetProg, lerpSpeed);
    const p = smoothProg.current;

    // 1. X-Ray Cutaway & Paint State
    const autoXray = XRAY_STAGES.has(activeStage);
    const isXray = xrayOverride !== null ? xrayOverride : autoXray;
    const targetOpacity = isXray ? 0.14 : 1.0;

    if (activeStage === 'shop2-paint') {
      const coat = smoothstep(0.15, 0.65, p);
      const oven = Math.sin(smoothstep(0.6, 0.95, p) * Math.PI);
      bodyMat.color.set('#7c8594').lerp(new THREE.Color('#eef0f4'), coat);
      bodyMat.emissive.set('#FFB020');
      bodyMat.emissiveIntensity = oven * 0.3;
      bodyMat.clearcoat = THREE.MathUtils.lerp(0.1, 1.0, coat);
    } else if (activeStage === 'shop1-panel' || activeStage === 'shop1-structure') {
      bodyMat.color.set('#8c939e');
      bodyMat.emissiveIntensity = 0;
      bodyMat.clearcoat = 0.2;
    } else {
      bodyMat.color.set('#eef0f4');
      bodyMat.emissiveIntensity = 0;
      bodyMat.clearcoat = 1.0;
    }

    // Hero AR Wireframe-to-Solid slow pulse
    const isHeroWire = activeStage === 'hero' && Math.sin(t * 0.35) < -0.55;
    bodyMat.wireframe = isHeroWire;
    roofMat.wireframe = isHeroWire;

    bodyMat.opacity = THREE.MathUtils.lerp(bodyMat.opacity, targetOpacity, 0.08);
    roofMat.opacity = THREE.MathUtils.lerp(roofMat.opacity, isXray ? 0.08 : 1.0, 0.08);
    bodyMat.depthWrite = bodyMat.opacity > 0.85;
    roofMat.depthWrite = roofMat.opacity > 0.85;

    // AR Holographic CAD Bounding Frame pulse
    if (arOverlayRef.current) {
      arOverlayRef.current.visible = activeStage !== 'shop1-machine';
    }

    // 2. Shop-level visibility progression (Plant Flow in Tab 4)
    const isMachine = activeStage === 'shop1-machine';
    const isFrame = activeStage === 'shop1-frame';
    const isStructure = activeStage === 'shop1-structure';
    const isPanel = activeStage === 'shop1-panel';
    const isChassis = activeStage === 'shop2-chassis';

    if (chassisRef.current) {
      chassisRef.current.visible = !isMachine;
      chassisRef.current.position.y = isFrame ? THREE.MathUtils.lerp(1.6, 0, smoothstep(0, 0.75, p)) : 0;
    }
    if (powertrainRef.current) {
      powertrainRef.current.visible = !isMachine && !isFrame;
      powertrainRef.current.position.y = isChassis ? THREE.MathUtils.lerp(-1.0, 0, smoothstep(0.1, 0.85, p)) : 0;
    }
    if (structureRef.current) {
      structureRef.current.visible = !isMachine && !isFrame;
      structureRef.current.scale.y = isStructure ? THREE.MathUtils.lerp(0.15, 1, smoothstep(0, 0.85, p)) : 1;
    }
    if (exteriorRef.current) {
      exteriorRef.current.visible = !isMachine && !isFrame && !isStructure && !isChassis;
      exteriorRef.current.position.y = isPanel ? THREE.MathUtils.lerp(1.8, 0, smoothstep(0.15, 0.85, p)) : 0;
    }

    const trimNum = activeStage.startsWith('trim-')
      ? parseInt(activeStage.replace('trim-', ''), 10)
      : activeStage === 'shop2-trim'
      ? 7
      : activeStage === 'shop3-vts' || activeStage === 'hero' || activeStage === 'about' || activeStage === 'learnings'
      ? 10
      : 0;

    // Stage 1: Fevicol SP-05 sweep, Vinyl unroll, Roof ESK harness & Destination boards
    if (fevicolSweepRef.current && vinylRollRef.current && harnessRef.current && destBoardsRef.current) {
      const s1 = trimNum >= 1;
      fevicolSweepRef.current.visible = activeStage === 'trim-1' && p < 0.5;
      fevicolSweepRef.current.position.z = THREE.MathUtils.lerp(-5.5, 5.5, smoothstep(0, 0.45, p));

      vinylRollRef.current.visible = s1;
      const vinylProg = activeStage === 'trim-1' ? smoothstep(0.28, 0.72, p) : 1;
      vinylRollRef.current.scale.z = Math.max(0.01, vinylProg);
      vinylRollRef.current.position.z = THREE.MathUtils.lerp(-5.5, 0, vinylProg);

      harnessRef.current.visible = s1;
      harnessRef.current.position.y = activeStage === 'trim-1' ? THREE.MathUtils.lerp(1.0, 0, smoothstep(0.5, 0.88, p)) : 0;

      destBoardsRef.current.visible = s1;
      destBoardsRef.current.position.y = activeStage === 'trim-1' ? THREE.MathUtils.lerp(2.0, 0, smoothstep(0.65, 1.0, p)) : 0;
    }

    // Stage 2: 7mm Sikaflex bead trace, Side Windows fly-in, 40mm NVH batts
    if (windowBeadsRef.current && sideWindowsLRef.current && sideWindowsRRef.current && nvhBattsRef.current) {
      windowBeadsRef.current.visible = activeStage === 'trim-2';
      const winFly = activeStage === 'trim-2' ? smoothstep(0.25, 0.75, p) : 1;
      const showWin = trimNum >= 2;
      sideWindowsLRef.current.visible = showWin;
      sideWindowsRRef.current.visible = showWin;
      sideWindowsLRef.current.position.x = THREE.MathUtils.lerp(-2.8, 0, winFly);
      sideWindowsRRef.current.position.x = THREE.MathUtils.lerp(2.8, 0, winFly);

      nvhBattsRef.current.visible = showWin;
      const nvhProg = activeStage === 'trim-2' ? smoothstep(0.65, 0.98, p) : 1;
      nvhBattsRef.current.position.y = THREE.MathUtils.lerp(1.4, 0, nvhProg);
    }

    // Stage 3: ABS Roof/Side Panels + Inner Domes + ORVM fly-in
    if (absPanelsRef.current && orvmGroupRef.current) {
      const show3 = trimNum >= 3;
      absPanelsRef.current.visible = show3;
      const p3 = activeStage === 'trim-3' ? smoothstep(0.1, 0.7, p) : 1;
      absPanelsRef.current.position.y = THREE.MathUtils.lerp(-0.75, 0, p3);

      orvmGroupRef.current.visible = show3;
      const orvmP = activeStage === 'trim-3' ? smoothstep(0.55, 0.95, p) : 1;
      orvmGroupRef.current.position.z = THREE.MathUtils.lerp(1.8, 0, orvmP);
    }

    // Stage 4: Doors open/close cycle + Driver/Emergency accessories
    if (driverDoorRef.current && passDoorRef.current && emergDoorRef.current && safetyEquipRef.current) {
      const show4 = trimNum >= 4;
      driverDoorRef.current.visible = show4;
      passDoorRef.current.visible = show4;
      emergDoorRef.current.visible = show4;
      safetyEquipRef.current.visible = show4;

      const doorAngle = activeStage === 'trim-4' ? Math.sin(smoothstep(0.12, 0.92, p) * Math.PI) * 1.1 : 0;
      driverDoorRef.current.rotation.y = doorAngle;
      passDoorRef.current.rotation.y = -doorAngle;
      emergDoorRef.current.rotation.y = doorAngle * 0.85;
      safetyEquipRef.current.position.y = activeStage === 'trim-4' ? THREE.MathUtils.lerp(1.1, 0, smoothstep(0.4, 0.85, p)) : 0;
    }

    // Stage 5: Hatracks, Guard Rails, Dashboard & Partitions
    if (hatracksRef.current && dashRef.current) {
      const show5 = trimNum >= 5;
      hatracksRef.current.visible = show5;
      dashRef.current.visible = show5;
      const p5 = activeStage === 'trim-5' ? smoothstep(0.1, 0.88, p) : 1;
      hatracksRef.current.position.y = THREE.MathUtils.lerp(0.9, 0, p5);
      dashRef.current.position.y = THREE.MathUtils.lerp(1.2, 0, p5);
    }

    // Stage 6: Roof Hatch, Windshields, Interior LEDs
    if (roofHatchRef.current && windshieldsRef.current && interiorLedsRef.current) {
      const show6 = trimNum >= 6;
      roofHatchRef.current.visible = show6;
      windshieldsRef.current.visible = show6;
      interiorLedsRef.current.visible = show6;
      const p6 = activeStage === 'trim-6' ? smoothstep(0.1, 0.88, p) : 1;
      roofHatchRef.current.position.y = THREE.MathUtils.lerp(1.8, 0, p6);
      windshieldsRef.current.position.z = THREE.MathUtils.lerp(2.0, 0, p6);
    }

    // Stage 7: Sequential Row-by-Row Seat Drop + Wheelchair Lifter + Dimension Lines
    if (seatsGroupRef.current && driverSeatRef.current && wheelchairLiftRef.current && dimLinesRef.current) {
      const show7 = trimNum >= 7;
      seatsGroupRef.current.visible = show7;
      driverSeatRef.current.visible = show7;
      wheelchairLiftRef.current.visible = show7;
      dimLinesRef.current.visible = activeStage === 'trim-7';

      seatsGroupRef.current.children.forEach((row, idx) => {
        const start = idx * 0.055;
        const rowP = activeStage === 'trim-7' ? smoothstep(start, start + 0.32, p) : 1;
        row.position.y = THREE.MathUtils.lerp(2.2, 0, rowP);
      });

      const liftP = activeStage === 'trim-7' ? smoothstep(0.55, 0.95, p) : 0;
      wheelchairLiftRef.current.position.x = THREE.MathUtils.lerp(0, 1.0, Math.sin(liftP * Math.PI));
    }

    // Stage 8 & 9: Wipers, Front Bezel, Headlamp Alignment Beams & Shower Test
    if (wiperLRef.current && wiperRRef.current && frontBezelRef.current && headBeamsRef.current && showerRef.current) {
      const show8 = trimNum >= 8;
      wiperLRef.current.visible = show8;
      wiperRRef.current.visible = show8;
      frontBezelRef.current.visible = show8;
      headBeamsRef.current.visible = activeStage === 'trim-8' || activeStage === 'trim-9';

      const sweep =
        activeStage === 'trim-9'
          ? Math.sin(t * 3.0) * 0.65
          : activeStage === 'trim-8'
          ? Math.sin(p * Math.PI * 2) * 0.45
          : 0;
      wiperLRef.current.rotation.z = sweep;
      wiperRRef.current.rotation.z = sweep;

      showerRef.current.visible = activeStage === 'trim-9';
      if (showerRef.current.visible) {
        const pos = showerGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < pos.count; i++) {
          let y = pos.getY(i) - delta * 3.6; // Smooth visible rain
          if (y < 0) y = 4.2;
          pos.setY(i, y);
        }
        pos.needsUpdate = true;
      }
    }

    // VTS Lock-to-Lock Front Wheel Steering
    wheelRefs.current.forEach((w, idx) => {
      if (!w) return;
      if (activeStage === 'shop3-vts') {
        if (idx < 2) w.rotation.y = Math.sin(t * 1.3) * 0.35;
      } else {
        w.rotation.y = 0;
      }
    });
  });

  const activeCallout = AR_CALLOUTS[uiStage];
  const isDoubleDecker = variant === 'DoubleDecker';
  const isEV = variant === 'EV';
  const isDiesel = variant === 'Diesel';

  return (
    <group name="BusRoot" position={[0, 0, 0]}>
      {/* AUGMENTED REALITY (AR) CALLOUT PIN (Desktop/Tablet only for clean mobile view) */}
      {showArPins && activeCallout && (
        <Html position={activeCallout.pos} center distanceFactor={11} zIndexRange={[10, 0]}>
          <div className="pointer-events-none select-none whitespace-nowrap rounded border border-[#00D4FF]/70 bg-[#0A0A0B]/85 px-2.5 py-1 shadow-[0_0_16px_rgba(0,212,255,0.3)] backdrop-blur-md">
            <div className="font-mono text-[9px] font-bold tracking-wider text-[#00D4FF]">
              {activeCallout.label} • {variant === 'DoubleDecker' ? '2-DECK' : variant}
            </div>
            <div className="font-mono text-[10px] text-[#FFB020]">{activeCallout.spec}</div>
          </div>
        </Html>
      )}

      {/* DOUBLE-DECKER UPPER DECK ARCHITECTURE (4.75m CMVR Rule 93 Profile) */}
      {isDoubleDecker && (
        <group name="DoubleDeckerUpperDeck" position={[0, 1.32, 0]}>
          {/* Upper Deck Side & Rear Panels */}
          <mesh position={[-1.28, 2.68, 0]} material={bodyMat}>
            <boxGeometry args={[0.04, 0.55, 11.4]} />
          </mesh>
          <mesh position={[1.28, 2.68, 0]} material={bodyMat}>
            <boxGeometry args={[0.04, 0.55, 11.4]} />
          </mesh>
          <mesh position={[0, 2.85, -5.72]} material={bodyMat}>
            <boxGeometry args={[2.56, 1.25, 0.2]} />
          </mesh>
          {/* Upper Deck Panoramic Side Windows & Front Windshield */}
          <mesh position={[-1.27, 3.15, 0.1]} material={glassMat}>
            <boxGeometry args={[0.03, 0.72, 10.6]} />
          </mesh>
          <mesh position={[1.27, 3.15, 0.1]} material={glassMat}>
            <boxGeometry args={[0.03, 0.72, 10.6]} />
          </mesh>
          <mesh position={[0, 3.05, 5.74]} material={glassMat}>
            <boxGeometry args={[2.44, 0.92, 0.05]} />
          </mesh>
          {/* Upper Deck Roof */}
          <mesh position={[0, 3.55, 0]} material={roofMat}>
            <boxGeometry args={[2.58, 0.08, 11.6]} />
          </mesh>
          {/* Upper Deck Interior LED Strip */}
          <mesh position={[0, 3.48, 0]}>
            <boxGeometry args={[0.1, 0.02, 10.2]} />
            <meshBasicMaterial color="#00D4FF" />
          </mesh>
        </group>
      )}

      {/* AUGMENTED REALITY (AR) CAD BOUNDING OVERLAY */}
      <group ref={arOverlayRef} name="AROverlay">
        <mesh position={[0, 1.9, 0]}>
          <boxGeometry args={[2.76, 3.55, 12.15]} />
          <meshBasicMaterial color="#00D4FF" wireframe transparent opacity={0.07} />
        </mesh>
        {/* Corner AR Ground Brackets */}
        {[
          [-1.42, 0.03, 6.08],
          [1.42, 0.03, 6.08],
          [-1.42, 0.03, -6.08],
          [1.42, 0.03, -6.08],
        ].map(([x, y, z], i) => (
          <mesh key={i} position={[x, y, z]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.14, 0.18, 4]} />
            <meshBasicMaterial color="#00D4FF" transparent opacity={0.55} />
          </mesh>
        ))}
      </group>

      {/* 1. CHASSIS FRAME GROUP */}
      <group ref={chassisRef} name="ChassisGroup">
        <mesh position={[-0.48, 0.58, 0]} castShadow>
          <boxGeometry args={[0.1, 0.18, 11.4]} />
          <meshStandardMaterial color="#333842" metalness={0.85} roughness={0.35} />
        </mesh>
        <mesh position={[0.48, 0.58, 0]} castShadow>
          <boxGeometry args={[0.1, 0.18, 11.4]} />
          <meshStandardMaterial color="#333842" metalness={0.85} roughness={0.35} />
        </mesh>
        {[-5.2, -3.6, -2.0, -0.4, 1.2, 2.8, 4.4, 5.4].map((z, i) => (
          <mesh key={i} position={[0, 0.58, z]} castShadow>
            <boxGeometry args={[1.05, 0.12, 0.1]} />
            <meshStandardMaterial color="#3f4652" metalness={0.8} roughness={0.35} />
          </mesh>
        ))}
        {/* Air Tanks */}
        <mesh position={[-0.78, 0.52, -0.6]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.13, 0.13, 0.9, 16]} />
          <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[-0.78, 0.52, 0.6]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.13, 0.13, 0.9, 16]} />
          <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
        </mesh>
      </group>

      {/* 2. POWERTRAIN & REALISTIC WHEELS GROUP */}
      <group ref={powertrainRef} name="PowertrainGroup">
        <mesh position={[0, 0.48, 3.4]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.07, 0.07, 2.2, 12]} />
          <meshStandardMaterial color="#4b5563" metalness={0.85} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.48, -2.9]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.09, 0.09, 2.2, 12]} />
          <meshStandardMaterial color="#4b5563" metalness={0.85} roughness={0.3} />
        </mesh>
        {/* EV Battery Pack (Teal/Cyan) vs Diesel EATS + AdBlue Tank + Exhaust Pipe */}
        <mesh position={[0, 0.55, 0.2]}>
          <boxGeometry args={[1.35, 0.28, 2.2]} />
          <meshStandardMaterial
            color={isDiesel ? '#b45309' : '#0891b2'}
            metalness={0.55}
            roughness={0.35}
          />
        </mesh>
        {isEV && (
          <mesh position={[0, 0.72, 0.2]}>
            <boxGeometry args={[1.1, 0.04, 1.9]} />
            <meshBasicMaterial color="#00D4FF" />
          </mesh>
        )}
        {isDiesel && (
          <group>
            <mesh position={[0.78, 0.54, -0.4]}>
              <boxGeometry args={[0.35, 0.35, 0.55]} />
              <meshStandardMaterial color="#2563eb" roughness={0.4} />
            </mesh>
            <mesh position={[-0.75, 0.42, -3.5]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.04, 0.04, 3.8, 10]} />
              <meshStandardMaterial color="#71717a" metalness={0.9} roughness={0.25} />
            </mesh>
          </group>
        )}
        <mesh position={[0, 0.5, -1.6]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 2.6, 12]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Realistic Multi-Layer Wheels with Hubcaps & Wheel Rings */}
        {[
          [-1.12, 0.48, 3.4],
          [1.12, 0.48, 3.4],
          [-1.08, 0.48, -2.9],
          [1.08, 0.48, -2.9],
        ].map(([x, y, z], idx) => (
          <group
            key={idx}
            ref={(el) => {
              wheelRefs.current[idx] = el;
            }}
            position={[x, y, z]}
          >
            <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.48, 0.48, 0.32, 32]} />
              <meshStandardMaterial color="#16161a" roughness={0.85} metalness={0.15} />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.28, 0.28, 0.34, 24]} />
              <meshStandardMaterial color="#d4d4d8" metalness={0.92} roughness={0.18} />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.11, 0.11, 0.36, 16]} />
              <meshStandardMaterial color="#27272a" metalness={0.85} roughness={0.25} />
            </mesh>
          </group>
        ))}
      </group>

      {/* 3. BODY SKELETON / STRUCTURE LINE */}
      <group ref={structureRef} name="StructureGroup">
        {PILLAR_Z.map((z, i) => (
          <group key={i} position={[0, 0, z]}>
            <mesh position={[-1.26, 1.95, 0]}>
              <boxGeometry args={[0.06, 2.5, 0.06]} />
              <meshStandardMaterial color="#9ca3af" metalness={0.8} roughness={0.3} />
            </mesh>
            <mesh position={[1.26, 1.95, 0]}>
              <boxGeometry args={[0.06, 2.5, 0.06]} />
              <meshStandardMaterial color="#9ca3af" metalness={0.8} roughness={0.3} />
            </mesh>
            <mesh position={[0, 3.22, 0]}>
              <boxGeometry args={[2.56, 0.06, 0.06]} />
              <meshStandardMaterial color="#9ca3af" metalness={0.8} roughness={0.3} />
            </mesh>
          </group>
        ))}
        <mesh position={[-1.26, 3.2, 0]}>
          <boxGeometry args={[0.07, 0.07, 11.6]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[1.26, 3.2, 0]}>
          <boxGeometry args={[0.07, 0.07, 11.6]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.25} />
        </mesh>
      </group>

      {/* 4. EXTERIOR BODY PANELS, FRP DOMES, GRILLE & HVAC ROOF POD */}
      <group ref={exteriorRef} name="ExteriorBodyGroup">
        <mesh position={[-1.29, 1.25, 0]} material={bodyMat} castShadow>
          <boxGeometry args={[0.04, 1.08, 11.6]} />
        </mesh>
        <mesh position={[1.29, 1.25, 0]} material={bodyMat} castShadow>
          <boxGeometry args={[0.04, 1.08, 11.6]} />
        </mesh>
        {/* Rubbing Rails / Skirt Trim */}
        <mesh position={[-1.32, 0.85, 0]}>
          <boxGeometry args={[0.03, 0.08, 11.4]} />
          <meshStandardMaterial color="#18181b" roughness={0.4} />
        </mesh>
        <mesh position={[1.32, 0.85, 0]}>
          <boxGeometry args={[0.03, 0.08, 11.4]} />
          <meshStandardMaterial color="#18181b" roughness={0.4} />
        </mesh>
        {/* Roof Outer Skin + Variant-Specific Roof Pod */}
        <mesh position={[0, 3.28, 0]} material={roofMat}>
          <boxGeometry args={[2.6, 0.08, 11.8]} />
        </mesh>
        {!isDoubleDecker && (
          <mesh position={[0, 3.44, isEV ? 0.2 : -0.8]} material={roofMat}>
            <boxGeometry args={[isEV ? 1.85 : 1.45, isEV ? 0.28 : 0.18, isEV ? 4.4 : 2.6]} />
          </mesh>
        )}
        {/* Front FRP Dome, Aerodynamic Bumper, DRLs & Dark Grille */}
        <mesh position={[0, 1.18, 5.88]} material={bodyMat}>
          <boxGeometry args={[2.58, 1.02, 0.24]} />
        </mesh>
        <mesh position={[0, 0.62, 5.96]}>
          <boxGeometry args={[2.58, 0.24, 0.16]} />
          <meshStandardMaterial color="#18181b" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[0, 1.02, 6.01]}>
          <boxGeometry args={[1.45, 0.42, 0.04]} />
          <meshStandardMaterial color="#111827" metalness={0.6} roughness={0.3} />
        </mesh>
        {/* Wheel Arch Fenders (LH & RH Front/Rear) */}
        {[
          [-1.3, 0.68, 3.4],
          [1.3, 0.68, 3.4],
          [-1.3, 0.68, -2.9],
          [1.3, 0.68, -2.9],
        ].map(([x, y, z], i) => (
          <mesh key={i} position={[x, y, z]}>
            <boxGeometry args={[0.08, 0.46, 1.16]} />
            <meshStandardMaterial color="#111827" roughness={0.6} />
          </mesh>
        ))}
        {/* Front Emblem Strip (Cyan for EV, Amber for Diesel, White for 2-Deck) */}
        <mesh position={[0, 1.38, 6.02]}>
          <boxGeometry args={[0.9, 0.05, 0.03]} />
          <meshStandardMaterial
            color={isDiesel ? '#FFB020' : isDoubleDecker ? '#F5F5F7' : '#00D4FF'}
            emissive={isDiesel ? '#FFB020' : isDoubleDecker ? '#F5F5F7' : '#00D4FF'}
            emissiveIntensity={0.75}
          />
        </mesh>
        {/* Rear FRP Dome & Tail Lamps */}
        <mesh position={[0, 1.98, -5.88]} material={bodyMat} castShadow>
          <boxGeometry args={[2.58, 2.55, 0.24]} />
        </mesh>
        <mesh position={[-1.02, 1.05, -6.01]}>
          <boxGeometry args={[0.32, 0.42, 0.03]} />
          <meshBasicMaterial color="#ef4444" />
        </mesh>
        <mesh position={[1.02, 1.05, -6.01]}>
          <boxGeometry args={[0.32, 0.42, 0.03]} />
          <meshBasicMaterial color="#ef4444" />
        </mesh>
      </group>

      {/* 5. STAGE 1: FLOOR, FEVICOL SP-05, VINYL, ESK WIRING & DESTINATION BOARDS */}
      <group name="Stage1_FloorWireGroup">
        <mesh position={[0, 0.72, 0]} receiveShadow>
          <boxGeometry args={[2.48, 0.04, 11.5]} />
          <meshStandardMaterial color="#785a3c" roughness={0.85} />
        </mesh>
        <mesh ref={fevicolSweepRef} position={[0, 0.76, 0]} visible={false}>
          <boxGeometry args={[2.3, 0.03, 0.45]} />
          <meshBasicMaterial color="#FFB020" transparent opacity={0.7} />
        </mesh>
        <mesh ref={vinylRollRef} position={[0, 0.745, 0]} receiveShadow>
          <boxGeometry args={[2.44, 0.015, 11.4]} />
          <meshStandardMaterial color="#1f242d" roughness={0.7} />
        </mesh>
        <group ref={harnessRef}>
          <mesh position={[-1.08, 3.16, 0]}>
            <boxGeometry args={[0.04, 0.04, 11.0]} />
            <meshBasicMaterial color="#00D4FF" />
          </mesh>
          <mesh position={[1.08, 3.16, 0]}>
            <boxGeometry args={[0.04, 0.04, 11.0]} />
            <meshBasicMaterial color="#00D4FF" />
          </mesh>
        </group>
        <group ref={destBoardsRef}>
          <mesh position={[0, 3.05, 5.82]}>
            <boxGeometry args={[1.6, 0.22, 0.05]} />
            <meshBasicMaterial color="#FFB020" />
          </mesh>
          <mesh position={[1.31, 2.95, 2.8]}>
            <boxGeometry args={[0.03, 0.2, 1.1]} />
            <meshBasicMaterial color="#FFB020" />
          </mesh>
        </group>
      </group>

      {/* 6. STAGE 2: WINDOW GLASS, 7MM SIKAFLEX BEADS & 40MM FR NVH INSULATION */}
      <group name="Stage2_GlazingGroup">
        <group ref={windowBeadsRef} visible={false}>
          {WINDOW_Z.map((z, i) => (
            <group key={i} position={[0, 2.42, z]}>
              <mesh position={[-1.29, 0, 0]}>
                <boxGeometry args={[0.02, 1.12, 1.12]} />
                <meshBasicMaterial color="#00D4FF" wireframe />
              </mesh>
              <mesh position={[1.29, 0, 0]}>
                <boxGeometry args={[0.02, 1.12, 1.12]} />
                <meshBasicMaterial color="#00D4FF" wireframe />
              </mesh>
            </group>
          ))}
        </group>
        <group ref={sideWindowsLRef}>
          {WINDOW_Z.map((z, i) => (
            <mesh key={i} position={[-1.28, 2.42, z]} material={glassMat}>
              <boxGeometry args={[0.03, 1.08, 1.1]} />
            </mesh>
          ))}
        </group>
        <group ref={sideWindowsRRef}>
          {WINDOW_Z.map((z, i) => (
            <mesh key={i} position={[1.28, 2.42, z]} material={glassMat}>
              <boxGeometry args={[0.03, 1.08, 1.1]} />
            </mesh>
          ))}
        </group>
        <group ref={nvhBattsRef}>
          {[-4.0, -1.5, 1.0, 3.5].map((z, i) => (
            <mesh key={i} position={[0, 3.21, z]}>
              <boxGeometry args={[2.1, 0.04, 1.8]} />
              <meshStandardMaterial color="#ca8a04" roughness={0.9} />
            </mesh>
          ))}
        </group>
      </group>

      {/* 7. STAGE 3: ABS INTERIOR PANELS, DOMES & ORVMs */}
      <group name="Stage3_InteriorGroup">
        <group ref={absPanelsRef}>
          <mesh position={[0, 3.17, 0]}>
            <boxGeometry args={[2.32, 0.03, 11.2]} />
            <meshStandardMaterial color="#d1d5db" roughness={0.45} />
          </mesh>
        </group>
        <group ref={orvmGroupRef}>
          <mesh position={[-1.48, 2.15, 5.7]}>
            <boxGeometry args={[0.14, 0.38, 0.16]} />
            <meshStandardMaterial color="#18181b" metalness={0.4} roughness={0.3} />
          </mesh>
          <mesh position={[1.48, 2.15, 5.7]}>
            <boxGeometry args={[0.14, 0.38, 0.16]} />
            <meshStandardMaterial color="#18181b" metalness={0.4} roughness={0.3} />
          </mesh>
        </group>
      </group>

      {/* 8. STAGE 4: DOORS & EMERGENCY ACCESSORIES */}
      <group name="Stage4_DoorsGroup">
        <group ref={driverDoorRef} position={[-1.28, 1.75, 4.9]}>
          <mesh position={[0, 0, -0.42]} material={glassMat}>
            <boxGeometry args={[0.05, 1.95, 0.84]} />
          </mesh>
        </group>
        <group ref={passDoorRef} position={[1.28, 1.75, 4.9]}>
          <mesh position={[0, 0, -0.45]} material={glassMat}>
            <boxGeometry args={[0.05, 2.1, 0.9]} />
          </mesh>
        </group>
        <group ref={emergDoorRef} position={[-1.28, 1.8, -4.6]}>
          <mesh position={[0, 0, -0.4]} material={glassMat}>
            <boxGeometry args={[0.05, 1.9, 0.8]} />
          </mesh>
        </group>
        <group ref={safetyEquipRef}>
          <mesh position={[0.9, 1.05, 5.3]}>
            <cylinderGeometry args={[0.08, 0.08, 0.45, 12]} />
            <meshStandardMaterial color="#dc2626" roughness={0.3} />
          </mesh>
        </group>
      </group>

      {/* 9. STAGE 5: HATRACKS, DASHBOARD & PARTITIONS */}
      <group name="Stage5_CabinModGroup">
        <group ref={hatracksRef}>
          <mesh position={[-0.9, 2.68, -0.3]}>
            <boxGeometry args={[0.48, 0.05, 8.6]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.6} roughness={0.35} />
          </mesh>
          <mesh position={[0.9, 2.68, -0.3]}>
            <boxGeometry args={[0.48, 0.05, 8.6]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.6} roughness={0.35} />
          </mesh>
        </group>
        <group ref={dashRef}>
          <mesh position={[-0.5, 1.28, 5.35]}>
            <boxGeometry args={[1.3, 0.55, 0.65]} />
            <meshStandardMaterial color="#1f2937" roughness={0.5} />
          </mesh>
          <mesh position={[-0.68, 1.55, 5.05]} rotation={[0.5, 0, 0]}>
            <torusGeometry args={[0.22, 0.025, 10, 24]} />
            <meshStandardMaterial color="#111827" roughness={0.4} />
          </mesh>
        </group>
      </group>

      {/* 10. STAGE 6: ROOF HATCH, WINDSHIELDS & INTERIOR LEDs */}
      <group name="Stage6_RoofGlassGroup">
        <group ref={roofHatchRef}>
          <mesh position={[0, 3.34, 0.6]}>
            <boxGeometry args={[0.95, 0.07, 0.95]} />
            <meshStandardMaterial color="#e5e7eb" roughness={0.3} />
          </mesh>
        </group>
        <group ref={windshieldsRef}>
          <mesh position={[0, 2.35, 5.84]} material={glassMat}>
            <boxGeometry args={[2.46, 1.48, 0.05]} />
          </mesh>
          <mesh position={[0, 2.45, -5.82]} material={glassMat}>
            <boxGeometry args={[2.2, 0.95, 0.05]} />
          </mesh>
        </group>
        <group ref={interiorLedsRef}>
          <mesh position={[0, 3.14, 0]}>
            <boxGeometry args={[0.12, 0.02, 10.4]} />
            <meshBasicMaterial color="#F5F5F7" />
          </mesh>
        </group>
      </group>

      {/* 11. STAGE 7: SEATING (ROW-BY-ROW DROP), WHEELCHAIR LIFTER & DIMENSION LINES */}
      <group name="Stage7_SeatingGroup">
        <group ref={seatsGroupRef}>
          {SEAT_ROWS_Z.map((z, idx) => (
            <group key={idx} position={[0, 0, z]}>
              <mesh position={[-0.75, 1.02, 0]}>
                <boxGeometry args={[0.85, 0.12, 0.45]} />
                <meshStandardMaterial color="#1e3a8a" roughness={0.65} />
              </mesh>
              <mesh position={[-0.75, 1.38, -0.18]}>
                <boxGeometry args={[0.85, 0.68, 0.1]} />
                <meshStandardMaterial color="#1e3a8a" roughness={0.65} />
              </mesh>
              <mesh position={[0.75, 1.02, 0]}>
                <boxGeometry args={[0.85, 0.12, 0.45]} />
                <meshStandardMaterial color="#1e3a8a" roughness={0.65} />
              </mesh>
              <mesh position={[0.75, 1.38, -0.18]}>
                <boxGeometry args={[0.85, 0.68, 0.1]} />
                <meshStandardMaterial color="#1e3a8a" roughness={0.65} />
              </mesh>
            </group>
          ))}
        </group>
        <group ref={driverSeatRef} position={[-0.68, 1.15, 4.55]}>
          <mesh>
            <boxGeometry args={[0.5, 0.14, 0.5]} />
            <meshStandardMaterial color="#111827" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.4, -0.2]}>
            <boxGeometry args={[0.48, 0.72, 0.1]} />
            <meshStandardMaterial color="#111827" roughness={0.6} />
          </mesh>
        </group>
        <group ref={wheelchairLiftRef} position={[1.15, 0.76, 4.2]}>
          <mesh>
            <boxGeometry args={[0.9, 0.06, 1.1]} />
            <meshStandardMaterial color="#FFB020" metalness={0.6} roughness={0.35} />
          </mesh>
        </group>
        <group ref={dimLinesRef} visible={false}>
          <mesh position={[0, 0.78, 0.5]}>
            <boxGeometry args={[0.35, 0.02, 7.5]} />
            <meshBasicMaterial color="#10B981" transparent opacity={0.55} />
          </mesh>
        </group>
      </group>

      {/* 12. STAGE 8 & 9: WIPERS, FRONT BEZEL, HEADLAMP BEAMS & SHOWER TEST */}
      <group name="Stage8_9_FinalGroup">
        <group ref={wiperLRef} position={[-0.55, 1.62, 5.9]}>
          <mesh position={[0.25, 0.35, 0]} rotation={[0, 0, -0.55]}>
            <boxGeometry args={[0.03, 0.8, 0.03]} />
            <meshStandardMaterial color="#09090b" />
          </mesh>
        </group>
        <group ref={wiperRRef} position={[0.55, 1.62, 5.9]}>
          <mesh position={[-0.25, 0.35, 0]} rotation={[0, 0, 0.55]}>
            <boxGeometry args={[0.03, 0.8, 0.03]} />
            <meshStandardMaterial color="#09090b" />
          </mesh>
        </group>
        <group ref={frontBezelRef}>
          <mesh position={[-0.95, 1.05, 5.99]}>
            <boxGeometry args={[0.38, 0.2, 0.04]} />
            <meshBasicMaterial color="#F5F5F7" />
          </mesh>
          <mesh position={[0.95, 1.05, 5.99]}>
            <boxGeometry args={[0.38, 0.2, 0.04]} />
            <meshBasicMaterial color="#F5F5F7" />
          </mesh>
        </group>
        <group ref={headBeamsRef} visible={false}>
          <mesh position={[-0.95, 0.95, 7.9]} rotation={[Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.65, 3.8, 16, 1, true]} />
            <meshBasicMaterial color="#00D4FF" transparent opacity={0.14} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
          <mesh position={[0.95, 0.95, 7.9]} rotation={[Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.65, 3.8, 16, 1, true]} />
            <meshBasicMaterial color="#00D4FF" transparent opacity={0.14} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
        </group>
        <points ref={showerRef} geometry={showerGeo} visible={false}>
          <pointsMaterial color="#00D4FF" size={0.055} transparent opacity={0.65} />
        </points>
      </group>
    </group>
  );
}
