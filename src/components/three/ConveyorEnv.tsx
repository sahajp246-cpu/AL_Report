import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { sceneState } from '../../store/useSceneStore';

export function ConveyorEnv() {
  const paintArmL = useRef<THREE.Group>(null);
  const paintArmR = useRef<THREE.Group>(null);
  const vtsRollerF = useRef<THREE.Mesh>(null);
  const vtsRollerR = useRef<THREE.Mesh>(null);
  const scanBeam = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const { activeStage } = sceneState.current;

    // Robotic Paint Booth arms sweep along Z during paint-line
    if (paintArmL.current && paintArmR.current) {
      const isPaint = activeStage === 'paint-line';
      paintArmL.current.visible = isPaint;
      paintArmR.current.visible = isPaint;
      if (isPaint) {
        const sweepZ = Math.sin(t * 1.4) * 4.8;
        const sweepY = 1.6 + Math.cos(t * 2.8) * 0.7;
        paintArmL.current.position.set(-2.05, sweepY, sweepZ);
        paintArmR.current.position.set(2.05, sweepY, sweepZ);
      }
    }

    // VTS MBT Rollers & PDI Green Scan Beam
    if (vtsRollerF.current && vtsRollerR.current && scanBeam.current) {
      const isVts = activeStage === 'vts-shop';
      vtsRollerF.current.visible = isVts;
      vtsRollerR.current.visible = isVts;
      scanBeam.current.visible = isVts;
      if (isVts) {
        vtsRollerF.current.rotation.x += delta * 10;
        vtsRollerR.current.rotation.x += delta * 10;
        scanBeam.current.position.z = Math.sin(t * 1.1) * 5.8;
      }
    }
  });

  return (
    <group name="ConveyorEnvironment">
      {/* Subtle CAD Floor Grid */}
      <gridHelper args={[44, 44, '#1f2937', '#14161b']} position={[0, -0.01, 0]} />

      {/* Conveyor Floor Rails (Left & Right) */}
      <mesh position={[-1.05, 0.02, 0]} receiveShadow>
        <boxGeometry args={[0.16, 0.04, 18]} />
        <meshStandardMaterial color="#27272a" metalness={0.8} roughness={0.35} />
      </mesh>
      <mesh position={[1.05, 0.02, 0]} receiveShadow>
        <boxGeometry args={[0.16, 0.04, 18]} />
        <meshStandardMaterial color="#27272a" metalness={0.8} roughness={0.35} />
      </mesh>

      {/* Under-Pit Inspection Bay Recess */}
      <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[1.4, 13.5]} />
        <meshStandardMaterial color="#090a0d" roughness={0.95} />
      </mesh>
      {/* Pit Safety Perimeter Strip (Amber) */}
      <mesh position={[-0.74, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.05, 13.5]} />
        <meshBasicMaterial color="#FFB020" transparent opacity={0.55} />
      </mesh>
      <mesh position={[0.74, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.05, 13.5]} />
        <meshBasicMaterial color="#FFB020" transparent opacity={0.55} />
      </mesh>

      {/* Robotic Paint Booth Arms (Shop 2 Paint Line) */}
      <group ref={paintArmL} visible={false}>
        <mesh>
          <boxGeometry args={[0.18, 0.18, 0.6]} />
          <meshStandardMaterial color="#FFB020" metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh position={[0.45, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <coneGeometry args={[0.25, 0.85, 12, 1, true]} />
          <meshBasicMaterial color="#00D4FF" transparent opacity={0.22} side={THREE.DoubleSide} />
        </mesh>
      </group>
      <group ref={paintArmR} visible={false}>
        <mesh>
          <boxGeometry args={[0.18, 0.18, 0.6]} />
          <meshStandardMaterial color="#FFB020" metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh position={[-0.45, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.25, 0.85, 12, 1, true]} />
          <meshBasicMaterial color="#00D4FF" transparent opacity={0.22} side={THREE.DoubleSide} />
        </mesh>
      </group>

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
        <meshBasicMaterial color="#10B981" transparent opacity={0.16} depthWrite={false} />
      </mesh>
    </group>
  );
}
