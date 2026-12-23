import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { STAGE_ANIM_DURATION_MS, sceneState } from '../../store/useSceneStore';

export function ConveyorEnv() {
  const paintRobotL = useRef<THREE.Group>(null);
  const paintRobotR = useRef<THREE.Group>(null);
  const armLUpper = useRef<THREE.Group>(null);
  const armRUpper = useRef<THREE.Group>(null);
  const armLFore = useRef<THREE.Group>(null);
  const armRFore = useRef<THREE.Group>(null);
  const sprayConeL = useRef<THREE.Mesh>(null);
  const sprayConeR = useRef<THREE.Mesh>(null);

  const laserCutterRef = useRef<THREE.Group>(null);
  const headTargetWallRef = useRef<THREE.Mesh>(null);
  const vtsRollerF = useRef<THREE.Mesh>(null);
  const vtsRollerR = useRef<THREE.Mesh>(null);
  const scanBeam = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const { activeStage, stageEnteredAt } = sceneState.current;
    const elapsed = Math.max(0, performance.now() - stageEnteredAt);
    const p = Math.min(1, elapsed / STAGE_ANIM_DURATION_MS);

    // 1. Two Articulated Robotic Spray Arms (Shop 2 Paint Line)
    const isPaint = activeStage === 'shop2-paint';
    if (paintRobotL.current && paintRobotR.current) {
      paintRobotL.current.visible = isPaint;
      paintRobotR.current.visible = isPaint;
      if (isPaint) {
        // Glide slowly front-to-back along the bus during spray phase (0 -> 0.72), then park for oven
        const zSweep = p < 0.75 ? THREE.MathUtils.lerp(5.2, -5.2, p / 0.75) : -5.2;
        paintRobotL.current.position.z = zSweep;
        paintRobotR.current.position.z = zSweep;

        const wave = Math.sin(t * 2.6);
        if (armLUpper.current && armRUpper.current) {
          armLUpper.current.rotation.z = -0.35 + wave * 0.18;
          armRUpper.current.rotation.z = 0.35 - wave * 0.18;
        }
        if (armLFore.current && armRFore.current) {
          armLFore.current.rotation.z = 0.75 - wave * 0.25;
          armRFore.current.rotation.z = -0.75 + wave * 0.25;
        }
        if (sprayConeL.current && sprayConeR.current) {
          const spraying = p < 0.74;
          sprayConeL.current.visible = spraying;
          sprayConeR.current.visible = spraying;
          const pulse = 0.88 + Math.sin(t * 14) * 0.12;
          sprayConeL.current.scale.set(pulse, 1, pulse);
          sprayConeR.current.scale.set(pulse, 1, pulse);
        }
      }
    }

    // 2. CNC Fibre-Laser Cutting Head (Shop 1 Machine Shop)
    if (laserCutterRef.current) {
      const isMachine = activeStage === 'shop1-machine';
      laserCutterRef.current.visible = isMachine;
      if (isMachine) {
        laserCutterRef.current.position.x = Math.sin(t * 1.8) * 1.1;
        laserCutterRef.current.position.z = Math.cos(t * 1.1) * 3.8;
      }
    }

    // 3. Headlamp Alignment Target Wall (Trim Stage 8)
    if (headTargetWallRef.current) {
      headTargetWallRef.current.visible = activeStage === 'trim-8';
    }

    // 4. VTS MBT Rollers & Green PDI Scan Gate (Shop 3 VTS)
    if (vtsRollerF.current && vtsRollerR.current && scanBeam.current) {
      const isVts = activeStage === 'shop3-vts';
      vtsRollerF.current.visible = isVts;
      vtsRollerR.current.visible = isVts;
      scanBeam.current.visible = isVts;
      if (isVts) {
        vtsRollerF.current.rotation.x += delta * 7;
        vtsRollerR.current.rotation.x += delta * 7;
        scanBeam.current.position.z = Math.sin(t * 0.85) * 5.8;
      }
    }
  });

  return (
    <group name="ConveyorEnvironment">
      {/* Subtle CAD Floor Grid */}
      <gridHelper args={[44, 44, '#1f2937', '#14161b']} position={[0, -0.01, 0]} />

      {/* Conveyor Floor Rails */}
      <mesh position={[-1.05, 0.02, 0]}>
        <boxGeometry args={[0.16, 0.04, 18]} />
        <meshStandardMaterial color="#27272a" metalness={0.8} roughness={0.35} />
      </mesh>
      <mesh position={[1.05, 0.02, 0]}>
        <boxGeometry args={[0.16, 0.04, 18]} />
        <meshStandardMaterial color="#27272a" metalness={0.8} roughness={0.35} />
      </mesh>

      {/* Under-Pit Inspection Bay */}
      <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.4, 13.5]} />
        <meshStandardMaterial color="#090a0d" roughness={0.95} />
      </mesh>
      <mesh position={[-0.74, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.05, 13.5]} />
        <meshBasicMaterial color="#FFB020" transparent opacity={0.55} />
      </mesh>
      <mesh position={[0.74, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.05, 13.5]} />
        <meshBasicMaterial color="#FFB020" transparent opacity={0.55} />
      </mesh>

      {/* ARTICULATED ROBOTIC PAINT ARM — LEFT */}
      <group ref={paintRobotL} position={[-2.65, 0, 0]} visible={false}>
        <mesh position={[0, 0.35, 0]}>
          <cylinderGeometry args={[0.26, 0.34, 0.7, 16]} />
          <meshStandardMaterial color="#18181b" metalness={0.7} roughness={0.3} />
        </mesh>
        <group ref={armLUpper} position={[0, 0.7, 0]}>
          <mesh position={[0, 0.75, 0]}>
            <boxGeometry args={[0.18, 1.5, 0.18]} />
            <meshStandardMaterial color="#FFB020" metalness={0.55} roughness={0.3} />
          </mesh>
          <group ref={armLFore} position={[0, 1.45, 0]}>
            <mesh position={[0.45, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <boxGeometry args={[0.14, 0.95, 0.14]} />
              <meshStandardMaterial color="#e4e4e7" metalness={0.7} roughness={0.25} />
            </mesh>
            {/* Spray Gun + Atomised Paint Mist Cone */}
            <mesh ref={sprayConeL} position={[1.35, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <coneGeometry args={[0.48, 1.15, 20, 1, true]} />
              <meshBasicMaterial color="#00D4FF" transparent opacity={0.26} side={THREE.DoubleSide} depthWrite={false} />
            </mesh>
          </group>
        </group>
      </group>

      {/* ARTICULATED ROBOTIC PAINT ARM — RIGHT */}
      <group ref={paintRobotR} position={[2.65, 0, 0]} visible={false}>
        <mesh position={[0, 0.35, 0]}>
          <cylinderGeometry args={[0.26, 0.34, 0.7, 16]} />
          <meshStandardMaterial color="#18181b" metalness={0.7} roughness={0.3} />
        </mesh>
        <group ref={armRUpper} position={[0, 0.7, 0]}>
          <mesh position={[0, 0.75, 0]}>
            <boxGeometry args={[0.18, 1.5, 0.18]} />
            <meshStandardMaterial color="#FFB020" metalness={0.55} roughness={0.3} />
          </mesh>
          <group ref={armRFore} position={[0, 1.45, 0]}>
            <mesh position={[-0.45, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <boxGeometry args={[0.14, 0.95, 0.14]} />
              <meshStandardMaterial color="#e4e4e7" metalness={0.7} roughness={0.25} />
            </mesh>
            <mesh ref={sprayConeR} position={[-1.35, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
              <coneGeometry args={[0.48, 1.15, 20, 1, true]} />
              <meshBasicMaterial color="#00D4FF" transparent opacity={0.26} side={THREE.DoubleSide} depthWrite={false} />
            </mesh>
          </group>
        </group>
      </group>

      {/* CNC FIBRE-LASER CUTTER (Shop 1 Machine Shop) */}
      <group ref={laserCutterRef} position={[0, 1.8, 0]} visible={false}>
        <mesh>
          <boxGeometry args={[0.28, 0.45, 0.28]} />
          <meshStandardMaterial color="#FFB020" metalness={0.7} roughness={0.25} />
        </mesh>
        <mesh position={[0, -0.9, 0]}>
          <cylinderGeometry args={[0.015, 0.04, 1.8, 8]} />
          <meshBasicMaterial color="#00D4FF" transparent opacity={0.85} />
        </mesh>
      </group>

      {/* HEADLAMP ALIGNMENT TARGET WALL (Trim Stage 8) */}
      <mesh ref={headTargetWallRef} position={[0, 1.35, 9.6]} visible={false}>
        <planeGeometry args={[3.4, 2.0]} />
        <meshBasicMaterial color="#00D4FF" wireframe transparent opacity={0.4} />
      </mesh>

      {/* VTS MBT Brake Rollers & Green PDI Scan Gate */}
      <mesh ref={vtsRollerF} position={[0, 0.05, 3.4]} rotation={[0, 0, Math.PI / 2]} visible={false}>
        <cylinderGeometry args={[0.12, 0.12, 2.5, 16]} />
        <meshStandardMaterial color="#00D4FF" metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh ref={vtsRollerR} position={[0, 0.05, -2.9]} rotation={[0, 0, Math.PI / 2]} visible={false}>
        <cylinderGeometry args={[0.12, 0.12, 2.5, 16]} />
        <meshStandardMaterial color="#00D4FF" metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh ref={scanBeam} position={[0, 1.85, 0]} visible={false}>
        <boxGeometry args={[3.1, 3.7, 0.04]} />
        <meshBasicMaterial color="#10B981" transparent opacity={0.18} depthWrite={false} />
      </mesh>
    </group>
  );
}
