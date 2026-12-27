import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  FlaskConical,
  Orbit,
  Radar,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { TECHNOLOGIES } from '@/data/technologies';
import { DISCOVERIES } from '@/data/discoveries';
import { TIMELINE_ENTRIES } from '@/data/timeline';

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
}

interface SearchHit {
  id: string;
  title: string;
  subtitle: string;
  group: 'Technologies' | 'AI Lab' | 'Discoveries' | 'Timeline';
  route: string;
  accent: string;
}

const LAB_ITEMS: SearchHit[] = [
  {
    id: 'lab-nn',
    title: 'Neural Network Visualizer',
    subtitle: 'Interactive live backpropagation & forward-pass decision boundary trainer',
    group: 'AI Lab',
    route: '/lab?demo=neural-network',
    accent: '#00f0ff',
  },
  {
    id: 'lab-img',
    title: 'Image Recognition Demo',
    subtitle: 'Upload an image for TensorFlow.js MobileNet classification & pixel diagnostics',
    group: 'AI Lab',
    route: '/lab?demo=image-recognition',
    accent: '#38bdf8',
  },
  {
    id: 'lab-text',
    title: 'AI Text Playground',
    subtitle: 'Client-side NLP tokenizer, readability, sentiment & entity analyzer',
    group: 'AI Lab',
    route: '/lab?demo=text-playground',
    accent: '#a855f7',
  },
  {
    id: 'lab-cv',
    title: 'Computer Vision Explorer',
    subtitle: 'Real-time Canvas convolution kernels, Sobel edges & thresholding',
    group: 'AI Lab',
    route: '/lab?demo=computer-vision',
    accent: '#22d3ee',
  },
  {
    id: 'lab-agent',
    title: 'AI Agent Workflow Simulator',
    subtitle: 'Interactive planner, tool-execution trace & self-verification loop',
    group: 'AI Lab',
    route: '/lab?demo=agent-simulator',
    accent: '#818cf8',
  },
];

export function GlobalSearchModal({ open, onClose }: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const allHits = useMemo<SearchHit[]>(() => {
    const techHits: SearchHit[] = TECHNOLOGIES.map((t) => ({
      id: `tech-${t.id}`,
      title: t.name,
      subtitle: `${t.category} • ${t.tagline}`,
      group: 'Technologies',
      route: `/technologies/${t.slug}`,
      accent: t.accentColor,
    }));

    const discHits: SearchHit[] = DISCOVERIES.map((d) => ({
      id: `disc-${d.id}`,
      title: d.title,
      subtitle: `${d.source} • ${d.date}`,
      group: 'Discoveries',
      route: `/discoveries?q=${encodeURIComponent(d.title.slice(0, 24))}`,
      accent: '#38bdf8',
    }));

    const timeHits: SearchHit[] = TIMELINE_ENTRIES.map((e) => ({
      id: `time-${e.id}`,
      title: `${e.year} — ${e.title}`,
      subtitle: e.summary,
      group: 'Timeline',
      route: '/timeline',
      accent: e.color,
    }));

    return [...techHits, ...LAB_ITEMS, ...discHits, ...timeHits];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return allHits.slice(0, 10);
    }
    return allHits
      .filter(
        (h) =>
          h.title.toLowerCase().includes(q) ||
          h.subtitle.toLowerCase().includes(q) ||
          h.group.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [query, allHits]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, Math.max(filtered.length - 1, 0)));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        navigate(filtered[activeIndex].route);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIndex, navigate, onClose]);

  const iconForGroup = (group: SearchHit['group']) => {
    switch (group) {
      case 'Technologies':
        return <Orbit className="w-4 h-4" />;
      case 'AI Lab':
        return <FlaskConical className="w-4 h-4" />;
      case 'Discoveries':
        return <Radar className="w-4 h-4" />;
      default:
        return <Compass className="w-4 h-4" />;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-void/80 backdrop-blur-xl flex items-start justify-center pt-[12vh] px-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Search NEXORA AI"
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-2xl glass-panel holo-border rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
              <Search className="w-5 h-5 text-cyan-glow shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search AI technologies, planets, lab demos, research papers..."
                className="w-full bg-transparent text-white placeholder:text-hologram/40 focus:outline-none text-sm sm:text-base font-sans"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg hover:bg-white/10 text-hologram/60 hover:text-white transition-colors"
                aria-label="Close search"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-12 text-center text-hologram/50 text-sm">
                  <Sparkles className="w-6 h-6 mx-auto mb-2 text-cyan-glow/50" />
                  No matches found for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                filtered.map((hit, idx) => (
                  <button
                    key={hit.id}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => {
                      navigate(hit.route);
                      onClose();
                    }}
                    className={`w-full text-left flex items-center gap-3.5 px-3.5 py-3 rounded-xl transition-colors ${
                      idx === activeIndex
                        ? 'bg-cyan-glow/12 border border-cyan-glow/30'
                        : 'hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border border-white/10 bg-obsidian"
                      style={{ color: hit.accent }}
                    >
                      {iconForGroup(hit.group)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-display font-medium text-sm text-white truncate">
                          {hit.title}
                        </span>
                        <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/5 text-hologram/60 shrink-0">
                          {hit.group}
                        </span>
                      </div>
                      <p className="text-xs text-hologram/55 truncate mt-0.5">
                        {hit.subtitle}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-cyan-glow/70 shrink-0" />
                  </button>
                ))
              )}
            </div>

            <div className="px-5 py-2.5 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-hologram/45">
              <span>↑ ↓ Navigate • Enter Open • Esc Close</span>
              <span>NEXORA Index</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
