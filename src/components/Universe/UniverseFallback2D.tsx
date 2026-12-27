import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { TECHNOLOGIES } from '@/data/technologies';

export function UniverseFallback2D() {
  return (
    <div className="w-full min-h-[70vh] rounded-3xl glass-panel p-6 sm:p-10">
      <div className="mb-6">
        <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-cyan-glow">
          2D Interactive Orbital Fallback
        </span>
        <h2 className="font-heading text-2xl text-white mt-1">
          Explore the 12 AI Technology Worlds
        </h2>
        <p className="text-sm text-hologram/60 mt-1">
          WebGL is unavailable or disabled on this device. Every technology world remains directly explorable below.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {TECHNOLOGIES.map((tech) => (
          <Link
            key={tech.id}
            to={`/technologies/${tech.slug}`}
            className="group p-4 rounded-2xl bg-obsidian/80 border border-white/10 hover:border-cyan-glow/45 transition-all flex items-start justify-between gap-3"
          >
            <div>
              <div className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full shadow-lg"
                  style={{ backgroundColor: tech.accentColor, boxShadow: `0 0 12px ${tech.accentColor}` }}
                />
                <span className="font-display font-semibold text-white group-hover:text-cyan-glow transition-colors">
                  {tech.name}
                </span>
              </div>
              <p className="text-xs text-hologram/55 mt-1.5 line-clamp-2">{tech.tagline}</p>
            </div>
            <ArrowUpRight className="w-4 h-4 text-hologram/40 group-hover:text-cyan-glow shrink-0" />
          </Link>
        ))}
      </div>
    </div>
  );
}
