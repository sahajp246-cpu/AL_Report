import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { IMPROVEMENT_PROJECTS } from '../../data/reportData';

type FilterCat = 'ALL' | 'Q' | 'C' | 'D' | 'M' | '5S';

const FILTERS: { id: FilterCat; label: string }[] = [
  { id: 'ALL', label: 'All Projects' },
  { id: 'Q', label: 'Q-Kaizen (Quality)' },
  { id: 'C', label: 'C-Kaizen (Cost)' },
  { id: 'D', label: 'D-Kaizen (Delivery)' },
  { id: 'M', label: 'M-Kaizen (Ergonomics/Safety)' },
  { id: '5S', label: '5S / EHS' },
];

export function KaizenProjects() {
  const [filter, setFilter] = useState<FilterCat>('ALL');
  const [viewMode, setViewMode] = useState<Record<number, 'before' | 'after'>>({});

  const visibleProjects =
    filter === 'ALL'
      ? IMPROVEMENT_PROJECTS
      : IMPROVEMENT_PROJECTS.filter((p) => p.kaizenCategories.includes(filter));

  return (
    <section id="trim-kaizen" className="glass-panel rounded-lg p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#00D4FF]">
            <Sparkles className="h-4 w-4" />
            <span>Sections 2.7 – 2.9 — Continuous Improvement &amp; Kaizen</span>
          </div>
          <h2 className="mt-1 text-2xl font-bold text-white">Shop-Floor Improvement Projects</h2>
        </div>
      </div>

      {/* Kaizen Pillar Filter Pills */}
      <div className="mt-4 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`rounded px-3 py-1.5 font-mono text-[11px] border transition ${
              filter === f.id
                ? 'border-[#00D4FF] bg-[#00D4FF]/15 text-[#00D4FF]'
                : 'border-white/15 bg-black/40 text-zinc-300 hover:border-white/35'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Before / After Toggle Cards */}
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {visibleProjects.map((proj) => {
          const mode = viewMode[proj.id] ?? 'after';
          return (
            <div
              key={proj.id}
              className="flex flex-col justify-between rounded-md border border-white/15 bg-black/55 p-4"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase text-zinc-400">
                    Project #{proj.id} • {proj.sourceGroup}
                  </span>
                  <div className="flex gap-1">
                    {proj.kaizenCategories.map((c) => (
                      <span
                        key={c}
                        className="rounded border border-[#00D4FF]/40 bg-[#00D4FF]/10 px-1.5 py-0.5 font-mono text-[10px] text-[#00D4FF]"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="mt-2 text-sm font-bold text-white">{proj.title}</h3>

                {proj.metricHighlight && (
                  <div className="mt-2 inline-block rounded border border-[#10B981]/40 bg-[#10B981]/10 px-2 py-0.5 font-mono text-[11px] text-[#10B981]">
                    {proj.metricHighlight}
                  </div>
                )}

                {/* Before / After Toggle */}
                <div className="mt-3 flex rounded border border-white/15 bg-black/60 p-0.5">
                  <button
                    type="button"
                    onClick={() => setViewMode((prev) => ({ ...prev, [proj.id]: 'before' }))}
                    className={`flex-1 rounded py-1 font-mono text-[11px] transition ${
                      mode === 'before'
                        ? 'bg-[#FFB020]/20 text-[#FFB020] font-semibold'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    BEFORE
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode((prev) => ({ ...prev, [proj.id]: 'after' }))}
                    className={`flex-1 rounded py-1 font-mono text-[11px] transition ${
                      mode === 'after'
                        ? 'bg-[#10B981]/20 text-[#10B981] font-semibold'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    AFTER
                  </button>
                </div>

                <ul className="mt-3 space-y-1.5 text-xs text-zinc-200 leading-relaxed">
                  {(mode === 'before' ? proj.before : proj.after).map((line, i) => (
                    <li key={i} className="flex gap-2">
                      <span className={mode === 'before' ? 'text-[#FFB020]' : 'text-[#10B981]'}>•</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-3 border-t border-white/10 pt-2.5 font-mono text-[10px] text-zinc-400">
                Focus: {proj.focus}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
