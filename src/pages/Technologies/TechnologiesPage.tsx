import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Orbit, Search, X } from 'lucide-react';
import { TECHNOLOGIES, TECHNOLOGY_CATEGORIES } from '@/data/technologies';
import { TechnologyCard } from '@/components/TechnologyCards/TechnologyCard';
import { Breadcrumbs } from '@/components/Navigation/Breadcrumbs';

export function TechnologiesPage() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TECHNOLOGIES.filter((tech) => {
      const catMatch = selectedCategory === 'All' || tech.category === selectedCategory;
      const textMatch =
        !q ||
        tech.name.toLowerCase().includes(q) ||
        tech.tagline.toLowerCase().includes(q) ||
        tech.summary.toLowerCase().includes(q) ||
        tech.keyConcepts.some((c) => c.term.toLowerCase().includes(q));
      return catMatch && textMatch;
    });
  }, [query, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Technologies' }]} />

      <div className="mt-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-cyan-glow">
            Searchable Technology Library
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white mt-2">
            AI Technology Explorer
          </h1>
          <p className="text-hologram/65 mt-3 leading-relaxed">
            Twelve core domains of artificial intelligence—each with Beginner, Intermediate, and Advanced explanations, architectural steps, real-world use cases, honest limitations, and primary references.
          </p>
        </div>

        <Link to="/universe" className="btn-secondary-holo self-start lg:self-auto">
          <Orbit className="w-4 h-4 text-cyan-glow" />
          <span>View in 3D Galaxy</span>
        </Link>
      </div>

      {/* Filters & Search */}
      <div className="mt-10 glass-panel rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {TECHNOLOGY_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-3.5 py-2 rounded-full text-xs font-display font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-cyan-glow text-void shadow-cyan'
                  : 'bg-obsidian/70 border border-white/10 text-hologram/70 hover:text-white hover:border-cyan-glow/40'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-cyan-glow absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by keyword or concept..."
            aria-label="Search technologies"
            className="w-full pl-10 pr-9 py-2.5 rounded-full bg-obsidian border border-white/15 focus:border-cyan-glow focus:outline-none text-sm text-white placeholder:text-hologram/40"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-hologram/50 hover:text-white"
              aria-label="Clear filter"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="mt-5 text-xs font-mono text-hologram/45">
        Showing {filtered.length} of {TECHNOLOGIES.length} AI technologies
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 glass-panel rounded-2xl p-12 text-center text-hologram/60">
          No technologies match your search filter. Try resetting the category or query.
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((tech) => (
            <TechnologyCard key={tech.id} tech={tech} />
          ))}
        </div>
      )}
    </div>
  );
}
