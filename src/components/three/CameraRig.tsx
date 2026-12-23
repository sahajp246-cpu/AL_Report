import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { sceneState } from '../../store/useSceneStore';

interface CameraPreset {
  pos: [number, number, number];
  target: [number, number, number];
}

const CAMERA_PRESETS: Record<string, CameraPreset> = {
  hero: { pos: [10.6, 3.6, 11.0], target: [0, 1.55, 0] },
  about: { pos: [11.2, 4.2, 9.4], target: [0, 1.5, 0] },
  learnings: { pos: [-10.4, 3.5, 9.6], target: [0, 1.55, 0] },

  // Trim Line Stages 1-9
  'trim-1': { pos: [0.3, 12.0, 0.8], target: [0, 0.9, 0] }, // Bird's-Eye Top-Down Cutaway
  'trim-2': { pos: [10.2, 2.4, 4.8], target: [0, 1.8, 0] }, // Side 3/4 Elevation
  'trim-3': { pos: [0.0, 2.2, -3.4], target: [0, 2.2, 3.5] }, // Interior Cabin Walkthrough
  'trim-4': { pos: [7.4, 2.1, 7.6], target: [0.3, 1.6, 2.4] }, // Front-Side Quarter View
  'trim-5': { pos: [0.0, 2.15, 1.0], target: [0, 1.85, 5.2] }, // Interior Front-Facing View
  'trim-6': { pos: [5.4, 5.6, 8.8], target: [0, 2.2, 2.0] }, // High Front-Top Angle
  'trim-7': { pos: [6.8, 5.8, 2.6], target: [0, 1.35, 0] }, // Elevated Isometric Cutaway
  'trim-8': { pos: [2.6, 0.85, 9.6], target: [0, 0.95, 2.5] }, // Low Front -> Under-Pit
  'trim-9': { pos: [9.8, 3.2, 10.0], target: [0, 1.6, 0.5] }, // Hero 360 Inspection

  // Other Departments (Shop 1 -> Shop 2 -> Shop 3)
  'shop1-machine': { pos: [9.2, 5.2, 8.2], target: [0, 0.8, 0] },
  'shop1-frame': { pos: [8.8, 4.0, 7.8], target: [0, 0.7, 0] },
  'shop1-structure': { pos: [9.8, 3.5, 8.6], target: [0, 1.6, 0] },
  'shop1-panel': { pos: [10.0, 3.1, 8.8], target: [0, 1.6, 0] },
  'shop2-chassis': { pos: [-9.2, 3.3, 8.0], target: [0, 0.85, 0] },
  'shop2-paint': { pos: [10.4, 3.5, 9.2], target: [0, 1.7, 0] },
  'shop2-trim': { pos: [7.6, 4.4, 5.4], target: [0, 1.55, 0] },
  'shop3-vts': { pos: [7.0, 2.3, 10.2], target: [0, 1.1, 1.2] },
};

export function CameraRig() {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera, size } = useThree();
  const desiredPos = useRef(new THREE.Vector3(10.6, 3.6, 11.0));
  const desiredTarget = useRef(new THREE.Vector3(0, 1.55, 0));

  useFrame((state, delta) => {
    const { activeStage, stageProgress, freeOrbit } = sceneState.current;
    if (freeOrbit) {
      controlsRef.current?.update();
      return;
    }

    const preset = CAMERA_PRESETS[activeStage] ?? CAMERA_PRESETS.hero;
    // Slightly pull back on narrow mobile portrait screens so full 12m bus fits cleanly
    const mobileScale = size.width < 768 ? 1.28 : 1.0;

    if (activeStage === 'hero') {
      const t = state.clock.elapsedTime * 0.11; // Slow, cinematic orbit
      desiredPos.current.set(Math.sin(t) * 11.8 * mobileScale, 3.6, Math.cos(t) * 11.8 * mobileScale);
      desiredTarget.current.set(0, 1.55, 0);
    } else if (activeStage === 'trim-8') {
      const dip = THREE.MathUtils.smoothstep(stageProgress, 0.4, 0.95);
      desiredPos.current.set(
        THREE.MathUtils.lerp(2.6, 0.45, dip) * mobileScale,
        THREE.MathUtils.lerp(1.05, 0.28, dip),
        THREE.MathUtils.lerp(9.6, 6.2, dip) * mobileScale
      );
      desiredTarget.current.set(0, THREE.MathUtils.lerp(1.1, 0.45, dip), THREE.MathUtils.lerp(3.5, 0, dip));
    } else if (activeStage === 'trim-9') {
      const angle = state.clock.elapsedTime * 0.15; // Slow inspection orbit
      desiredPos.current.set(Math.sin(angle) * 11.0 * mobileScale, 3.2, Math.cos(angle) * 11.0 * mobileScale);
      desiredTarget.current.set(0, 1.55, 0);
    } else {
      desiredPos.current.set(preset.pos[0] * mobileScale, preset.pos[1], preset.pos[2] * mobileScale);
      desiredTarget.current.set(...preset.target);
    }

    // Slower, ultra-smooth cinematic damping so camera glides visibly
    const damp = 1 - Math.exp(-1.55 * Math.min(delta, 0.1));
    camera.position.lerp(desiredPos.current, damp);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(desiredTarget.current, damp);
      controlsRef.current.update();
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.05}
      enableZoom={sceneState.current.freeOrbit}
      enablePan={false}
      minDistance={3}
      maxDistance={26}
      maxPolarAngle={Math.PI / 2 - 0.02}
    />
  );
}
