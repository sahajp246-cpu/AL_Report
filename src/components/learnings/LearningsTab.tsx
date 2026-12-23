import { useState } from 'react';
import { Award, BarChart3, BookOpen, Compass, Scale, Shield } from 'lucide-react';
import { LEARNINGS_DATA } from '../../data/reportData';

export function LearningsTab() {
  // Interactive Time-Loss Waterfall state (percentages)
  const [schedPct, setSchedPct] = useState(72); // % of 24/7 Calendar Time
  const [availPct, setAvailPct] = useState(88); // % of Scheduled Time
  const [perfPct, setPerfPct] = useState(90); // % of Operating Time
  const [qualPct, setQualPct] = useState(95); // % of Net Operating Time

  const oee = ((availPct / 100) * (perfPct / 100) * (qualPct / 100) * 100).toFixed(1);
  const teep = ((schedPct / 100) * (parseFloat(oee) / 100) * 100).toFixed(1);
  const ooe = (((availPct / 100) * 0.92 * (perfPct / 100) * (qualPct / 100)) * 100).toFixed(1);

  return (
    <div className="space-y-8">
      {/* 3.1 BECC & Visual Control Boards */}
      <section id="learnings-becc" className="glass-panel rounded-lg border-l-4 border-l-[#00D4FF] p-5 sm:p-7">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#00D4FF]">
          <Compass className="h-4 w-4" />
          <span>Section 3.1 — BECC &amp; Visual Management</span>
        </div>
        <h2 className="mt-2 text-2xl font-bold text-white">{LEARNINGS_DATA.becc.title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-300">{LEARNINGS_DATA.becc.description}</p>
        <div className="mt-4 grid gap-2.5 sm:grid-cols-3 font-mono text-xs">
          <div className="rounded border border-white/10 bg-black/50 p-3 text-zinc-200">
            <span className="text-[#00D4FF]">01.</span> Current Data &amp; Target-vs-Actual
          </div>
          <div className="rounded border border-white/10 bg-black/50 p-3 text-zinc-200">
            <span className="text-[#FFB020]">02.</span> Identified Owner &amp; Abnormalities
          </div>
          <div className="rounded border border-white/10 bg-black/50 p-3 text-zinc-200">
            <span className="text-[#10B981]">03.</span> Action Plan, Kaizen &amp; Due Dates
          </div>
        </div>
      </section>

      {/* 3.2 Interactive TEEP / OOE / OEE / PEE Time-Loss Waterfall */}
      <section id="learnings-oee" className="glass-panel rounded-lg p-5 sm:p-7 space-y-6">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#00D4FF]">
            <BarChart3 className="h-4 w-4" />
            <span>Section 3.2 — Interactive Performance Metrics (OEE, OOE, PEE, TEEP)</span>
          </div>
          <h2 className="mt-1 text-2xl font-bold text-white">Time-Loss Waterfall Visualizer</h2>
        </div>

        {/* Interactive Sliders + Live Metrics */}
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-3 rounded border border-white/15 bg-black/55 p-4">
            <div className="font-mono text-[11px] uppercase text-zinc-400">Simulate Shop-Floor Losses</div>
            {[
              { label: 'Scheduled Time (vs 24/7)', val: schedPct, set: setSchedPct, color: 'text-[#00D4FF]' },
              { label: 'Availability (Uptime)', val: availPct, set: setAvailPct, color: 'text-[#10B981]' },
              { label: 'Performance (Speed)', val: perfPct, set: setPerfPct, color: 'text-[#FFB020]' },
              { label: 'Quality (First-Pass Yield)', val: qualPct, set: setQualPct, color: 'text-white' },
            ].map((s) => (
              <label key={s.label} className="block text-xs">
                <div className="flex justify-between font-mono mb-1">
                  <span className="text-zinc-300">{s.label}</span>
                  <span className={s.color}>{s.val}%</span>
                </div>
                <input
                  type="range"
                  min={40}
                  max={100}
                  value={s.val}
                  onChange={(e) => s.set(Number(e.target.value))}
                  className="w-full accent-[#00D4FF]"
                />
              </label>
            ))}

            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 font-mono">
              <div className="rounded bg-white/5 p-2 text-center">
                <div className="text-[10px] text-zinc-400">OEE</div>
                <div className="text-base font-bold text-[#10B981]">{oee}%</div>
              </div>
              <div className="rounded bg-white/5 p-2 text-center">
                <div className="text-[10px] text-zinc-400">OOE (Est)</div>
                <div className="text-base font-bold text-[#00D4FF]">{ooe}%</div>
              </div>
              <div className="rounded bg-white/5 p-2 text-center">
                <div className="text-[10px] text-zinc-400">TEEP</div>
                <div className="text-base font-bold text-[#FFB020]">{teep}%</div>
              </div>
            </div>
          </div>

          {/* 6-Level Time Waterfall Bars */}
          <div className="lg:col-span-7 space-y-2.5 rounded border border-white/15 bg-black/55 p-4 font-mono text-xs">
            {[
              { label: 'All Available Time (365d × 24h)', pct: 100, loss: 'Base Calendar', barColor: 'bg-zinc-600' },
              { label: 'Factory Total Operating Time', pct: Math.round(schedPct * 1.08 > 100 ? 100 : schedPct * 1.08), loss: 'Not Scheduled', barColor: 'bg-zinc-500' },
              { label: 'Scheduled Time (Planned Production)', pct: schedPct, loss: 'Unscheduled Stops', barColor: 'bg-[#00D4FF]/60' },
              { label: 'Operating Time (Avail.)', pct: Math.round((schedPct * availPct) / 100), loss: 'Time Loss (Planned/Breakdowns)', barColor: 'bg-[#00D4FF]' },
              { label: 'Net Operating Time (Perf.)', pct: Math.round((schedPct * availPct * perfPct) / 10000), loss: 'Speed Loss / Microstops', barColor: 'bg-[#FFB020]' },
              { label: 'Fully Productive Time (Good Output)', pct: Number(teep), loss: 'Quality Loss (Scrap & Rework)', barColor: 'bg-[#10B981]' },
            ].map((row) => (
              <div key={row.label} className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-zinc-200">{row.label}</span>
                  <span className="text-zinc-400">{row.pct}% • {row.loss}</span>
                </div>
                <div className="h-3 w-full rounded bg-white/5 overflow-hidden">
                  <div className={`h-full ${row.barColor} transition-all duration-200`} style={{ width: `${row.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Formula Cards */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {LEARNINGS_DATA.metrics.map((m) => (
            <div key={m.code} className="rounded border border-white/10 bg-white/[0.03] p-4">
              <div className="font-mono text-sm font-bold text-[#00D4FF]">{m.code}</div>
              <div className="text-xs font-semibold text-white">{m.name}</div>
              <div className="mt-2 rounded bg-black/60 px-2 py-1 font-mono text-[11px] text-[#FFB020]">
                {m.formula}
              </div>
              <p className="mt-2 text-xs text-zinc-300 leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3.3 Safety & Quality KPIs + Kaizen & 5S */}
      <section id="learnings-kpis" className="glass-panel rounded-lg p-5 sm:p-7 space-y-6">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#00D4FF]">
            <Shield className="h-4 w-4" />
            <span>Sections 3.3 – 3.4 — Safety/Quality KPIs, Kaizen &amp; 5S</span>
          </div>
          <h2 className="mt-1 text-2xl font-bold text-white">Shop-Floor KPIs &amp; 5S Discipline</h2>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {LEARNINGS_DATA.kpis.map((k) => (
            <div key={k.name} className="rounded border border-white/10 bg-black/50 p-3">
              <div className="font-mono text-xs font-bold text-[#FFB020]">{k.name}</div>
              <div className="mt-1 text-[11px] text-zinc-300 leading-snug">{k.meaning}</div>
            </div>
          ))}
        </div>

        <div className="rounded border border-white/15 bg-black/55 p-4">
          <div className="font-mono text-[11px] uppercase text-[#10B981] mb-3">
            5S Workplace Organisation Principles (Supported by Kaizen Ambassadors across Q/C/D/M/5S)
          </div>
          <div className="grid gap-2.5 sm:grid-cols-5">
            {LEARNINGS_DATA.fiveS.map((s) => (
              <div key={s.step} className="rounded border border-white/10 bg-white/[0.03] p-3">
                <div className="font-mono text-xs font-bold text-white">{s.step}</div>
                <div className="mt-1 text-[11px] text-zinc-300">{s.meaning}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3.4 ALPS & Plant Head Objectives Board */}
      <section id="learnings-alps" className="glass-panel rounded-lg p-5 sm:p-7 space-y-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#00D4FF]">
            <Award className="h-4 w-4" />
            <span>Section 3.5 — ALPS (Ashok Leyland Production System) &amp; Plant Head Objectives</span>
          </div>
          <h2 className="mt-1 text-2xl font-bold text-white">5 Pillars &amp; FY26 Actual vs. FY27 Targets</h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {LEARNINGS_DATA.alpsTargets.map((t) => (
            <div key={t.metric} className="rounded border border-[#10B981]/35 bg-[#10B981]/10 p-4 font-mono">
              <div className="text-[11px] text-zinc-300">{t.metric}</div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-sm text-zinc-400">FY26: {t.fy26Actual}</span>
                <span className="text-zinc-500">→</span>
                <span className="text-xl font-bold text-[#10B981]">FY27: {t.fy27Target}</span>
              </div>
              <div className="text-[10px] text-zinc-400 mt-0.5">{t.unit}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-3 md:grid-cols-5">
          {LEARNINGS_DATA.alpsPillars.map((p) => (
            <div key={p.pillar} className="rounded border border-white/15 bg-black/50 p-3.5">
              <div className="text-xs font-bold text-[#00D4FF]">{p.pillar}</div>
              <div className="mt-1 font-mono text-[11px] text-[#FFB020]">{p.objective}</div>
              <p className="mt-2 text-[11px] text-zinc-300 leading-relaxed">{p.kpis}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3.5 Nalanda Training & CMVR / AIS Regulatory Compliance Matrix */}
      <section id="learnings-cmvr" className="glass-panel rounded-lg p-5 sm:p-7 space-y-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#00D4FF]">
            <Scale className="h-4 w-4" />
            <span>Sections 3.8 – 3.9 — Nalanda Training &amp; CMVR / AIS Compliance Matrix</span>
          </div>
          <h2 className="mt-1 text-2xl font-bold text-white">Indian Motor Vehicle Rules &amp; Bus-Body Standards</h2>
        </div>

        <div className="flex items-start gap-2.5 rounded border border-white/15 bg-white/[0.03] p-3.5 text-xs text-zinc-200">
          <BookOpen className="h-4 w-4 shrink-0 text-[#00D4FF] mt-0.5" />
          <span>{LEARNINGS_DATA.nalandaNote}</span>
        </div>

        <div className="space-y-2.5">
          {LEARNINGS_DATA.regulations.map((reg) => (
            <div key={reg.rule} className="rounded border border-white/10 bg-black/55 p-4">
              <div className="font-mono text-xs font-bold text-[#FFB020]">{reg.rule}</div>
              <p className="mt-1 text-xs leading-relaxed text-zinc-200">{reg.relevance}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
