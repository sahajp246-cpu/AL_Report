import { useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Download, Eye } from 'lucide-react';
import { BusCanvas } from '../three/BusCanvas';
import { MainTabId } from '../layout/Navbar';
import { AboutAlTab } from '../about/AboutAlTab';
import { LearningsTab } from '../learnings/LearningsTab';
import { ToolRack } from '../trimline/ToolRack';
import { KaizenProjects } from '../trimline/KaizenProjects';
import { Proposals } from '../trimline/Proposals';
import {
  DOWNSTREAM_GATES,
  QUICK_REF_CTQ,
  REPORT_META,
  TRIM_OVERVIEW,
  TRIM_STAGES,
} from '../../data/reportData';
import { CLARIFICATIONS, PLANT_FLOW_SHOPS, REFERENCES } from '../../data/plantFlowData';
import { BusVariant, setBusVariant, setSceneStage, setXrayOverride } from '../../store/useSceneStore';

const MOBILE_TABS: { id: MainTabId; label: string }[] = [
  { id: 'trim', label: '02 Trim Line' },
  { id: 'about', label: '01 About AL' },
  { id: 'learnings', label: '03 Learnings' },
  { id: 'plant', label: '04 Plant Flow' },
];

const DOC_FILES = [
  { name: 'PRD.md', label: 'PRD' },
  { name: 'TRD.md', label: 'TRD' },
  { name: 'CONTENT_AUDIT.md', label: 'Audit' },
  { name: 'BUILD_GUIDE.md', label: 'Build' },
];

export function MobileApp() {
  const [tab, setTab] = useState<MainTabId>('trim');
  const [stageIdx, setStageIdx] = useState(0); // 0..8 for Trim Stages 1..9
  const [shopIdx, setShopIdx] = useState(0); // 0..7 for Plant Flow shops
  const [openStageDetail, setOpenStageDetail] = useState<number | null>(null);
  const [openShopDetail, setOpenShopDetail] = useState<string | null>(null);
  const [xray, setXray] = useState(false);
  const [variant, setVariant] = useState<BusVariant>('EV');

  const changeVariant = (v: BusVariant) => {
    setVariant(v);
    setBusVariant(v);
  };

  const selectTab = (next: MainTabId) => {
    setTab(next);
    if (next === 'about') setSceneStage('about', 'about', 1);
    if (next === 'learnings') setSceneStage('learnings', 'learnings', 1);
    if (next === 'trim') setSceneStage('trim', `trim-${stageIdx + 1}`, 0);
    if (next === 'plant') setSceneStage('plant', PLANT_FLOW_SHOPS[shopIdx].id, 0);
  };

  const stepTrim = (dir: -1 | 1) => {
    const next = Math.max(0, Math.min(TRIM_STAGES.length - 1, stageIdx + dir));
    setStageIdx(next);
    setOpenStageDetail(null);
    setSceneStage('trim', `trim-${next + 1}`, 0);
  };

  const stepShop = (dir: -1 | 1) => {
    const next = Math.max(0, Math.min(PLANT_FLOW_SHOPS.length - 1, shopIdx + dir));
    setShopIdx(next);
    setOpenShopDetail(null);
    setSceneStage('plant', PLANT_FLOW_SHOPS[next].id, 0);
  };

  const toggleXray = () => {
    const next = !xray;
    setXray(next);
    setXrayOverride(next ? true : null);
  };

  const currentStage = TRIM_STAGES[stageIdx];
  const currentShop = PLANT_FLOW_SHOPS[shopIdx];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0A0A0B] text-[#F5F5F7] pb-10">
      {/* Sticky Mobile Header + 4-Tab Pill Bar */}
      <header className="sticky top-0 z-40 border-b border-white/15 bg-[#0A0A0B]/95 backdrop-blur-md">
        <div className="flex items-center justify-between px-3.5 py-2.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded border border-[#00D4FF]/60 bg-[#00D4FF]/15 font-mono text-[10px] font-bold text-[#00D4FF]">
              AL
            </span>
            <div>
              <div className="text-xs font-bold tracking-wider text-white">{REPORT_META.title}</div>
              <div className="font-mono text-[9px] text-zinc-400">LUCKNOW PLANT • DEC 2026</div>
            </div>
          </div>
          <span className="rounded border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[9px] text-[#FFB020]">
            BIT MESRA
          </span>
        </div>

        <nav className="flex gap-1.5 overflow-x-auto px-3.5 pb-2.5 no-scrollbar">
          {MOBILE_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => selectTab(t.id)}
              className={`shrink-0 rounded px-3 py-1.5 font-mono text-[11px] border transition ${
                tab === t.id
                  ? 'border-[#00D4FF] bg-[#00D4FF]/20 text-[#00D4FF] font-bold'
                  : 'border-white/15 bg-white/[0.03] text-zinc-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </header>

      {/* Clean Sticky 3D Bus Viewport (Unobstructed) */}
      <div className="sticky top-[92px] z-30 border-b border-white/15 bg-[#0A0A0B]">
        <div className="relative h-[34vh] min-h-[210px] w-full">
          <BusCanvas compact />
          {/* Compact Mobile Variant Switcher */}
          <div className="absolute top-2 right-2 z-20 flex rounded border border-white/15 bg-black/80 p-0.5 font-mono text-[10px]">
            {(['EV', 'Diesel', 'DoubleDecker'] as BusVariant[]).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => changeVariant(v)}
                className={`rounded px-2 py-0.5 transition ${
                  variant === v ? 'bg-[#00D4FF]/25 text-[#00D4FF] font-bold' : 'text-zinc-400'
                }`}
              >
                {v === 'DoubleDecker' ? '2-Deck' : v}
              </button>
            ))}
          </div>
        </div>

        {/* Dedicated 1-Row Mobile 3D Stepper + Progress Bar */}
        {(tab === 'trim' || tab === 'plant') && (
          <div className="border-t border-white/10 bg-[#111215]">
            <div className="h-1 w-full bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-[#00D4FF] to-[#10B981] transition-all duration-300"
                style={{
                  width: `${
                    tab === 'trim'
                      ? Math.round(((stageIdx + 1) / TRIM_STAGES.length) * 100)
                      : Math.round(((shopIdx + 1) / PLANT_FLOW_SHOPS.length) * 100)
                  }%`,
                }}
              />
            </div>
            <div className="flex items-center justify-between gap-2 px-3 py-2">
            <button
              type="button"
              onClick={() => (tab === 'trim' ? stepTrim(-1) : stepShop(-1))}
              disabled={tab === 'trim' ? stageIdx === 0 : shopIdx === 0}
              className="flex items-center gap-1 rounded border border-white/15 bg-black/60 px-2.5 py-1 font-mono text-[11px] text-white disabled:opacity-35"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>Prev</span>
            </button>

            <div className="min-w-0 text-center">
              <div className="font-mono text-[10px] font-bold text-[#00D4FF]">
                {tab === 'trim'
                  ? `STAGE ${currentStage.id} / ${TRIM_STAGES.length}`
                  : `${currentShop.shop.toUpperCase()} (${shopIdx + 1}/${PLANT_FLOW_SHOPS.length})`}
              </div>
              <div className="truncate text-[11px] font-semibold text-white">
                {tab === 'trim' ? currentStage.title : currentShop.title}
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={toggleXray}
                aria-label="Toggle X-Ray"
                className={`rounded border p-1.5 ${
                  xray
                    ? 'border-[#00D4FF] bg-[#00D4FF]/20 text-[#00D4FF]'
                    : 'border-white/15 bg-black/60 text-zinc-300'
                }`}
              >
                <Eye className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => (tab === 'trim' ? stepTrim(1) : stepShop(1))}
                disabled={
                  tab === 'trim'
                    ? stageIdx === TRIM_STAGES.length - 1
                    : shopIdx === PLANT_FLOW_SHOPS.length - 1
                }
                className="flex items-center gap-1 rounded border border-[#00D4FF]/50 bg-[#00D4FF]/15 px-2.5 py-1 font-mono text-[11px] text-[#00D4FF] disabled:opacity-35"
              >
                <span>Next</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
            </div>
          </div>
        )}
      </div>

      {/* Clean, Non-Overlapping Mobile Content Body */}
      <main className="px-3.5 pt-4 space-y-5">
        {/* Compact Metadata Card */}
        <section className="rounded-lg border border-white/15 bg-[#111215] p-3.5 text-xs">
          <div className="font-mono text-[10px] uppercase text-[#00D4FF]">Internship Record</div>
          <div className="mt-1 font-semibold text-white">
            {REPORT_META.preparedBy} • {REPORT_META.programme}
          </div>
          <div className="mt-0.5 text-zinc-400">
            Guide: {REPORT_META.guide} • {REPORT_META.period}
          </div>
        </section>

        {tab === 'about' && <AboutAlTab />}

        {tab === 'learnings' && <LearningsTab />}

        {tab === 'trim' && (
          <div className="space-y-5">
            {/* Overview */}
            <section className="rounded-lg border border-white/15 bg-[#111215] p-4 space-y-2.5">
              <div className="font-mono text-[10px] uppercase text-[#00D4FF]">Trim Line Overview</div>
              <p className="text-xs text-zinc-300 leading-relaxed">{TRIM_OVERVIEW.roleNote}</p>
              <div className="grid grid-cols-2 gap-2 font-mono text-[10px]">
                <div className="rounded border border-white/10 bg-black/50 p-2">
                  <div className="text-zinc-400">RANGE</div>
                  <div className="text-white mt-0.5">{TRIM_OVERVIEW.productRange}</div>
                </div>
                <div className="rounded border border-white/10 bg-black/50 p-2">
                  <div className="text-zinc-400">CAPACITY</div>
                  <div className="text-[#00D4FF] mt-0.5">{TRIM_OVERVIEW.shiftCapacity} • {TRIM_OVERVIEW.annualCapacity}</div>
                </div>
              </div>
            </section>

            {/* Clean Stage 1–9 Accordion List */}
            <section className="space-y-2.5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#00D4FF]">
                Trim Line Stages 1–9 (Tap to Inspect &amp; Animate 3D)
              </div>
              {TRIM_STAGES.map((stage, idx) => {
                const isSelected = stageIdx === idx;
                const isOpen = openStageDetail === stage.id;
                return (
                  <div
                    key={stage.id}
                    className={`rounded-lg border bg-[#111215] transition ${
                      isSelected ? 'border-[#00D4FF]/70' : 'border-white/15'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setStageIdx(idx);
                        setSceneStage('trim', `trim-${stage.id}`, 0.75);
                        setOpenStageDetail(isOpen ? null : stage.id);
                      }}
                      className="flex w-full items-center justify-between gap-2 p-3.5 text-left"
                    >
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] font-bold text-[#00D4FF]">
                          {stage.stageLabel} • {stage.cameraLabel}
                        </div>
                        <div className="mt-0.5 text-sm font-bold text-white">{stage.title}</div>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4 shrink-0 text-[#00D4FF]" />
                      ) : (
                        <ChevronDown className="h-4 w-4 shrink-0 text-zinc-400" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="border-t border-white/10 p-3.5 space-y-3 text-xs">
                        <p className="text-zinc-300">{stage.summary}</p>
                        <ul className="space-y-1 text-zinc-200">
                          {stage.activities.map((a, i) => (
                            <li key={i} className="flex gap-1.5">
                              <span className="text-[#00D4FF]">▸</span>
                              <span>{a}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="overflow-x-auto rounded border border-white/10 bg-black/60">
                          <table className="w-full text-left text-[11px]">
                            <thead>
                              <tr className="border-b border-white/15 font-mono text-[10px] text-zinc-400">
                                <th className="p-2">CTQ</th>
                                <th className="p-2">Spec</th>
                                <th className="p-2">Check</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-white/10">
                              {stage.ctqChecks.map((c) => (
                                <tr key={c.parameter}>
                                  <td className="p-2 font-semibold text-white">{c.parameter}</td>
                                  <td className="p-2 font-mono text-[#FFB020]">{c.specification}</td>
                                  <td className="p-2 text-zinc-400">{c.inspection}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        <div className="rounded border border-white/10 bg-black/40 p-2.5 text-zinc-300">
                          <strong className="text-white">Process Note: </strong>
                          {stage.processUnderstanding}
                        </div>
                        {stage.clarificationNote && (
                          <div className="rounded border border-[#FFB020]/35 bg-[#FFB020]/10 p-2.5 font-mono text-[10px] text-[#FFB020]">
                            {stage.clarificationNote}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </section>

            <ToolRack />

            {/* Downstream Quality Gates & Quick Ref */}
            <section className="rounded-lg border border-white/15 bg-[#111215] p-4 space-y-4">
              <div className="font-mono text-xs uppercase text-[#10B981]">
                Downstream Quality Gates &amp; Quick-Ref CTQ
              </div>
              <div className="space-y-2">
                {DOWNSTREAM_GATES.map((g) => (
                  <div key={g.checkpoint} className="rounded border border-white/10 bg-black/50 p-3 text-xs">
                    <div className="font-bold text-[#10B981]">{g.checkpoint}</div>
                    <div className="mt-0.5 text-zinc-300">{g.focus}</div>
                  </div>
                ))}
              </div>
              <div className="overflow-x-auto rounded border border-white/10 bg-black/60">
                <table className="w-full text-left text-[11px]">
                  <thead>
                    <tr className="border-b border-white/15 font-mono text-[10px] text-zinc-400">
                      <th className="p-2">Item</th>
                      <th className="p-2">Value</th>
                      <th className="p-2">Stage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {QUICK_REF_CTQ.map((r) => (
                      <tr key={r.item}>
                        <td className="p-2 font-semibold text-white">{r.item}</td>
                        <td className="p-2 font-mono text-[#FFB020]">{r.value}</td>
                        <td className="p-2 text-zinc-400">{r.stage}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <KaizenProjects />
            <Proposals />
          </div>
        )}

        {tab === 'plant' && (
          <div className="space-y-4">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#00D4FF]">
              Plant Flow Sequence (Shop 1 → Shop 2 → Shop 3)
            </div>
            {PLANT_FLOW_SHOPS.map((shop, idx) => {
              const isSelected = shopIdx === idx;
              const isOpen = openShopDetail === shop.id;
              return (
                <div
                  key={shop.id}
                  className={`rounded-lg border bg-[#111215] ${
                    isSelected ? 'border-[#00D4FF]/70' : 'border-white/15'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setShopIdx(idx);
                      setSceneStage('plant', shop.id, 0.75);
                      setOpenShopDetail(isOpen ? null : shop.id);
                    }}
                    className="flex w-full items-center justify-between gap-2 p-3.5 text-left"
                  >
                    <div>
                      <div className="font-mono text-[10px] font-bold text-[#00D4FF]">
                        {shop.shop} • {shop.operations.length} Stages
                      </div>
                      <div className="mt-0.5 text-sm font-bold text-white">{shop.title}</div>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 shrink-0 text-[#00D4FF]" />
                    ) : (
                      <ChevronDown className="h-4 w-4 shrink-0 text-zinc-400" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="border-t border-white/10 p-3.5 space-y-2.5 text-xs">
                      <p className="text-zinc-300">{shop.subtitle}</p>
                      {shop.operations.map((op) => (
                        <div key={op.name} className="rounded border border-white/10 bg-black/50 p-2.5 space-y-1">
                          <div className="font-semibold text-white">{op.name}</div>
                          <div className="font-mono text-[10px] text-[#00D4FF]">{op.equipment}</div>
                          <div className="text-zinc-300">{op.controls}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Appendix & References */}
            <section className="rounded-lg border border-white/15 bg-[#111215] p-4 space-y-3 text-xs">
              <div className="font-mono text-xs uppercase text-[#FFB020]">Clarifications &amp; References</div>
              <ul className="space-y-1.5 text-zinc-300">
                {CLARIFICATIONS.map((c, i) => (
                  <li key={i}>
                    <span className="font-mono text-[#FFB020]">{i + 1}. </span>
                    {c}
                  </li>
                ))}
              </ul>
              <div className="border-t border-white/10 pt-3 space-y-1.5">
                {REFERENCES.map((r) => (
                  <a
                    key={r.id}
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block text-[11px] text-zinc-300 underline decoration-white/20"
                  >
                    [{r.id}] {r.text}
                  </a>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Mobile Footer Docs Pack */}
        <footer className="rounded-lg border border-white/15 bg-[#111215] p-4 space-y-3">
          <div className="font-mono text-[11px] uppercase text-[#00D4FF]">Project Docs</div>
          <div className="flex flex-wrap gap-2">
            {DOC_FILES.map((d) => (
              <a
                key={d.name}
                href={`/docs/${d.name}`}
                download={d.name}
                className="inline-flex items-center gap-1 rounded border border-white/15 bg-black/60 px-2.5 py-1.5 font-mono text-[11px] text-zinc-200"
              >
                <Download className="h-3 w-3" />
                <span>{d.label}</span>
              </a>
            ))}
          </div>
        </footer>
      </main>
    </div>
  );
}
