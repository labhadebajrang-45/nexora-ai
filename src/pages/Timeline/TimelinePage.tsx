import { lazy, Suspense, useState } from 'react';
import { Compass, Info } from 'lucide-react';
import { TIMELINE_ENTRIES } from '@/data/timeline';
import { TimelineStatus } from '@/types';
import { Breadcrumbs } from '@/components/Navigation/Breadcrumbs';
import { ErrorBoundary } from '@/components/Shared/ErrorBoundary';
import { LoadingScreen } from '@/components/Shared/LoadingScreen';
import { useWebGLSupport } from '@/hooks/useWebGLSupport';

const TimelineScene = lazy(() =>
  import('@/three/Scene/TimelineScene').then((m) => ({ default: m.TimelineScene }))
);

const STATUS_META: Record<TimelineStatus, { label: string; badge: string }> = {
  documented_history: {
    label: 'Documented History',
    badge: 'bg-cyan-glow/15 text-cyan-glow border-cyan-glow/35',
  },
  current_research: {
    label: 'Current Research',
    badge: 'bg-electric-violet/20 text-purple-300 border-electric-violet/40',
  },
  future_scenario: {
    label: 'Speculative Scenario',
    badge: 'bg-amber-500/15 text-amber-200 border-amber-400/35',
  },
};

export function TimelinePage() {
  const webgl = useWebGLSupport();
  const [activeId, setActiveId] = useState(TIMELINE_ENTRIES[4].id);
  const [filter, setFilter] = useState<'all' | TimelineStatus>('all');

  const visibleEntries =
    filter === 'all'
      ? TIMELINE_ENTRIES
      : TIMELINE_ENTRIES.filter((e) => e.status === filter);

  const activeEntry =
    TIMELINE_ENTRIES.find((e) => e.id === activeId) ?? TIMELINE_ENTRIES[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Future Timeline' }]} />

      <div className="mt-6 max-w-3xl">
        <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-cyan-glow">
          <Compass className="w-3.5 h-3.5" /> Interactive 3D Chronology
        </span>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white mt-2">
          AI Evolution &amp; Future Timeline
        </h1>
        <p className="text-hologram/65 mt-3 leading-relaxed">
          Travel from the 1950 Turing Test to active research frontiers and possible scenarios beyond 2035. Solid nodes denote documented history; wireframe nodes indicate speculative scenarios.
        </p>
      </div>

      {/* 3D Interactive Timeline Ribbon */}
      {webgl && (
        <div className="mt-8 relative h-72 sm:h-80 rounded-3xl overflow-hidden glass-panel holo-border">
          <ErrorBoundary>
            <Suspense fallback={<LoadingScreen label="Rendering 3D timeline helix..." />}>
              <TimelineScene activeId={activeId} onSelect={setActiveId} />
            </Suspense>
          </ErrorBoundary>
          <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-hologram/70">
            <span className="px-3 py-1 rounded-full bg-void/80 border border-white/15">
              Click any 3D node • Drag to orbit
            </span>
            <span className="px-3 py-1 rounded-full bg-void/80 border border-cyan-glow/35 text-cyan-glow">
              Selected: {activeEntry.year} — {activeEntry.title}
            </span>
          </div>
        </div>
      )}

      {/* Legend & Filter Pills */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all', label: 'All Milestones' },
            { id: 'documented_history', label: 'Documented History' },
            { id: 'current_research', label: 'Current Research' },
            { id: 'future_scenario', label: 'Speculative Scenarios' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setFilter(opt.id as 'all' | TimelineStatus)}
              className={`px-3.5 py-2 rounded-full text-xs font-display font-medium transition-all ${
                filter === opt.id
                  ? 'bg-cyan-glow text-void shadow-cyan'
                  : 'bg-obsidian border border-white/10 text-hologram/70 hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="inline-flex items-center gap-2 text-xs text-hologram/55">
          <Info className="w-3.5 h-3.5 text-amber-300" />
          <span>Future scenarios are possibilities—not guaranteed predictions.</span>
        </div>
      </div>

      {/* Scrollable Vertical Timeline */}
      <div className="mt-10 relative border-l border-cyan-glow/25 ml-3 sm:ml-6 pl-6 sm:pl-10 space-y-6">
        {visibleEntries.map((entry) => {
          const isActive = entry.id === activeId;
          const meta = STATUS_META[entry.status];
          return (
            <button
              key={entry.id}
              type="button"
              onClick={() => setActiveId(entry.id)}
              className={`relative block w-full text-left p-6 rounded-2xl transition-all border ${
                isActive
                  ? 'glass-panel border-cyan-glow shadow-cyan'
                  : 'bg-obsidian/70 border-white/10 hover:border-white/25'
              }`}
            >
              <span
                className="absolute -left-[33px] sm:-left-[49px] top-7 w-4 h-4 rounded-full border-2 border-void"
                style={{
                  backgroundColor: entry.color,
                  boxShadow: isActive ? `0 0 18px ${entry.color}` : 'none',
                }}
              />

              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="font-heading text-lg font-bold" style={{ color: entry.color }}>
                  {entry.year}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider border ${meta.badge}`}
                >
                  {meta.label}
                </span>
              </div>

              <h2 className="font-heading text-xl font-bold text-white">{entry.title}</h2>
              <p className="text-sm text-hologram/70 leading-relaxed mt-2">{entry.summary}</p>
              <p className="text-xs text-cyan-soft/85 mt-3">
                <strong>Significance:</strong> {entry.impact}
              </p>

              <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-hologram/45">
                <span>{entry.sourceNote}</span>
                {entry.keyFigures && <span>{entry.keyFigures.join(' • ')}</span>}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
