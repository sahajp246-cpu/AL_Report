import { useEffect, useRef, useState } from 'react';
import { ArrowDown, Download, FileCode2 } from 'lucide-react';
import { BusCanvas } from './components/three/BusCanvas';
import { MainTabId, Navbar } from './components/layout/Navbar';
import { AboutAlTab } from './components/about/AboutAlTab';
import { TrimScrollytelling } from './components/trimline/TrimScrollytelling';
import { LearningsTab } from './components/learnings/LearningsTab';
import { PlantFlowTab } from './components/departments/PlantFlowTab';
import { MobileApp } from './components/mobile/MobileApp';
import { REPORT_META } from './data/reportData';
import { setSceneStage } from './store/useSceneStore';

const DOC_FILES = [
  { name: 'PRD.md', label: 'PRD' },
  { name: 'TRD.md', label: 'TRD' },
  { name: 'CONTENT_AUDIT.md', label: 'Content Audit' },
  { name: 'BUILD_GUIDE.md', label: 'Build Guide' },
];

export function App() {
  const [activeTab, setActiveTab] = useState<MainTabId>('trim');
  const workspaceRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  // Restore Hero 3D wireframe-to-solid orbit when scrolling back to the top
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio > 0.55) {
          setSceneStage('hero', 'hero', 1);
        }
      },
      { threshold: [0.55] }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleSelectTab = (tab: MainTabId, anchorId?: string) => {
    setActiveTab(tab);
    if (tab === 'about') setSceneStage('about', 'about', 1);
    if (tab === 'trim') setSceneStage('trim', 'trim-1', 0.4);
    if (tab === 'learnings') setSceneStage('learnings', 'learnings', 1);
    if (tab === 'plant') setSceneStage('plant', 'shop1-machine', 0.4);

    setTimeout(() => {
      if (anchorId) {
        const el = document.getElementById(anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      workspaceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleExplore = () => {
    setActiveTab('trim');
    setSceneStage('trim', 'trim-1', 0.35);
    workspaceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleGoHero = () => {
    setSceneStage('hero', 'hero', 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isScrollyTab = activeTab === 'trim' || activeTab === 'plant';

  return (
    <>
      {/* Dedicated Clean Mobile Website (< 768px) */}
      <div className="md:hidden">
        <MobileApp />
      </div>

      {/* Desktop / Tablet Full-Screen 3D AR Scrollytelling Website (>= 768px) */}
      <div className="hidden md:block min-h-screen cad-grid-bg text-[#F5F5F7]">
      {/* UNIFIED FULL-SCREEN 3D AR BUS BACKGROUND (Mobile + Desktop) */}
      <div className="fixed inset-0 z-0">
        <BusCanvas />
      </div>

      {/* HERO LANDING SECTION */}
      <section ref={heroRef} className="relative z-10 flex min-h-[94vh] flex-col justify-between px-4 py-6 sm:px-8 lg:px-12 pointer-events-none">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-zinc-400">
          <span>ASHOK LEYLAND • LUCKNOW PLANT</span>
          <span className="text-[#00D4FF]">AR 3D CONVEYOR • DEC 2026</span>
        </div>

        <div className="pointer-events-auto max-w-xl space-y-4 glass-translucent rounded-lg border-l-4 border-l-[#00D4FF] p-4 sm:p-7">
          <div className="inline-flex items-center gap-2 rounded border border-[#00D4FF]/40 bg-[#00D4FF]/10 px-2.5 py-1 font-mono text-[10px] sm:text-[11px] text-[#00D4FF]">
            WINTER INTERNSHIP REPORT • BIT MESRA
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            {REPORT_META.title}
          </h1>
          <p className="text-xs sm:text-sm text-zinc-200 font-medium">
            {REPORT_META.subtitle}
          </p>

          <div className="grid gap-1.5 sm:grid-cols-2 border-t border-white/10 pt-3 font-mono text-[10px] sm:text-[11px] text-zinc-300">
            <div>
              <span className="text-zinc-500">BY: </span>
              <span className="text-white">{REPORT_META.preparedBy}</span>
            </div>
            <div>
              <span className="text-zinc-500">GUIDE: </span>
              <span className="text-[#FFB020]">{REPORT_META.guide}</span>
            </div>
            <div className="sm:col-span-2">
              <span className="text-zinc-500">EXPOSURE: </span>
              <span className="text-[#00D4FF]">{REPORT_META.exposure}</span>
            </div>
          </div>

          <div className="pt-1 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleExplore}
              className="inline-flex items-center gap-2 rounded bg-[#00D4FF] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-[#33ddff]"
            >
              <span>Explore Report</span>
              <ArrowDown className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="font-mono text-[10px] text-zinc-400">
          SCROLL TO BUILD THE BUS • USE BOTTOM-RIGHT HUD FOR X-RAY &amp; ORBIT
        </div>
      </section>

      {/* STICKY 4-TAB NAVIGATION */}
      <div ref={workspaceRef} />
      <Navbar activeTab={activeTab} onSelectTab={handleSelectTab} onGoHero={handleGoHero} />

      {/* MAIN CONTENT LAYER OVER UNIFIED 3D BACKGROUND */}
      <main className="relative z-10 mx-auto max-w-7xl px-3 py-6 sm:px-6 lg:px-8 pointer-events-none">
        <div
          className={`pointer-events-auto w-full space-y-8 ${
            isScrollyTab ? '' : 'lg:w-[68%] xl:w-[64%]'
          }`}
        >
          {activeTab === 'about' && <AboutAlTab />}
          {activeTab === 'trim' && <TrimScrollytelling />}
          {activeTab === 'learnings' && <LearningsTab />}
          {activeTab === 'plant' && (
            <PlantFlowTab onJumpToTrim={() => handleSelectTab('trim', 'trim-stages')} />
          )}

          {/* FOOTER WITH DOWNLOADABLE DOCS PACK */}
          <footer className="glass-dossier rounded-lg p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#00D4FF]">
                <FileCode2 className="h-4 w-4" />
                <span>Download Project Documentation Pack</span>
              </div>
              <span className="font-mono text-[10px] text-zinc-400">
                Sahaj Pharkya • BIT Mesra • Dec 2026
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {DOC_FILES.map((doc) => (
                <a
                  key={doc.name}
                  href={`/docs/${doc.name}`}
                  download={doc.name}
                  className="inline-flex items-center gap-1.5 rounded border border-white/15 bg-black/60 px-3 py-1.5 font-mono text-xs text-zinc-200 hover:border-[#00D4FF] hover:text-[#00D4FF] transition"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{doc.label}</span>
                </a>
              ))}
            </div>
          </footer>
        </div>
      </main>
      </div>
    </>
  );
}

export default App;
