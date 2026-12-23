export type DomainId = 'hero' | 'about' | 'trim' | 'learnings' | 'plant';
export type BusVariant = 'EV' | 'Diesel' | 'DoubleDecker';

export interface SceneState {
  activeDomain: DomainId;
  activeStage: string;
  stageProgress: number; // 0.0 -> 1.0 within active stage
  stageEnteredAt: number; // performance.now() timestamp for guaranteed 0->1 play
  xrayOverride: boolean | null; // null = auto per stage
  freeOrbit: boolean;
  variant: BusVariant;
  autoTour: boolean;
}

export const STAGE_ANIM_DURATION_MS = 2400;

export const sceneState: { current: SceneState } = {
  current: {
    activeDomain: 'hero',
    activeStage: 'hero',
    stageProgress: 1,
    stageEnteredAt: 0,
    xrayOverride: null,
    freeOrbit: false,
    variant: 'EV',
    autoTour: false,
  },
};

type Listener = () => void;
const listeners = new Set<Listener>();

export function subscribeSceneUI(fn: Listener): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function setSceneStage(domain: DomainId, stage: string, progress = 1) {
  const prevStage = sceneState.current.activeStage;
  const prevDomain = sceneState.current.activeDomain;
  sceneState.current.activeDomain = domain;
  sceneState.current.activeStage = stage;
  sceneState.current.stageProgress = progress;
  if (prevStage !== stage) {
    sceneState.current.stageEnteredAt = performance.now();
  }
  if (prevStage !== stage || prevDomain !== domain) {
    listeners.forEach((fn) => fn());
  }
}

export function setSceneProgress(progress: number) {
  sceneState.current.stageProgress = progress;
}

export function setXrayOverride(val: boolean | null) {
  sceneState.current.xrayOverride = val;
  listeners.forEach((fn) => fn());
}

export function setFreeOrbit(val: boolean) {
  sceneState.current.freeOrbit = val;
  listeners.forEach((fn) => fn());
}

export function setBusVariant(val: BusVariant) {
  sceneState.current.variant = val;
  listeners.forEach((fn) => fn());
}

export function setAutoTour(val: boolean) {
  sceneState.current.autoTour = val;
  listeners.forEach((fn) => fn());
}
