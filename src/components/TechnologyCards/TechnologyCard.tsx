import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Technology } from '@/types';

interface TechnologyCardProps {
  tech: Technology;
}

export function TechnologyCard({ tech }: TechnologyCardProps) {
  return (
    <Link
      to={`/technologies/${tech.slug}`}
      className="group relative flex flex-col h-full p-6 rounded-2xl glass-panel glass-panel-hover overflow-hidden"
    >
      {/* Hover ambient glow */}
      <div
        className="pointer-events-none absolute -top-20 -right-20 w-44 h-44 rounded-full opacity-0 group-hover:opacity-35 blur-3xl transition-opacity duration-500"
        style={{ backgroundColor: tech.accentColor }}
      />

      <div className="relative z-10 flex items-center justify-between gap-2 mb-5">
        <span
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-obsidian/80 border border-white/10"
          style={{ color: tech.accentColor }}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{
              backgroundColor: tech.accentColor,
              boxShadow: `0 0 10px ${tech.accentColor}`,
            }}
          />
          {tech.maturity}
        </span>
        <span className="p-2 rounded-full border border-white/10 text-hologram/50 group-hover:text-cyan-glow group-hover:border-cyan-glow/40 transition-colors">
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>

      <div className="relative z-10 flex-1">
        <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-hologram/45">
          {tech.category}
        </span>
        <h3 className="font-heading text-xl font-bold text-white mt-1.5 group-hover:text-cyan-glow transition-colors">
          {tech.name}
        </h3>
        <p className="text-sm text-hologram/65 leading-relaxed mt-2.5">
          {tech.tagline}
        </p>
      </div>

      <div className="relative z-10 mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
        <span className="text-hologram/45">{tech.keyConcepts.length} Core Concepts</span>
        <span className="text-cyan-glow/85 group-hover:translate-x-1 transition-transform">
          Inspect World →
        </span>
      </div>
    </Link>
  );
}
