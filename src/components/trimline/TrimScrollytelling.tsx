import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckSquare, ChevronDown, ChevronUp, ClipboardCheck, Layers, ShieldCheck } from 'lucide-react';
import { DOWNSTREAM_GATES, QUICK_REF_CTQ, TRIM_OVERVIEW, TRIM_STAGES } from '../../data/reportData';
import { STAGE_ANIM_DURATION_MS, sceneState, setSceneProgress, setSceneStage } from '../../store/useSceneStore';
import { ToolRack } from './ToolRack';
import { KaizenProjects } from './KaizenProjects';
import { Proposals } from './Proposals';

gsap.registerPlugin(ScrollTrigger);

export function TrimScrollytelling() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStageId, setActiveStageId] = useState<number>(1);
  // Dropdown state for compact boxes during 3D scroll — auto-condenses when scrolling to another stage
  const [expandedBoxId, setExpandedBoxId] = useState<number | null>(null);

  const activeIdRef = useRef<number>(1);
  const targetIdRef = useRef<number>(1);
  const queueTimerRef = useRef<number | null>(null);
  const isJumpingRef = useRef<boolean>(false);

  useEffect(() => {
    const stepTowardTarget = () => {
      if (queueTimerRef.current) {
        window.clearTimeout(queueTimerRef.current);
        queueTimerRef.current = null;
      }

      const current = activeIdRef.current;
      const target = targetIdRef.current;
      if (current === target) return;

      const elapsed = performance.now() - sceneState.current.stageEnteredAt;
      const remaining = Math.max(0, STAGE_ANIM_DURATION_MS - elapsed);

      if (remaining > 40) {
        queueTimerRef.current = window.setTimeout(stepTowardTarget, remaining + 30);
        return;
      }

      const nextId = current + Math.sign(target - current);
      activeIdRef.current = nextId;
      setActiveStageId(nextId);
      setExpandedBoxId(null);
      setSceneStage('trim', `trim-${nextId}`, 0);

      if (nextId !== target) {
        queueTimerRef.current = window.setTimeout(stepTowardTarget, STAGE_ANIM_DURATION_MS + 30);
      }
    };

    const requestStage = (id: number) => {
      if (isJumpingRef.current) return;
      targetIdRef.current = id;
      stepTowardTarget();
    };

    const ctx = gsap.context(() => {
      TRIM_STAGES.forEach((stage) => {
        ScrollTrigger.create({
          trigger: `#trim-stage-${stage.id}`,
          start: 'top 58%',
          end: 'bottom 42%',
          onEnter: () => requestStage(stage.id),
          onEnterBack: () => requestStage(stage.id),
          onUpdate: (self) => {
            setSceneProgress(self.progress);
          },
        });
      });

      // When scrolling past Stage 9 into the full details dossier, ensure Stage 9 completes
      ScrollTrigger.create({
        trigger: '#trim-full-details',
        start: 'top 75%',
        onEnter: () => {
          setExpandedBoxId(null);
          requestStage(9);
        },
      });
    }, containerRef);

    return () => {
      if (queueTimerRef.current) window.clearTimeout(queueTimerRef.current);
      ctx.revert();
    };
  }, []);

  const jumpToStage = (id: number) => {
    if (queueTimerRef.current) {
      window.clearTimeout(queueTimerRef.current);
      queueTimerRef.current = null;
    }
    isJumpingRef.current = true;
    activeIdRef.current = id;
    targetIdRef.current = id;
    setActiveStageId(id);
    setExpandedBoxId(null);
    setSceneStage('trim', `trim-${id}`, 0);
    const el = document.getElementById(`trim-stage-${id}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.setTimeout(() => {
      isJumpingRef.current = false;
    }, 900);
  };

  const buildPct = Math.round((activeStageId / TRIM_STAGES.length) * 100);

  return (
    <div ref={containerRef} className="space-y-8">
      {/* 2.1 Overview & Contribution Strip (Translucent Rail) */}
      <section id="trim-overview" className="w-full max-w-[380px] lg:w-[400px] glass-translucent rounded-lg border-l-4 border-l-[#00D4FF] p-4 sm:p-5">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#00D4FF]">
          <ShieldCheck className="h-4 w-4 shrink-0" />
          <span>2.1–2.2 — Trim Line Overview</span>
        </div>
        <h2 className="mt-1 text-lg sm:text-xl font-bold text-white">Bus Manufacturing — Trim Line</h2>
        <p className="mt-1 text-xs leading-relaxed text-zinc-200">{TRIM_OVERVIEW.roleNote}</p>

        <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[10px]">
          <div className="rounded border border-white/15 bg-black/40 p-2">
            <div className="text-zinc-400">RANGE</div>
            <div className="mt-0.5 text-white">{TRIM_OVERVIEW.productRange}</div>
          </div>
          <div className="rounded border border-white/15 bg-black/40 p-2">
            <div className="text-zinc-400">CAPACITY</div>
            <div className="mt-0.5 text-[#00D4FF]">{TRIM_OVERVIEW.shiftCapacity} • {TRIM_OVERVIEW.annualCapacity}</div>
          </div>
        </div>
      </section>

      {/* 2.3 CONDENSED 3D ASSEMBLY STAGE BOXES (Translucent, 3D Bus Always Visible) */}
      <section id="trim-stages" className="w-full max-w-[360px] sm:max-w-[400px] space-y-4">
        <div className="glass-translucent rounded-lg p-3.5">
          <div className="flex items-center justify-between gap-2">
            <div className="font-mono text-[10px] uppercase tracking-widest text-[#00D4FF]">
              2.3 — Live 3D Assembly
            </div>
            <span className="font-mono text-xs font-bold text-[#10B981]">
              {buildPct}% Built (S{activeStageId}/9)
            </span>
          </div>

          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full bg-gradient-to-r from-[#00D4FF] to-[#10B981] transition-all duration-500"
              style={{ width: `${buildPct}%` }}
            />
          </div>

          <div className="mt-2.5 flex flex-wrap gap-1">
            {TRIM_STAGES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => jumpToStage(s.id)}
                className={`rounded px-2 py-0.5 font-mono text-[10px] border transition ${
                  activeStageId === s.id
                    ? 'border-[#00D4FF] bg-[#00D4FF]/25 text-[#00D4FF] font-bold'
                    : 'border-white/15 bg-black/40 text-zinc-300 hover:text-white'
                }`}
              >
                S{s.id}
              </button>
            ))}
          </div>
        </div>

        {/* Translucent Stage Boxes with Generous Vertical Spacing for Slow Visible Animations */}
        <div className="space-y-[26vh] sm:space-y-[34vh] py-4">
          {TRIM_STAGES.map((stage) => {
            const isCurrent = activeStageId === stage.id;
            const isOpen = expandedBoxId === stage.id;

            return (
              <article
                key={stage.id}
                id={`trim-stage-${stage.id}`}
                onClick={() => setSceneStage('trim', `trim-${stage.id}`, 0.65)}
                className={`glass-translucent rounded-lg border-l-4 transition-all duration-300 ${
                  isCurrent
                    ? 'border-l-[#00D4FF] ring-1 ring-[#00D4FF]/50'
                    : 'border-l-white/25 opacity-75 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between gap-2 p-3 sm:p-3.5">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded bg-[#00D4FF]/20 px-2 py-0.5 font-mono text-[10px] font-bold text-[#00D4FF]">
                        {stage.stageLabel}
                      </span>
                      <span className="truncate font-mono text-[10px] text-zinc-300">
                        {stage.cameraLabel}
                      </span>
                    </div>
                    <h3 className="mt-1 text-sm font-bold text-white leading-snug">
                      {stage.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSceneStage('trim', `trim-${stage.id}`, 0.65);
                      setExpandedBoxId(isOpen ? null : stage.id);
                    }}
                    className="shrink-0 flex items-center gap-1 rounded border border-white/20 bg-black/45 px-2 py-1 font-mono text-[10px] text-zinc-200 hover:border-[#00D4FF] hover:text-[#00D4FF]"
                  >
                    <span>{isOpen ? 'Hide' : 'Details'}</span>
                    {isOpen ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                  </button>
                </div>

                {isOpen && (
                  <div className="border-t border-white/15 px-3 pb-3 pt-2 space-y-2 text-xs">
                    <p className="text-zinc-200 leading-relaxed">{stage.summary}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {stage.ctqChecks.slice(0, 3).map((ctq) => (
                        <span
                          key={ctq.parameter}
                          className="rounded border border-[#FFB020]/40 bg-[#FFB020]/15 px-2 py-0.5 font-mono text-[10px] text-[#FFB020]"
                        >
                          {ctq.parameter}: {ctq.specification}
                        </span>
                      ))}
                    </div>
                    <a
                      href={`#detail-stage-${stage.id}`}
                      className="inline-block font-mono text-[10px] text-[#00D4FF] hover:underline"
                    >
                      Full CTQ table below ↓
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* SWIPE-UP FULL REPORT SHEET (Rises over the completed 3D Bus) */}
      <div className="glass-dossier rounded-t-2xl p-4 sm:p-7 space-y-8">
        <section id="trim-full-details" className="space-y-5">
          <div className="border-b border-white/15 pb-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#10B981]">
              <Layers className="h-4 w-4" />
              <span>Assembly Complete — Full Stage-by-Stage Technical Dossier</span>
            </div>
            <h2 className="mt-1 text-xl sm:text-2xl font-bold text-white">
              Complete Trim Line Activities &amp; CTQ Specifications (Stages 1–9)
            </h2>
            <p className="mt-1 text-xs text-zinc-300">
              Every station&apos;s full activity list, CTQ parameters, inspection methods, and process notes.
            </p>
          </div>

        <div className="space-y-5">
          {TRIM_STAGES.map((stage) => (
            <article
              key={stage.id}
              id={`detail-stage-${stage.id}`}
              className="glass-panel rounded-lg p-4 sm:p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded bg-[#00D4FF]/15 px-2.5 py-1 font-mono text-xs font-bold text-[#00D4FF]">
                  {stage.stageLabel} — {stage.title}
                </span>
                <span className="font-mono text-[11px] text-zinc-400">{stage.cameraLabel}</span>
              </div>

              <ul className="space-y-1 text-xs text-zinc-200">
                {stage.activities.map((act, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-[#00D4FF]">▸</span>
                    <span>{act}</span>
                  </li>
                ))}
              </ul>

              <div className="overflow-x-auto rounded border border-white/10 bg-black/55">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-white/15 font-mono text-[10px] uppercase text-zinc-400">
                      <th className="px-3 py-2">CTQ Parameter</th>
                      <th className="px-3 py-2">Specification / Acceptance</th>
                      <th className="px-3 py-2">Inspection</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {stage.ctqChecks.map((ctq) => (
                      <tr key={ctq.parameter}>
                        <td className="px-3 py-2 font-semibold text-white">{ctq.parameter}</td>
                        <td
                          className={`px-3 py-2 font-mono text-[11px] ${
                            ctq.highlight ? 'text-[#FFB020] font-semibold' : 'text-zinc-200'
                          }`}
                        >
                          {ctq.specification}
                        </td>
                        <td className="px-3 py-2 text-zinc-400">{ctq.inspection}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="rounded border border-white/10 bg-white/[0.03] p-3 text-xs text-zinc-300">
                <strong className="text-white">Process Understanding: </strong>
                {stage.processUnderstanding}
              </div>
              {stage.clarificationNote && (
                <div className="rounded border border-[#FFB020]/35 bg-[#FFB020]/10 p-3 font-mono text-[11px] text-[#FFB020]">
                  {stage.clarificationNote}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* 2.2 Interactive Trim Line Tool Rack */}
      <ToolRack />

      {/* 2.4 Downstream Quality Checkpoints & Quick-Reference CTQ Matrix */}
      <section id="trim-gates" className="glass-panel rounded-lg p-4 sm:p-6 space-y-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#10B981]">
            <ClipboardCheck className="h-4 w-4" />
            <span>2.5–2.6 — Downstream Quality Gates &amp; Quick-Ref CTQ Matrix</span>
          </div>
          <h2 className="mt-1 text-xl sm:text-2xl font-bold text-white">Post-Stage 9 Verification &amp; Master Spec Table</h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {DOWNSTREAM_GATES.map((g) => (
            <div key={g.checkpoint} className="rounded border border-white/15 bg-black/50 p-3.5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#10B981]">
                <CheckSquare className="h-4 w-4" />
                <span>{g.checkpoint}</span>
              </div>
              <p className="mt-1 text-xs text-zinc-200">{g.focus}</p>
              <p className="mt-1 font-mono text-[10px] text-zinc-400">{g.note}</p>
            </div>
          ))}
        </div>

        <div className="overflow-x-auto rounded border border-white/15 bg-black/60">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-white/15 font-mono text-[10px] uppercase text-zinc-400">
                <th className="px-3 py-2">Key Quality Parameter</th>
                <th className="px-3 py-2">Recorded Value / Requirement</th>
                <th className="px-3 py-2">Stage / Board</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {QUICK_REF_CTQ.map((row) => (
                <tr key={row.item}>
                  <td className="px-3 py-2 font-semibold text-white">{row.item}</td>
                  <td className="px-3 py-2 font-mono text-[#FFB020]">{row.value}</td>
                  <td className="px-3 py-2 font-mono text-[11px] text-zinc-400">{row.stage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 2.5 Continuous Improvement Projects */}
      <KaizenProjects />

      {/* 2.6 Trim Line Proposals A & B */}
      <Proposals />
      </div>
    </div>
  );
}
