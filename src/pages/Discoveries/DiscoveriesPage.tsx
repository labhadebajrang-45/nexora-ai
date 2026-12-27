import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar, ExternalLink, Info, Radar, Search, X } from 'lucide-react';
import { DISCOVERIES, DISCOVERY_CATEGORIES } from '@/data/discoveries';
import { Breadcrumbs } from '@/components/Navigation/Breadcrumbs';

export function DiscoveriesPage() {
  const [searchParams] = useSearchParams();
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  useEffect(() => {
    const q = searchParams.get('q');
    if (q) setQuery(q);
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DISCOVERIES.filter((item) => {
      const catOk = category === 'All' || item.category === category;
      const textOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.source.toLowerCase().includes(q) ||
        item.tags.some((tag) => tag.toLowerCase().includes(q));
      return catOk && textOk;
    }).sort((a, b) =>
      sortOrder === 'newest'
        ? b.date.localeCompare(a.date)
        : a.date.localeCompare(b.date)
    );
  }, [category, query, sortOrder]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Discoveries' }]} />

      <div className="mt-6 max-w-3xl">
        <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-cyan-glow">
          <Radar className="w-3.5 h-3.5" /> Curated Research Archive
        </span>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white mt-2">
          AI Discovery Radar
        </h1>
        <p className="text-hologram/65 mt-3 leading-relaxed">
          Explore landmark AI research papers, major model releases, robotics breakthroughs, and governance milestones—every item linked directly to its primary source.
        </p>
      </div>

      {/* Transparency banner */}
      <div className="mt-6 p-4 rounded-2xl bg-cyan-glow/5 border border-cyan-glow/20 flex items-start gap-3 text-xs text-hologram/75">
        <Info className="w-4 h-4 text-cyan-glow shrink-0 mt-0.5" />
        <span>
          <strong>Source Integrity Notice:</strong> This view presents a verified, curated archive of real published milestones (2017–2025) with direct links to arXiv, Nature, European Commission, and official lab pages. It does not fabricate live breaking-news feeds.
        </span>
      </div>

      {/* Filter Toolbar */}
      <div className="mt-8 glass-panel rounded-2xl p-4 sm:p-5 flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          {DISCOVERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-2 rounded-full text-xs font-display font-medium transition-all ${
                category === cat
                  ? 'bg-cyan-glow text-void shadow-cyan'
                  : 'bg-obsidian/80 border border-white/10 text-hologram/70 hover:text-white hover:border-cyan-glow/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-cyan-glow absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, source, or tag..."
              aria-label="Search discoveries"
              className="w-full pl-10 pr-9 py-2.5 rounded-full bg-obsidian border border-white/15 focus:border-cyan-glow focus:outline-none text-sm text-white placeholder:text-hologram/40"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-hologram/50 hover:text-white"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-hologram/50">{filtered.length} entries</span>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as 'newest' | 'oldest')}
              aria-label="Sort discoveries by date"
              className="px-3.5 py-2 rounded-full bg-obsidian border border-white/15 text-white focus:border-cyan-glow focus:outline-none"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 glass-panel rounded-2xl p-12 text-center text-hologram/60">
          No discoveries match your current filters.
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="group glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono mb-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-cyan-glow/12 border border-cyan-glow/30 text-cyan-glow uppercase tracking-wider">
                    {item.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-hologram/50">
                    <Calendar className="w-3 h-3" /> {item.date}
                  </span>
                </div>

                <h2 className="font-heading text-xl font-bold text-white group-hover:text-cyan-glow transition-colors leading-snug">
                  {item.title}
                </h2>
                <p className="text-sm text-hologram/65 leading-relaxed mt-2.5">
                  {item.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-hologram/60"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3 text-xs font-mono">
                <span className="text-hologram/55 truncate">{item.source}</span>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-cyan-glow hover:underline shrink-0"
                >
                  <span>Original Source</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
