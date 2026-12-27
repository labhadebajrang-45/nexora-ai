import { lazy, Suspense, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  HelpCircle,
  Pause,
  Play,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { TECHNOLOGIES } from '@/data/technologies';
import { Technology } from '@/types';
import { ErrorBoundary } from '@/components/Shared/ErrorBoundary';
import { LoadingScreen } from '@/components/Shared/LoadingScreen';
import { UniverseFallback2D } from '@/components/Universe/UniverseFallback2D';
import { useWebGLSupport } from '@/hooks/useWebGLSupport';

const UniverseScene = lazy(() =>
  import('@/three/Scene/UniverseScene').then((m) => ({ default: m.UniverseScene }))
);

export function UniversePage() {
  const navigate = useNavigate();
  const webgl = useWebGLSupport();
  const [hoveredTech, setHoveredTech] = useState<Technology | null>(null);
  const [search, setSearch] = useState('');
  const [paused, setPaused] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [showHelp, setShowHelp] = useState(true);

  const matchedTech = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return null;
    return (
      TECHNOLOGIES.find(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.shortName.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      ) ?? null
    );
  }, [search]);

  const activeInfo = hoveredTech || matchedTech;

  if (!webgl) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <UniverseFallback2D />
      </div>
    );
  }

  return (
    <div className="relative w-full h-screen min-h-[680px] overflow-hidden bg-void pt-16 md:pt-20">
      {/* 3D Canvas */}
      <div className="absolute inset-0 top-16 md:top-20">
        <ErrorBoundary fallback={<div className="p-8 pt-24 max-w-6xl mx-auto"><UniverseFallback2D /></div>}>
          <Suspense fallback={<LoadingScreen label="Calibrating 12 AI planetary orbits..." />}>
            <UniverseScene
              hoveredTech={hoveredTech}
              highlightedId={matchedTech?.id ?? null}
              paused={paused}
              resetSignal={resetSignal}
              onHover={setHoveredTech}
              onSelect={(tech) => navigate(`/technologies/${tech.slug}`)}
            />
          </Suspense>
        </ErrorBoundary>
      </div>

      {/* Top HUD Bar */}
      <div className="pointer-events-none relative z-20 max-w-7xl mx-auto px-4 sm:px-6 pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="pointer-events-auto glass-panel rounded-2xl px-4 py-3 border border-white/10">
          <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-cyan-glow">
            Interactive 3D Galaxy
          </div>
          <h1 className="font-heading text-lg sm:text-xl font-bold text-white leading-tight">
            NEXORA AI Universe
          </h1>
        </div>

        <div className="pointer-events-auto flex flex-wrap items-center gap-2">
          <div className="relative flex items-center">
            <Search className="w-3.5 h-3.5 text-cyan-glow absolute left-3 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Highlight a planet..."
              aria-label="Search technology planets"
              className="pl-9 pr-8 py-2 rounded-full bg-obsidian/85 backdrop-blur-xl border border-white/15 focus:border-cyan-glow focus:outline-none text-xs text-white placeholder:text-hologram/40 w-44 sm:w-56"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute right-2.5 text-hologram/50 hover:text-white"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full glass-panel border border-white/15 hover:border-cyan-glow/50 text-xs font-mono text-white transition-colors"
            title={paused ? 'Resume orbits' : 'Pause orbits'}
          >
            {paused ? <Play className="w-3.5 h-3.5 text-cyan-glow" /> : <Pause className="w-3.5 h-3.5 text-cyan-glow" />}
            <span className="hidden sm:inline">{paused ? 'Resume' : 'Pause'}</span>
          </button>

          <button
            type="button"
            onClick={() => setResetSignal((s) => s + 1)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full glass-panel border border-white/15 hover:border-cyan-glow/50 text-xs font-mono text-white transition-colors"
            title="Reset camera view"
          >
            <RotateCcw className="w-3.5 h-3.5 text-cyan-glow" />
            <span className="hidden sm:inline">Reset View</span>
          </button>

          <button
            type="button"
            onClick={() => setShowHelp((h) => !h)}
            className="p-2 rounded-full glass-panel border border-white/15 hover:border-cyan-glow/50 text-cyan-glow"
            aria-label="Toggle navigation instructions"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Hovered / Searched Planet Info Panel */}
      <AnimatePresence>
        {activeInfo && (
          <motion.div
            key={activeInfo.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="pointer-events-auto fixed bottom-6 left-4 sm:left-6 z-20 w-[calc(100%-2rem)] sm:w-96 glass-panel holo-border rounded-2xl p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className="text-[10px] font-mono uppercase tracking-[0.22em]"
                style={{ color: activeInfo.accentColor }}
              >
                {activeInfo.category} • {activeInfo.maturity}
              </span>
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{
                  backgroundColor: activeInfo.accentColor,
                  boxShadow: `0 0 12px ${activeInfo.accentColor}`,
                }}
              />
            </div>
            <h2 className="font-heading text-xl font-bold text-white mt-1.5">
              {activeInfo.name}
            </h2>
            <p className="text-xs text-hologram/70 leading-relaxed mt-2">
              {activeInfo.summary}
            </p>
            <button
              type="button"
              onClick={() => navigate(`/technologies/${activeInfo.slug}`)}
              className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-cyan-glow/15 border border-cyan-glow/40 hover:bg-cyan-glow hover:text-void text-xs font-display font-semibold uppercase tracking-wider text-cyan-glow transition-all"
            >
              <span>Open World Dossier</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation Instructions Overlay */}
      <AnimatePresence>
        {showHelp && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="pointer-events-auto hidden md:block fixed bottom-6 right-6 z-20 w-72 glass-panel rounded-2xl p-4 border border-white/10"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-cyan-glow">
                Navigation Controls
              </span>
              <button
                type="button"
                onClick={() => setShowHelp(false)}
                className="text-hologram/45 hover:text-white"
                aria-label="Hide instructions"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <ul className="space-y-1.5 text-[11px] font-mono text-hologram/65">
              <li>• Drag to rotate the galaxy</li>
              <li>• Scroll / pinch to zoom in & out</li>
              <li>• Hover any planet for telemetry</li>
              <li>• Click a planet to open its page</li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Planet Directory Strip on Desktop */}
      <div className="pointer-events-auto hidden xl:flex flex-col gap-1 fixed left-6 top-1/2 -translate-y-1/2 z-20 max-h-[60vh] overflow-y-auto pr-1">
        {TECHNOLOGIES.map((tech) => (
          <button
            key={tech.id}
            type="button"
            onMouseEnter={() => setHoveredTech(tech)}
            onMouseLeave={() => setHoveredTech(null)}
            onClick={() => navigate(`/technologies/${tech.slug}`)}
            className={`text-left px-3 py-1.5 rounded-lg text-[11px] font-mono flex items-center gap-2 transition-all border ${
              activeInfo?.id === tech.id
                ? 'bg-obsidian/95 border-cyan-glow/50 text-white'
                : 'bg-void/50 border-transparent text-hologram/55 hover:text-white hover:bg-obsidian/70'
            }`}
          >
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: tech.accentColor }}
            />
            <span className="truncate">{tech.shortName}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
