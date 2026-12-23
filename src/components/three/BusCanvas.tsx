import { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Eye, Orbit, Pause, Play } from 'lucide-react';
import { BusModel } from './BusModel';
import { ConveyorEnv } from './ConveyorEnv';
import { CameraRig } from './CameraRig';
import {
  BusVariant,
  sceneState,
  setAutoTour,
  setBusVariant,
  setFreeOrbit,
  setSceneStage,
  setXrayOverride,
  subscribeSceneUI,
} from '../../store/useSceneStore';

const TOUR_STAGES = [
  'trim-1',
  'trim-2',
  'trim-3',
  'trim-4',
  'trim-5',
  'trim-6',
  'trim-7',
  'trim-8',
  'trim-9',
];

export function BusCanvas({ compact = false }: { compact?: boolean }) {
  const [hud, setHud] = useState({
    stage: sceneState.current.activeStage,
    xray: sceneState.current.xrayOverride,
    orbit: sceneState.current.freeOrbit,
    variant: sceneState.current.variant,
    autoTour: sceneState.current.autoTour,
  });

  useEffect(() => {
    return subscribeSceneUI(() => {
      setHud({
        stage: sceneState.current.activeStage,
        xray: sceneState.current.xrayOverride,
        orbit: sceneState.current.freeOrbit,
        variant: sceneState.current.variant,
        autoTour: sceneState.current.autoTour,
      });
    });
  }, []);

  // Hands-free Auto-Tour cycling smoothly every 4.2s
  useEffect(() => {
    if (!hud.autoTour) return;
    let idx = Math.max(0, TOUR_STAGES.indexOf(sceneState.current.activeStage));
    const timer = setInterval(() => {
      idx = (idx + 1) % TOUR_STAGES.length;
      setSceneStage('trim', TOUR_STAGES[idx], 0.8);
    }, 4200);
    return () => clearInterval(timer);
  }, [hud.autoTour]);

  const variants: { id: BusVariant; label: string }[] = [
    { id: 'EV', label: 'EV' },
    { id: 'Diesel', label: 'Diesel' },
    { id: 'DoubleDecker', label: '2-Deck' },
  ];

  return (
    <div className="relative h-full w-full">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [10.6, 3.6, 11.0], fov: 42, near: 0.1, far: 100 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#0A0A0B']} />
        <fog attach="fog" args={['#0A0A0B', 20, 46]} />

        <ambientLight intensity={0.6} />
        <hemisphereLight args={['#e2e8f0', '#09090b', 0.45]} />
        <directionalLight position={[10, 14, 10]} intensity={1.35} />
        <directionalLight position={[-10, 8, -8]} intensity={0.55} color="#00D4FF" />
        <pointLight position={[0, 3.0, 0]} intensity={0.4} color="#F5F5F7" />

        <ConveyorEnv />
        <BusModel />
        <CameraRig />
      </Canvas>

      {/* Compact AR Digital Twin HUD */}
      {!compact && (
      <div className="pointer-events-auto absolute bottom-3 right-3 z-30 flex flex-wrap items-center justify-end gap-1.5 max-w-[92vw]">
        {/* Variant Switcher */}
        <div className="flex rounded border border-white/15 bg-black/80 p-0.5 font-mono text-[10px]">
          {variants.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setBusVariant(v.id)}
              className={`rounded px-2 py-0.5 transition ${
                hud.variant === v.id
                  ? 'bg-[#00D4FF]/25 text-[#00D4FF] font-bold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setAutoTour(!hud.autoTour)}
          title="Play / Pause Hands-Free 3D Conveyor Tour"
          className={`flex items-center gap-1 rounded border px-2 py-1 font-mono text-[10px] transition ${
            hud.autoTour
              ? 'border-[#10B981] bg-[#10B981]/20 text-[#10B981]'
              : 'border-white/15 bg-black/80 text-zinc-300 hover:border-white/40'
          }`}
        >
          {hud.autoTour ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
          <span>{hud.autoTour ? 'Pause' : 'Tour'}</span>
        </button>

        <button
          type="button"
          onClick={() => setXrayOverride(hud.xray === true ? null : true)}
          title="Toggle X-Ray Cutaway"
          className={`flex items-center gap-1 rounded border px-2 py-1 font-mono text-[10px] transition ${
            hud.xray === true
              ? 'border-[#00D4FF] bg-[#00D4FF]/20 text-[#00D4FF]'
              : 'border-white/15 bg-black/80 text-zinc-300 hover:border-white/40'
          }`}
        >
          <Eye className="h-3 w-3" />
          <span>X-Ray</span>
        </button>

        <button
          type="button"
          onClick={() => setFreeOrbit(!hud.orbit)}
          title="Toggle Free 3D Orbit"
          className={`flex items-center gap-1 rounded border px-2 py-1 font-mono text-[10px] transition ${
            hud.orbit
              ? 'border-[#FFB020] bg-[#FFB020]/20 text-[#FFB020]'
              : 'border-white/15 bg-black/80 text-zinc-300 hover:border-white/40'
          }`}
        >
          <Orbit className="h-3 w-3" />
          <span>{hud.orbit ? 'Orbit' : 'Auto'}</span>
        </button>
      </div>
      )}
    </div>
  );
}
