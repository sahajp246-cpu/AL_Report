import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Wrench } from 'lucide-react';
import { TRIM_TOOLS, ToolItem } from '../../data/reportData';

export function ToolRack() {
  const [selected, setSelected] = useState<ToolItem>(TRIM_TOOLS[2]); // Sikaflex 263 Black default

  return (
    <section id="trim-tools" className="glass-panel rounded-lg p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#00D4FF]">
            <Wrench className="h-4 w-4" />
            <span>Section 2.3 — Interactive Trim Line Tool Rack</span>
          </div>
          <h2 className="mt-1 text-2xl font-bold text-white">Tools, Equipment &amp; Consumables Pegboard</h2>
        </div>
        <span className="font-mono text-[11px] text-zinc-400">Click any item to inspect CTQ &amp; safety</span>
      </div>

      {/* Industrial Pegboard Grid */}
      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
        {TRIM_TOOLS.map((tool) => {
          const isActive = selected.id === tool.id;
          return (
            <button
              key={tool.id}
              type="button"
              onClick={() => setSelected(tool)}
              className={`group rounded-md border p-3 text-left transition ${
                isActive
                  ? 'border-[#00D4FF] bg-[#00D4FF]/15 shadow-[0_0_20px_rgba(0,212,255,0.15)]'
                  : 'border-white/15 bg-black/50 hover:border-white/35 hover:bg-white/[0.04]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                  {tool.category.split(' ')[0]}
                </span>
                <span
                  className={`h-2 w-2 rounded-full ${
                    isActive ? 'bg-[#00D4FF]' : 'bg-zinc-600 group-hover:bg-zinc-400'
                  }`}
                />
              </div>
              <div className="mt-1.5 text-xs font-bold text-white leading-snug">{tool.name}</div>
              <div className="mt-1 font-mono text-[10px] text-[#FFB020]">{tool.stages}</div>
            </button>
          );
        })}
      </div>

      {/* Selected Tool Inspection Panel */}
      <div className="mt-5 rounded-md border border-[#00D4FF]/40 bg-black/70 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#00D4FF]">
              {selected.category} • {selected.stages}
            </span>
            <h3 className="text-lg font-bold text-white">{selected.name}</h3>
          </div>
          <span className="rounded border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-zinc-300">
            Station SOP Controlling
          </span>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div>
            <div className="font-mono text-[10px] uppercase text-zinc-400">Purpose</div>
            <p className="mt-1 text-xs leading-relaxed text-zinc-200">{selected.purpose}</p>
          </div>
          <div>
            <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-[#10B981]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>CTQ Control Point</span>
            </div>
            <p className="mt-1 font-mono text-xs leading-relaxed text-[#FFB020]">{selected.controlPoint}</p>
          </div>
          <div>
            <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-[#FFB020]">
              <AlertTriangle className="h-3.5 w-3.5" />
              <span>Chemical / PPE Safety Note</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-zinc-300">{selected.safetyNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
