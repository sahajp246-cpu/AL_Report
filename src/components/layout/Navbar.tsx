import { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';

export type MainTabId = 'about' | 'trim' | 'learnings' | 'plant';

interface NavDropdownItem {
  label: string;
  anchorId: string;
}

interface NavTab {
  id: MainTabId;
  num: string;
  label: string;
  shortLabel: string;
  items: NavDropdownItem[];
}

export const NAV_TABS: NavTab[] = [
  {
    id: 'about',
    num: '01',
    label: 'About AL',
    shortLabel: 'About AL',
    items: [
      { label: '1.1 Company & Lucknow Plant', anchorId: 'about-company' },
      { label: '1.2 Manufacturing Systems (MPAS, AMR, CNC)', anchorId: 'about-systems' },
      { label: '1.3 Bus-Body Materials', anchorId: 'about-materials' },
      { label: '1.4 Suppliers & FIFO Stores', anchorId: 'about-suppliers' },
    ],
  },
  {
    id: 'trim',
    num: '02',
    label: 'My Department (Trim Line)',
    shortLabel: 'Trim Line',
    items: [
      { label: '2.1 Overview & Contribution', anchorId: 'trim-overview' },
      { label: '2.2 Interactive Tool Rack', anchorId: 'trim-tools' },
      { label: '2.3 Stages 1–9 (3D Scrollytelling)', anchorId: 'trim-stages' },
      { label: '2.4 Quality Gates & CTQ Matrix', anchorId: 'trim-gates' },
      { label: '2.5 Continuous Improvement Projects', anchorId: 'trim-kaizen' },
      { label: '2.6 Trim Line Proposals (A & B)', anchorId: 'trim-proposals' },
    ],
  },
  {
    id: 'learnings',
    num: '03',
    label: 'My Learnings',
    shortLabel: 'Learnings',
    items: [
      { label: '3.1 BECC & Control Boards', anchorId: 'learnings-becc' },
      { label: '3.2 OOE, OEE, PEE & TEEP Waterfall', anchorId: 'learnings-oee' },
      { label: '3.3 Safety/Quality KPIs, Kaizen & 5S', anchorId: 'learnings-kpis' },
      { label: '3.4 ALPS & Plant Head Objectives', anchorId: 'learnings-alps' },
      { label: '3.5 Nalanda & CMVR / AIS Matrix', anchorId: 'learnings-cmvr' },
    ],
  },
  {
    id: 'plant',
    num: '04',
    label: 'Other Departments',
    shortLabel: 'Plant Flow',
    items: [
      { label: '4.1 Shop 1 (Machine, Frame, Structure, Panel)', anchorId: 'plant-shop1' },
      { label: '4.2 Shop 2 (Chassis, Paint, Trim)', anchorId: 'plant-shop2' },
      { label: '4.3 Shop 3 (VTS Testing)', anchorId: 'plant-shop3' },
      { label: '4.4 Dept Flow & Consolidated Appendix', anchorId: 'plant-appendix' },
    ],
  },
];

interface NavbarProps {
  activeTab: MainTabId;
  onSelectTab: (tab: MainTabId, anchorId?: string) => void;
  onGoHero: () => void;
}

export function Navbar({ activeTab, onSelectTab, onGoHero }: NavbarProps) {
  const [openDropdown, setOpenDropdown] = useState<MainTabId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-white/15 bg-[#0A0A0B]/92 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6">
        <button
          type="button"
          onClick={onGoHero}
          className="flex items-center gap-2.5 text-left group"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#00D4FF]/50 bg-[#00D4FF]/10 font-mono text-xs font-bold text-[#00D4FF]">
            AL
          </span>
          <div>
            <div className="text-sm font-bold tracking-wider text-white group-hover:text-[#00D4FF] transition">
              SAHAJ&apos;S REPORT
            </div>
            <div className="hidden sm:block font-mono text-[10px] text-zinc-400">
              LUCKNOW PLANT • DEC 2026
            </div>
          </div>
        </button>

        {/* Desktop 4-Tab Nav with Hover Dropdowns */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <div
                key={tab.id}
                className="relative"
                onMouseEnter={() => setOpenDropdown(tab.id)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelectTab(tab.id);
                    setOpenDropdown(null);
                  }}
                  className={`flex items-center gap-1.5 rounded px-3 py-2 text-xs font-semibold tracking-wide transition ${
                    isActive
                      ? 'bg-white/10 text-[#00D4FF] border border-[#00D4FF]/40'
                      : 'text-zinc-300 hover:bg-white/5 hover:text-white border border-transparent'
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-70">{tab.num}</span>
                  <span>{tab.label}</span>
                  <ChevronDown className="h-3.5 w-3.5 opacity-60" />
                </button>

                {openDropdown === tab.id && (
                  <div className="absolute left-0 top-full pt-1.5 w-72 z-50">
                    <div className="glass-panel-strong rounded-md p-1.5 shadow-2xl">
                      {tab.items.map((item) => (
                        <button
                          key={item.anchorId}
                          type="button"
                          onClick={() => {
                            onSelectTab(tab.id, item.anchorId);
                            setOpenDropdown(null);
                          }}
                          className="w-full rounded px-3 py-2 text-left text-xs text-zinc-300 hover:bg-[#00D4FF]/15 hover:text-[#00D4FF] transition"
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden rounded border border-white/15 p-2 text-zinc-200 hover:border-[#00D4FF]"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Tap Accordion Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-white/15 bg-[#0A0A0B]/98 px-4 py-3 max-h-[75vh] overflow-y-auto">
          <div className="space-y-2">
            {NAV_TABS.map((tab) => (
              <div key={tab.id} className="rounded border border-white/10 bg-white/[0.02]">
                <button
                  type="button"
                  onClick={() => {
                    onSelectTab(tab.id);
                    setMobileOpen(false);
                  }}
                  className={`flex w-full items-center justify-between px-3 py-2.5 text-left text-xs font-semibold ${
                    activeTab === tab.id ? 'text-[#00D4FF]' : 'text-zinc-200'
                  }`}
                >
                  <span>
                    <span className="font-mono mr-2 opacity-60">{tab.num}</span>
                    {tab.label}
                  </span>
                </button>
                <div className="border-t border-white/5 px-3 py-1.5 space-y-1">
                  {tab.items.map((item) => (
                    <button
                      key={item.anchorId}
                      type="button"
                      onClick={() => {
                        onSelectTab(tab.id, item.anchorId);
                        setMobileOpen(false);
                      }}
                      className="block w-full py-1 text-left font-mono text-[11px] text-zinc-400 hover:text-[#00D4FF]"
                    >
                      → {item.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
