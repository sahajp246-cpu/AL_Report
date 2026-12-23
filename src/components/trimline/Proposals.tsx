import { useState } from 'react';
import { Lightbulb, ShieldAlert, Zap } from 'lucide-react';
import { TRIM_PROPOSALS } from '../../data/reportData';

export function Proposals() {
  const [tab, setTab] = useState<'A' | 'B'>('A');
  const { proposalA, proposalB } = TRIM_PROPOSALS;

  return (
    <section id="trim-proposals" className="glass-panel rounded-lg p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#00D4FF]">
            <Lightbulb className="h-4 w-4" />
            <span>Section 2.11 — Trim Line Improvement Suggestions</span>
          </div>
          <h2 className="mt-1 text-2xl font-bold text-white">Engineering Feasibility Proposals</h2>
        </div>

        <div className="flex rounded border border-white/15 bg-black/60 p-1">
          <button
            type="button"
            onClick={() => setTab('A')}
            className={`rounded px-3 py-1.5 font-mono text-xs transition ${
              tab === 'A' ? 'bg-[#00D4FF]/20 text-[#00D4FF] font-semibold' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Proposal A: Hose Reel
          </button>
          <button
            type="button"
            onClick={() => setTab('B')}
            className={`rounded px-3 py-1.5 font-mono text-xs transition ${
              tab === 'B' ? 'bg-[#FFB020]/20 text-[#FFB020] font-semibold' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Proposal B: Auto Cut-Off
          </button>
        </div>
      </div>

      {tab === 'A' ? (
        <div className="mt-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded border border-[#00D4FF]/30 bg-[#00D4FF]/10 p-3.5">
            <div className="text-sm font-bold text-white">{proposalA.title}</div>
            <span className="font-mono text-[11px] text-[#00D4FF]">{proposalA.status}</span>
          </div>

          {/* Overhead Retractable Hose Reel Schematic SVG */}
          <div className="rounded border border-white/15 bg-black/65 p-4">
            <div className="font-mono text-[10px] uppercase text-zinc-400 mb-2">
              Illustrative Overhead Retractable Hose-Reel Arrangement
            </div>
            <svg viewBox="0 0 640 120" className="w-full h-auto max-h-32">
              <line x1="20" y1="22" x2="620" y2="22" stroke="#9CA3AF" strokeWidth="4" />
              <text x="24" y="14" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono">
                OVERHEAD SUPPORT / APPROVED BEAM STRUCTURE
              </text>
              <line x1="20" y1="45" x2="620" y2="45" stroke="#00D4FF" strokeWidth="3" />
              <text x="24" y="39" fill="#00D4FF" fontSize="10" fontFamily="JetBrains Mono">
                MAIN COMPRESSED-AIR LINE
              </text>
              {[160, 320, 480].map((cx, i) => (
                <g key={i}>
                  <line x1={cx} y1="22" x2={cx} y2="62" stroke="#FFB020" strokeWidth="2" />
                  <circle cx={cx} cy="72" r="18" fill="none" stroke="#FFB020" strokeWidth="3" />
                  <circle cx={cx} cy="72" r="5" fill="#FFB020" />
                  <line x1={cx} y1="90" x2={cx} y2="108" stroke="#F5F5F7" strokeWidth="2" strokeDasharray="3 3" />
                </g>
              ))}
            </svg>
          </div>

          {/* Observed Conditions */}
          <div className="grid gap-3 sm:grid-cols-2">
            {proposalA.observedConditions.map((oc) => (
              <div key={oc.condition} className="rounded border border-white/10 bg-white/[0.03] p-3">
                <div className="text-xs font-semibold text-[#FFB020]">{oc.condition}</div>
                <div className="mt-1 text-xs text-zinc-300">{oc.effect}</div>
              </div>
            ))}
          </div>

          {/* 4-Step Method & 3 Options */}
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded border border-white/10 bg-black/50 p-4">
              <div className="font-mono text-[11px] uppercase text-[#00D4FF] mb-2">Proposed 4-Step Method</div>
              <ul className="space-y-1.5 text-xs text-zinc-200">
                {proposalA.workflow.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>
            <div className="rounded border border-white/10 bg-black/50 p-4">
              <div className="font-mono text-[11px] uppercase text-[#00D4FF] mb-2">System Options Compared</div>
              <div className="space-y-2 text-xs">
                {proposalA.optionsCompared.map((o) => (
                  <div key={o.option} className="border-b border-white/10 pb-1.5 last:border-none">
                    <span className="font-semibold text-white">{o.option}: </span>
                    <span className="text-zinc-300">{o.assessment}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 8-Step Pilot Implementation Plan */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-white/15 font-mono text-[11px] uppercase text-zinc-400">
                  <th className="py-2 pr-3">Pilot Step</th>
                  <th className="py-2 pr-3">Activity</th>
                  <th className="py-2">What to Confirm</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {proposalA.pilotPlan.map((row) => (
                  <tr key={row.step}>
                    <td className="py-2 pr-3 font-mono text-[#00D4FF] whitespace-nowrap">{row.step}</td>
                    <td className="py-2 pr-3 text-white">{row.activity}</td>
                    <td className="py-2 text-zinc-300">{row.confirm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Safety Checks & Reference */}
          <div className="rounded border border-[#FFB020]/30 bg-[#FFB020]/10 p-4 text-xs text-zinc-200 space-y-1.5">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase text-[#FFB020]">
              <ShieldAlert className="h-4 w-4" />
              <span>Technical &amp; Safety Checks</span>
            </div>
            {proposalA.safetyChecks.map((s) => (
              <div key={s}>• {s}</div>
            ))}
            <div className="pt-2 font-mono text-[11px] text-zinc-400">
              Reference: {proposalA.referenceVideo.label} — {proposalA.referenceVideo.note}
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded border border-[#FFB020]/35 bg-[#FFB020]/10 p-3.5">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <Zap className="h-4 w-4 text-[#FFB020]" />
              <span>{proposalB.title}</span>
            </div>
            <span className="font-mono text-[11px] text-[#FFB020]">{proposalB.status}</span>
          </div>

          <p className="text-xs leading-relaxed text-zinc-200">{proposalB.concept}</p>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded border border-white/10 bg-black/50 p-4">
              <div className="font-mono text-[11px] uppercase text-[#00D4FF] mb-2">Possible Operating Sequence</div>
              <ul className="space-y-2 text-xs text-zinc-200">
                {proposalB.sequence.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div className="rounded border border-white/10 bg-black/50 p-4">
              <div className="font-mono text-[11px] uppercase text-[#FFB020] mb-2">
                Feasibility &amp; EHS Investigation Checklist
              </div>
              <ul className="space-y-2 text-xs text-zinc-300">
                {proposalB.reviewChecklist.map((c) => (
                  <li key={c}>• {c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
