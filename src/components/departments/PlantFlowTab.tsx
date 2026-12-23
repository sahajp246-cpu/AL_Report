import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronDown, ChevronUp, ExternalLink, Factory, FileText } from 'lucide-react';
import { CLARIFICATIONS, PLANT_FLOW_SHOPS, REFERENCES } from '../../data/plantFlowData';
import { REPORT_META } from '../../data/reportData';
import { STAGE_ANIM_DURATION_MS, sceneState, setSceneProgress, setSceneStage } from '../../store/useSceneStore';

gsap.registerPlugin(ScrollTrigger);

interface PlantFlowTabProps {
  onJumpToTrim: () => void;
}

export function PlantFlowTab({ onJumpToTrim }: PlantFlowTabProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeShopId, setActiveShopId] = useState<string>('shop1-machine');
  const [expandedShopId, setExpandedShopId] = useState<string | null>(null);

  const activeIdxRef = useRef<number>(0);
  const targetIdxRef = useRef<number>(0);
  const queueTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const stepTowardTarget = () => {
      if (queueTimerRef.current) {
        window.clearTimeout(queueTimerRef.current);
        queueTimerRef.current = null;
      }
      const cur = activeIdxRef.current;
      const tgt = targetIdxRef.current;
      if (cur === tgt) return;

      const elapsed = performance.now() - sceneState.current.stageEnteredAt;
      const remaining = Math.max(0, STAGE_ANIM_DURATION_MS - elapsed);
      if (remaining > 40) {
        queueTimerRef.current = window.setTimeout(stepTowardTarget, remaining + 30);
        return;
      }

      const nextIdx = cur + Math.sign(tgt - cur);
      activeIdxRef.current = nextIdx;
      const nextShop = PLANT_FLOW_SHOPS[nextIdx];
      setActiveShopId(nextShop.id);
      setExpandedShopId(null);
      setSceneStage('plant', nextShop.id, 0);

      if (nextIdx !== tgt) {
        queueTimerRef.current = window.setTimeout(stepTowardTarget, STAGE_ANIM_DURATION_MS + 30);
      }
    };

    const requestShop = (idx: number) => {
      targetIdxRef.current = idx;
      stepTowardTarget();
    };

    const ctx = gsap.context(() => {
      PLANT_FLOW_SHOPS.forEach((shop, idx) => {
        ScrollTrigger.create({
          trigger: `#${shop.id}`,
          start: 'top 58%',
          end: 'bottom 42%',
          onEnter: () => requestShop(idx),
          onEnterBack: () => requestShop(idx),
          onUpdate: (self) => {
            setSceneProgress(self.progress);
          },
        });
      });
    }, containerRef);

    return () => {
      if (queueTimerRef.current) window.clearTimeout(queueTimerRef.current);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={containerRef} className="space-y-8">
      {/* End-to-End Physical Manufacturing Sequence Banner */}
      <section className="glass-panel rounded-lg border-l-4 border-l-[#00D4FF] p-4 sm:p-6">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#00D4FF]">
          <Factory className="h-4 w-4" />
          <span>Section 4 — Plant-Wide Manufacturing Flow</span>
        </div>
        <h2 className="mt-1.5 text-xl sm:text-2xl font-bold text-white">Raw Material to Tested Bus</h2>
        <div className="mt-3 flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
          {[
            'Shop 1: Machine',
            'Frame',
            'Structure',
            'Panel',
            'Shop 2: Chassis',
            'Paint (Before Trim)',
            'Trim',
            'Shop 3: VTS',
          ].map((step, idx, arr) => (
            <div key={step} className="flex items-center gap-1.5">
              <span
                className={`rounded border px-2 py-0.5 ${
                  step.includes('Paint')
                    ? 'border-[#FFB020]/50 bg-[#FFB020]/10 text-[#FFB020]'
                    : step.includes('VTS')
                    ? 'border-[#10B981]/50 bg-[#10B981]/10 text-[#10B981]'
                    : 'border-white/15 bg-black/50 text-zinc-200'
                }`}
              >
                {step}
              </span>
              {idx < arr.length - 1 && <ArrowRight className="h-3 w-3 text-zinc-500" />}
            </div>
          ))}
        </div>
      </section>

      {/* Compact Scrollytelling Shop Boxes (Translucent & Condense on Scroll) */}
      <div className="w-full max-w-[360px] sm:max-w-[400px] space-y-[24vh] sm:space-y-[32vh] py-4">
        {PLANT_FLOW_SHOPS.map((shop) => {
          const isCurrent = activeShopId === shop.id;
          const isOpen = expandedShopId === shop.id;
          const anchorGroup =
            shop.id === 'shop1-machine'
              ? 'plant-shop1'
              : shop.id === 'shop2-chassis'
              ? 'plant-shop2'
              : shop.id === 'shop3-vts'
              ? 'plant-shop3'
              : undefined;

          return (
            <section
              key={shop.id}
              id={shop.id}
              onClick={() => {
                setActiveShopId(shop.id);
                setSceneStage('plant', shop.id, 0.65);
              }}
              className={`glass-translucent cursor-pointer rounded-lg border-l-4 transition ${
                isCurrent
                  ? 'border-l-[#00D4FF] ring-1 ring-[#00D4FF]/50'
                  : 'border-l-white/25 opacity-75 hover:opacity-100'
              }`}
            >
              {anchorGroup && <div id={anchorGroup} className="-mt-20 pt-20" />}
              <div className="flex items-center justify-between gap-2 p-3.5 sm:p-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-[#00D4FF]/15 px-2 py-0.5 font-mono text-[11px] font-bold text-[#00D4FF]">
                      {shop.shop}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-400">
                      {shop.operations.length} Stages / Ops
                    </span>
                  </div>
                  <h3 className="mt-1 text-sm sm:text-base font-bold text-white">{shop.title}</h3>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setExpandedShopId(isOpen ? null : shop.id);
                  }}
                  className="shrink-0 flex items-center gap-1 rounded border border-white/15 bg-black/60 px-2.5 py-1.5 font-mono text-[11px] text-zinc-200 hover:border-[#00D4FF] hover:text-[#00D4FF]"
                >
                  <span>{isOpen ? 'Hide' : 'Details'}</span>
                  {isOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                </button>
              </div>

              {isOpen && (
                <div className="border-t border-white/10 p-3.5 sm:p-4 space-y-3">
                  <p className="text-xs text-zinc-300">{shop.subtitle}</p>
                  {(shop.id === 'shop2-paint' || shop.id === 'shop2-trim') && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onJumpToTrim();
                      }}
                      className="rounded border border-[#10B981]/50 bg-[#10B981]/10 px-2.5 py-1 font-mono text-[11px] text-[#10B981] hover:bg-[#10B981]/20"
                    >
                      Open Full 9-Stage Trim Line Scrollytelling (Tab 2) →
                    </button>
                  )}
                  <div className="overflow-x-auto rounded border border-white/10 bg-black/60">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-white/15 font-mono text-[10px] uppercase text-zinc-400">
                          <th className="px-2.5 py-2">Operation / Stage</th>
                          <th className="px-2.5 py-2">Equipment</th>
                          <th className="px-2.5 py-2">Key Checks / Controls</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10">
                        {shop.operations.map((op) => (
                          <tr key={op.name}>
                            <td className="px-2.5 py-2 font-semibold text-white">{op.name}</td>
                            <td className="px-2.5 py-2 font-mono text-[10px] text-[#00D4FF]">{op.equipment}</td>
                            <td className="px-2.5 py-2 text-zinc-300">{op.controls}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Post-Flow Full Shop Reference & Appendix (Swipe-up Dossier) */}
      <section id="plant-appendix" className="glass-dossier rounded-t-2xl p-4 sm:p-7 space-y-5 border-t-2 border-t-[#10B981]">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#00D4FF]">
            <FileText className="h-4 w-4" />
            <span>Section 4.4 &amp; Appendix — Clarifications, References &amp; Declaration</span>
          </div>
          <h2 className="mt-1 text-xl sm:text-2xl font-bold text-white">Consolidated Technical Appendix</h2>
        </div>

        <div className="rounded border border-white/15 bg-black/55 p-3.5 text-xs leading-relaxed text-zinc-200">
          <strong className="text-white">How Departments Connect: </strong>
          Machine Shop converts raw material into dimensionally controlled parts; Frame Assembly creates the base structure; Structure &amp; Panel Lines develop the body shell; Chassis Assembly integrates running systems; Paint Line protects &amp; finishes the body before Trim Line installs passenger-facing, glazing, electrical and safety systems; and VTS validates dynamic pneumatic, steering, braking &amp; ABS parameters.
        </div>

        <div className="rounded border border-[#FFB020]/35 bg-[#FFB020]/10 p-3.5">
          <div className="font-mono text-xs font-bold uppercase text-[#FFB020] mb-2">
            Important Clarifications Retained from Source Notes
          </div>
          <ul className="space-y-1.5 text-xs text-zinc-200">
            {CLARIFICATIONS.map((c, i) => (
              <li key={i} className="flex gap-2">
                <span className="font-mono text-[#FFB020]">{i + 1}.</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded border border-white/10 bg-black/50 p-3.5 text-xs text-zinc-300 space-y-1">
            <div className="font-mono text-[11px] uppercase text-[#00D4FF]">Declaration</div>
            <p>
              Prepared by <strong className="text-white">{REPORT_META.preparedBy}</strong> ({REPORT_META.programme}, {REPORT_META.institute}) for academic purposes ({REPORT_META.period}). Plant-specific processes must be verified against authorised SOPs.
            </p>
          </div>
          <div className="rounded border border-white/10 bg-black/50 p-3.5 text-xs text-zinc-300 space-y-1">
            <div className="font-mono text-[11px] uppercase text-[#10B981]">Acknowledgement</div>
            <p>
              Sincere gratitude to <strong className="text-white">{REPORT_META.guide}</strong> (Plant Guide), Trim Line staff, <strong className="text-white">{REPORT_META.hrCoordinator}</strong> (HR), and parents.
            </p>
          </div>
        </div>

        <div className="rounded border border-white/10 bg-black/55 p-3.5">
          <div className="font-mono text-[11px] uppercase text-zinc-400 mb-2.5">
            External Research &amp; Regulatory References ([R1]–[R16])
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {REFERENCES.map((ref) => (
              <a
                key={ref.id}
                href={ref.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-start justify-between gap-2 rounded border border-white/10 bg-white/[0.02] p-2 text-[11px] text-zinc-300 hover:border-[#00D4FF]/50 hover:text-white transition"
              >
                <span>
                  <strong className="font-mono text-[#00D4FF]">[{ref.id}]</strong> {ref.text}
                </span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-zinc-500 mt-0.5" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
