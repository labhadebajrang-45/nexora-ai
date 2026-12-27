import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  ExternalLink,
  Layers,
  Orbit,
} from 'lucide-react';
import { getTechnologyBySlug, TECHNOLOGIES } from '@/data/technologies';
import { ExplanationLevel } from '@/types';
import { Breadcrumbs } from '@/components/Navigation/Breadcrumbs';

const LEVELS: { id: ExplanationLevel; label: string; desc: string }[] = [
  { id: 'beginner', label: 'Beginner', desc: 'Intuitive analogy' },
  { id: 'intermediate', label: 'Intermediate', desc: 'Core architecture' },
  { id: 'advanced', label: 'Advanced', desc: 'Mathematical / research depth' },
];

export function TechnologyDetailsPage() {
  const { slug = '' } = useParams();
  const tech = getTechnologyBySlug(slug);
  const [level, setLevel] = useState<ExplanationLevel>('beginner');
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    setLevel('beginner');
    setActiveStep(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (!tech) {
    return (
      <div className="max-w-3xl mx-auto px-4 pt-36 pb-24 text-center">
        <h1 className="font-heading text-3xl text-white">Technology World Not Found</h1>
        <p className="text-hologram/60 mt-3">
          The requested AI technology page does not exist in the NEXORA index.
        </p>
        <Link to="/technologies" className="btn-primary-holo mt-8">
          <ArrowLeft className="w-4 h-4" /> Back to Explorer
        </Link>
      </div>
    );
  }

  const relatedTechs = TECHNOLOGIES.filter((t) => tech.relatedIds.includes(t.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Technologies', to: '/technologies' },
          { label: tech.name },
        ]}
      />

      {/* Hero Header */}
      <div className="mt-8 relative rounded-3xl glass-panel holo-border p-8 sm:p-12 overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-25 blur-[110px]"
          style={{ backgroundColor: tech.accentColor }}
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span
                className="px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-obsidian border border-white/15"
                style={{ color: tech.accentColor }}
              >
                {tech.category}
              </span>
              <span className="px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-white/5 text-hologram/70 border border-white/10">
                Maturity: {tech.maturity}
              </span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              {tech.name}
            </h1>
            <p className="text-lg text-hologram/75 mt-4 leading-relaxed">
              {tech.summary}
            </p>
          </div>

          {/* Stylized planet emblem */}
          <div className="relative shrink-0 w-36 h-36 sm:w-44 sm:h-44 mx-auto lg:mx-0 flex items-center justify-center">
            <div
              className="absolute inset-0 rounded-full opacity-30 blur-2xl animate-pulse-slow"
              style={{ backgroundColor: tech.accentColor }}
            />
            <div
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border border-white/30 shadow-2xl"
              style={{
                background: `radial-gradient(circle at 30% 30%, #ffffff 0%, ${tech.accentColor} 35%, ${tech.planet.secondaryColor} 78%, #03050a 100%)`,
                boxShadow: `0 0 42px -4px ${tech.accentColor}`,
              }}
            />
            {tech.planet.hasRing && (
              <div
                className="absolute w-40 h-12 rounded-full border-2 rotate-[-18deg] opacity-65 pointer-events-none"
                style={{ borderColor: tech.accentColor }}
              />
            )}
          </div>
        </div>
      </div>

      {/* Multi-level Explanation Switcher */}
      <section className="mt-12 glass-panel rounded-3xl p-6 sm:p-9">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-cyan-glow">
              Adaptive Depth
            </span>
            <h2 className="font-heading text-2xl font-bold text-white mt-1">
              Understand It at Your Level
            </h2>
          </div>

          <div className="inline-flex flex-wrap gap-2 bg-obsidian/80 p-1.5 rounded-2xl border border-white/10">
            {LEVELS.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setLevel(l.id)}
                className={`px-4 py-2 rounded-xl text-xs font-display font-semibold transition-all ${
                  level === l.id
                    ? 'bg-cyan-glow text-void shadow-cyan'
                    : 'text-hologram/70 hover:text-white'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          key={level}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="p-6 rounded-2xl bg-obsidian/70 border border-white/10"
        >
          <div className="text-[11px] font-mono uppercase tracking-widest text-hologram/45 mb-2">
            {LEVELS.find((l) => l.id === level)?.desc}
          </div>
          <p className="text-base sm:text-lg text-hologram/90 leading-relaxed">
            {tech.explanations[level]}
          </p>
        </motion.div>
      </section>

      {/* Interactive How It Works Pipeline */}
      <section className="mt-12">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-cyan-glow mb-2">
          <Layers className="w-4 h-4" /> Interactive Visual Flow
        </div>
        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-6">
          How {tech.name} Works
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tech.howItWorks.map((item, idx) => {
            const isSelected = activeStep === idx;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`text-left p-5 rounded-2xl transition-all border ${
                  isSelected
                    ? 'glass-panel border-cyan-glow shadow-cyan'
                    : 'bg-obsidian/60 border-white/10 hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-void border border-white/10"
                    style={{ color: isSelected ? tech.accentColor : '#94a3b8' }}
                  >
                    STEP {item.step}
                  </span>
                  {idx < tech.howItWorks.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-hologram/35 hidden lg:block" />
                  )}
                </div>
                <h3 className="font-display font-semibold text-white text-base">
                  {item.title}
                </h3>
                <p className="text-xs text-hologram/65 leading-relaxed mt-2">
                  {item.detail}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Key Concepts & Industry Use Cases */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="glass-panel rounded-3xl p-6 sm:p-8">
          <h2 className="font-heading text-2xl font-bold text-white mb-5">Key Concepts</h2>
          <div className="space-y-4">
            {tech.keyConcepts.map((concept) => (
              <div
                key={concept.term}
                className="p-4 rounded-xl bg-obsidian/70 border border-white/10"
              >
                <h3 className="font-display font-semibold text-cyan-glow text-sm">
                  {concept.term}
                </h3>
                <p className="text-sm text-hologram/70 mt-1 leading-relaxed">
                  {concept.definition}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="glass-panel rounded-3xl p-6 sm:p-8">
          <h2 className="font-heading text-2xl font-bold text-white mb-5">
            Real-World Applications
          </h2>
          <ul className="space-y-3 mb-7">
            {tech.applications.map((app) => (
              <li key={app} className="flex items-start gap-3 text-sm text-hologram/80">
                <CheckCircle2 className="w-4 h-4 text-cyan-glow shrink-0 mt-0.5" />
                <span>{app}</span>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-electric-violet mb-3">
            <Building2 className="w-4 h-4" /> Industry Use Cases
          </div>
          <div className="space-y-3">
            {tech.industryUseCases.map((uc) => (
              <div
                key={uc.industry}
                className="p-3.5 rounded-xl bg-obsidian/60 border border-white/10"
              >
                <div className="text-xs font-mono text-white uppercase tracking-wider">
                  {uc.industry}
                </div>
                <p className="text-xs text-hologram/65 mt-1">{uc.useCase}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Advantages & Limitations */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel rounded-3xl p-6 sm:p-8 border-cyan-glow/20">
          <h2 className="font-heading text-xl font-bold text-white mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-cyan-glow" /> Advantages
          </h2>
          <ul className="space-y-3">
            {tech.advantages.map((adv) => (
              <li key={adv} className="text-sm text-hologram/75 leading-relaxed">
                • {adv}
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-panel rounded-3xl p-6 sm:p-8 border-amber-400/20">
          <h2 className="font-heading text-xl font-bold text-white mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-300" /> Limitations & Challenges
          </h2>
          <ul className="space-y-3">
            {tech.limitations.map((lim) => (
              <li key={lim} className="text-sm text-hologram/75 leading-relaxed">
                • {lim}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Learning Resources & Related Techs */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <section className="lg:col-span-2 glass-panel rounded-3xl p-6 sm:p-8">
          <h2 className="font-heading text-2xl font-bold text-white mb-5 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-cyan-glow" /> Verified Learning Resources
          </h2>
          <div className="space-y-3">
            {tech.resources.map((res) => (
              <a
                key={res.url}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 p-4 rounded-xl bg-obsidian/70 border border-white/10 hover:border-cyan-glow/45 transition-colors"
              >
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-glow">
                    {res.type}
                  </span>
                  <div className="font-display font-medium text-white group-hover:text-cyan-glow transition-colors mt-0.5">
                    {res.title}
                  </div>
                  <div className="text-xs text-hologram/50 mt-0.5">{res.source}</div>
                </div>
                <ExternalLink className="w-4 h-4 text-hologram/45 group-hover:text-cyan-glow shrink-0" />
              </a>
            ))}
          </div>
        </section>

        <section className="glass-panel rounded-3xl p-6 sm:p-8">
          <h2 className="font-heading text-xl font-bold text-white mb-5">Related Worlds</h2>
          <div className="space-y-3">
            {relatedTechs.map((rel) => (
              <Link
                key={rel.id}
                to={`/technologies/${rel.slug}`}
                className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-obsidian/70 border border-white/10 hover:border-cyan-glow/40 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: rel.accentColor }}
                  />
                  <span className="text-sm font-display text-white group-hover:text-cyan-glow">
                    {rel.name}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-hologram/40 group-hover:text-cyan-glow" />
              </Link>
            ))}
          </div>

          <Link to="/universe" className="btn-secondary-holo w-full mt-6 text-xs">
            <Orbit className="w-4 h-4" /> Return to 3D Universe
          </Link>
        </section>
      </div>
    </div>
  );
}
