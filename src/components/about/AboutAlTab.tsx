import { useState } from 'react';
import { Building2, ChevronDown, ChevronUp, Cpu, Layers, PackageCheck, Search, ShieldCheck } from 'lucide-react';
import { COMPANY_PROFILE, MANUFACTURING_SYSTEMS, MATERIAL_COMPOSITION, SUPPLIERS } from '../../data/reportData';

export function AboutAlTab() {
  const [openSystem, setOpenSystem] = useState<string>('mpas');
  const [matSearch, setMatSearch] = useState('');
  const [supSearch, setSupSearch] = useState('');

  const filteredMaterials = MATERIAL_COMPOSITION.filter(
    (m) =>
      m.area.toLowerCase().includes(matSearch.toLowerCase()) ||
      m.material.toLowerCase().includes(matSearch.toLowerCase()) ||
      m.controls.toLowerCase().includes(matSearch.toLowerCase())
  );

  const filteredSuppliers = SUPPLIERS.filter(
    (s) =>
      s.supplier.toLowerCase().includes(supSearch.toLowerCase()) ||
      s.component.toLowerCase().includes(supSearch.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* 1.1 Company Profile & Lucknow Plant */}
      <section id="about-company" className="glass-panel rounded-lg border-l-4 border-l-[#00D4FF] p-5 sm:p-7">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#00D4FF]">
          <Building2 className="h-4 w-4" />
          <span>Section 1.1 — Company Profile &amp; Lucknow Plant</span>
        </div>
        <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
          Ashok Leyland — Legacy to Clean Mobility
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-300">
          Established in <strong className="text-white">{COMPANY_PROFILE.established}</strong> and headquartered in{' '}
          <strong className="text-white">{COMPANY_PROFILE.headquarters}</strong>, Ashok Leyland operates across{' '}
          <strong className="text-white">{COMPANY_PROFILE.globalReach}</strong>. {COMPANY_PROFILE.rankings}{' '}
          {COMPANY_PROFILE.milestones}
        </p>

        {/* Brand Philosophy Strip */}
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded border border-white/10 bg-white/[0.03] p-3.5">
            <div className="font-mono text-[10px] uppercase text-zinc-400">Purpose</div>
            <div className="mt-1 text-sm font-semibold text-white">&ldquo;{COMPANY_PROFILE.purpose}&rdquo;</div>
          </div>
          <div className="rounded border border-white/10 bg-white/[0.03] p-3.5">
            <div className="font-mono text-[10px] uppercase text-zinc-400">Brand Tagline</div>
            <div className="mt-1 text-sm font-semibold text-[#00D4FF]">&ldquo;{COMPANY_PROFILE.tagline}&rdquo;</div>
          </div>
          <div className="rounded border border-white/10 bg-white/[0.03] p-3.5">
            <div className="font-mono text-[10px] uppercase text-zinc-400">Customer-First Philosophy</div>
            <div className="mt-1 text-sm font-semibold text-[#FFB020]">&ldquo;{COMPANY_PROFILE.customerPhilosophy}&rdquo;</div>
          </div>
        </div>

        {/* Lucknow Greenfield Plant */}
        <div className="mt-6 rounded-md border border-white/15 bg-black/50 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-bold text-white">Lucknow Greenfield Plant</h3>
            <span className="rounded border border-[#10B981]/40 bg-[#10B981]/10 px-2.5 py-0.5 font-mono text-xs text-[#10B981]">
              Inaugurated {COMPANY_PROFILE.lucknowPlant.inaugurationDate}
            </span>
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 font-mono text-xs">
            <div className="rounded border border-white/10 p-3">
              <div className="text-zinc-400">LOCATION</div>
              <div className="mt-1 text-zinc-100">{COMPANY_PROFILE.lucknowPlant.location}</div>
            </div>
            <div className="rounded border border-white/10 p-3">
              <div className="text-zinc-400">FOOTPRINT</div>
              <div className="mt-1 text-zinc-100">{COMPANY_PROFILE.lucknowPlant.area}</div>
            </div>
            <div className="rounded border border-white/10 p-3">
              <div className="text-zinc-400">INITIAL CAPACITY</div>
              <div className="mt-1 text-[#00D4FF]">{COMPANY_PROFILE.lucknowPlant.initialCapacity}</div>
            </div>
            <div className="rounded border border-white/10 p-3">
              <div className="text-zinc-400">PHASED AMBITION</div>
              <div className="mt-1 text-[#FFB020]">{COMPANY_PROFILE.lucknowPlant.phasedCapacity}</div>
            </div>
          </div>
          <div className="mt-4">
            <div className="font-mono text-[11px] uppercase text-zinc-400 mb-2">
              Green Manufacturing, EV Priority &amp; Traceability
            </div>
            <div className="flex flex-wrap gap-2">
              {COMPANY_PROFILE.lucknowPlant.sustainability.map((feat) => (
                <span
                  key={feat}
                  className="rounded border border-white/15 bg-white/[0.04] px-2.5 py-1 text-xs text-zinc-200"
                >
                  ✓ {feat}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 1.2 State-of-the-Art Manufacturing Systems */}
      <section id="about-systems" className="glass-panel rounded-lg p-5 sm:p-7">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#00D4FF]">
          <Cpu className="h-4 w-4" />
          <span>Section 1.2 — State-of-the-Art Manufacturing Systems</span>
        </div>
        <h2 className="mt-2 text-2xl font-bold text-white">Plant Automation &amp; Digital Assurance</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {MANUFACTURING_SYSTEMS.map((sys) => {
            const isOpen = openSystem === sys.id;
            return (
              <div
                key={sys.id}
                className={`rounded-md border transition ${
                  isOpen ? 'border-[#00D4FF]/60 bg-[#00D4FF]/[0.05]' : 'border-white/10 bg-white/[0.02]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenSystem(isOpen ? '' : sys.id)}
                  className="flex w-full items-start justify-between gap-3 p-4 text-left"
                >
                  <div>
                    <div className="text-sm font-bold text-white">{sys.name}</div>
                    <div className="mt-0.5 font-mono text-[11px] text-[#00D4FF]">{sys.short}</div>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 shrink-0 text-[#00D4FF]" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0 text-zinc-400" />
                  )}
                </button>
                {isOpen && (
                  <div className="border-t border-white/10 px-4 pb-4 pt-3 space-y-3">
                    <p className="text-xs leading-relaxed text-zinc-300">{sys.summary}</p>
                    <div className="space-y-2">
                      {sys.layers.map((l) => (
                        <div key={l.layer} className="rounded border border-white/10 bg-black/50 p-2.5">
                          <div className="font-mono text-[10px] uppercase text-[#FFB020]">{l.layer}</div>
                          <div className="mt-0.5 text-xs text-zinc-200">{l.items}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 1.3 Bus-Body Material Composition */}
      <section id="about-materials" className="glass-panel rounded-lg p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#00D4FF]">
              <Layers className="h-4 w-4" />
              <span>Section 1.3 — Bus-Body Material Composition</span>
            </div>
            <h2 className="mt-1 text-2xl font-bold text-white">Structural, Glazing &amp; Trim Materials</h2>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={matSearch}
              onChange={(e) => setMatSearch(e.target.value)}
              placeholder="Filter materials..."
              className="w-full rounded border border-white/15 bg-black/60 py-2 pl-9 pr-3 text-xs text-white placeholder:text-zinc-500 focus:border-[#00D4FF] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4 rounded border border-[#FFB020]/30 bg-[#FFB020]/10 p-3 font-mono text-[11px] text-[#FFB020]">
          Material abbreviations recorded: PPGI – Pre-Painted Galvanized Iron | FRP – Fibre-Reinforced Plastic | ABS – Acrylonitrile Butadiene Styrene | AFR – retained verbatim per plant notes (exact expansion per part drawing).
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-white/15 font-mono text-[11px] uppercase text-zinc-400">
                <th className="py-2.5 pr-4">Bus-Body Area</th>
                <th className="py-2.5 pr-4">Material Recorded</th>
                <th className="py-2.5">Engineering Purpose &amp; Controls</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {filteredMaterials.map((row) => (
                <tr key={row.area} className="hover:bg-white/[0.02]">
                  <td className="py-3 pr-4 font-semibold text-white whitespace-nowrap">{row.area}</td>
                  <td className="py-3 pr-4 font-mono text-[11px] text-[#00D4FF]">{row.material}</td>
                  <td className="py-3 text-zinc-300">{row.controls}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 1.4 Suppliers & FIFO Stores */}
      <section id="about-suppliers" className="glass-panel rounded-lg p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#00D4FF]">
              <PackageCheck className="h-4 w-4" />
              <span>Section 1.4 &amp; 1.5 — Suppliers &amp; FIFO Stores</span>
            </div>
            <h2 className="mt-1 text-2xl font-bold text-white">Noted Suppliers &amp; Stores Discipline</h2>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={supSearch}
              onChange={(e) => setSupSearch(e.target.value)}
              placeholder="Search supplier or item..."
              className="w-full rounded border border-white/15 bg-black/60 py-2 pl-9 pr-3 text-xs text-white placeholder:text-zinc-500 focus:border-[#00D4FF] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSuppliers.map((s) => (
            <div key={s.supplier} className="rounded border border-white/10 bg-white/[0.03] p-3.5">
              <div className="text-xs font-bold text-white">{s.supplier}</div>
              <div className="mt-1 font-mono text-[11px] text-[#00D4FF]">{s.component}</div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-start gap-3 rounded border border-[#10B981]/35 bg-[#10B981]/10 p-4">
          <ShieldCheck className="h-5 w-5 shrink-0 text-[#10B981] mt-0.5" />
          <div className="text-xs text-zinc-200 leading-relaxed">
            <strong className="text-[#10B981]">FIFO (First In, First Out) Store Discipline:</strong> Applied across store areas to maintain stock rotation, traceability, and orderly line-side material issue. Manufacturing quality is built into each process through equipment capability, dimensional control, inspection, and feedback.
          </div>
        </div>
      </section>
    </div>
  );
}
