import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Compass,
  ExternalLink,
  FlaskConical,
  Orbit,
  Radar,
  Sparkles,
} from 'lucide-react';
import { TECHNOLOGIES } from '@/data/technologies';
import { DISCOVERIES } from '@/data/discoveries';
import { TIMELINE_ENTRIES } from '@/data/timeline';
import { TechnologyCard } from '@/components/TechnologyCards/TechnologyCard';
import { MagneticButton } from '@/components/CursorEffects/MagneticButton';
import { ErrorBoundary } from '@/components/Shared/ErrorBoundary';
import { useWebGLSupport } from '@/hooks/useWebGLSupport';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const HeroCoreScene = lazy(() =>
  import('@/three/Scene/HeroCoreScene').then((m) => ({ default: m.HeroCoreScene }))
);

export function HomePage() {
  const webgl = useWebGLSupport();
  const prefersReduced = useReducedMotion();
  const [introVisible, setIntroVisible] = useState(!prefersReduced);
  const sectionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReduced) {
      setIntroVisible(false);
      return;
    }
    const timer = window.setTimeout(() => setIntroVisible(false), 1150);
    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  useEffect(() => {
    if (prefersReduced || !sectionsRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, sectionsRef);
    return () => ctx.revert();
  }, [prefersReduced]);

  const featuredTechs = TECHNOLOGIES.slice(0, 6);
  const trendingDiscoveries = DISCOVERIES.slice(-4).reverse();

  return (
    <div ref={sectionsRef} className="relative overflow-hidden">
      {/* Brief cinematic arrival sweep */}
      <AnimatePresence>
        {introVisible && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: 'easeInOut' }}
            className="fixed inset-0 z-[150] bg-void flex flex-col items-center justify-center pointer-events-none"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center gap-3"
            >
              <span className="font-heading text-3xl sm:text-4xl tracking-[0.35em] text-white font-bold">
                NEXORA<span className="text-cyan-glow">.AI</span>
              </span>
              <span className="text-[11px] font-mono uppercase tracking-[0.4em] text-cyan-glow/75">
                Synchronizing Discovery Universe
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================= HERO ========================= */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background 3D AI Core */}
        <div className="absolute inset-0 z-0">
          {webgl ? (
            <ErrorBoundary fallback={<div className="w-full h-full bg-void grid-backdrop" />}>
              <Suspense
                fallback={
                  <div className="w-full h-full bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.16),transparent_60%)]" />
                }
              >
                <HeroCoreScene paused={prefersReduced} />
              </Suspense>
            </ErrorBoundary>
          ) : (
            <div className="w-full h-full bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.22),rgba(139,92,246,0.12)_40%,transparent_72%)] grid-backdrop" />
          )}
        </div>

        {/* Vignette readability gradients */}
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-void/65 via-void/20 to-void" />
        <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(3,5,10,0.82)_88%)]" />

        {/* Hero Copy */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center py-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-obsidian/70 border border-cyan-glow/30 backdrop-blur-md mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-glow animate-pulse shadow-[0_0_12px_#00f0ff]" />
            <span className="text-[11px] font-mono uppercase tracking-[0.26em] text-cyan-glow">
              NEXORA AI • Interactive Discovery Universe
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="font-heading font-extrabold text-4xl sm:text-6xl lg:text-7xl xl:text-[5.2rem] leading-[1.03] tracking-tight text-white text-glow-cyan"
          >
            THE FUTURE
            <br />
            <span className="bg-gradient-to-r from-cyan-glow via-cyan-soft to-electric-violet bg-clip-text text-transparent">
              IS NOT WAITING.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.52 }}
            className="mt-6 max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-hologram/75 font-light leading-relaxed"
          >
            Discover the technologies redefining intelligence, creativity, and the world around us.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.68 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <MagneticButton>
              <Link to="/universe" className="btn-primary-holo w-full sm:w-auto">
                <Orbit className="w-4 h-4" />
                <span>Enter the Universe</span>
              </Link>
            </MagneticButton>

            <MagneticButton>
              <Link to="/technologies" className="btn-secondary-holo w-full sm:w-auto">
                <span>Explore Technologies</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </MagneticButton>
          </motion.div>

          {/* Compact telemetry strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto"
          >
            {[
              { value: '12', label: 'AI Technology Worlds' },
              { value: '5', label: 'Live Browser AI Labs' },
              { value: String(DISCOVERIES.length), label: 'Verified Research Papers' },
              { value: '3 Levels', label: 'Beginner to Advanced' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="px-4 py-3 rounded-2xl bg-obsidian/55 border border-white/10 backdrop-blur-md"
              >
                <div className="font-heading font-bold text-lg sm:text-xl text-cyan-glow">
                  {stat.value}
                </div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-hologram/55 mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-hologram/45">
          <span className="text-[10px] font-mono uppercase tracking-[0.25em]">Scroll to Explore</span>
          <div className="w-px h-8 bg-gradient-to-b from-cyan-glow to-transparent" />
        </div>
      </section>

      {/* ========================= FEATURED TECHNOLOGIES ========================= */}
      <section className="reveal-section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.24em] text-cyan-glow">
              <Sparkles className="w-3.5 h-3.5" />
              Featured AI Technologies
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-2">
              Six Pillars Shaping Intelligence
            </h2>
          </div>
          <Link
            to="/technologies"
            className="inline-flex items-center gap-2 text-sm font-display text-cyan-glow hover:text-white transition-colors"
          >
            <span>View All 12 Worlds</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredTechs.map((tech) => (
            <TechnologyCard key={tech.id} tech={tech} />
          ))}
        </div>
      </section>

      {/* ========================= INTERACTIVE UNIVERSE PREVIEW ========================= */}
      <section className="reveal-section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="relative rounded-3xl glass-panel holo-border overflow-hidden p-8 sm:p-12 lg:p-16 grid-backdrop">
          <div className="pointer-events-none absolute -left-24 -top-24 w-80 h-80 rounded-full bg-cyan-glow/18 blur-[100px]" />
          <div className="pointer-events-none absolute -right-24 -bottom-24 w-96 h-96 rounded-full bg-electric-violet/22 blur-[110px]" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.24em] text-cyan-glow">
                Flagship 3D Experience
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 leading-tight">
                Navigate a Living Galaxy of AI Knowledge
              </h2>
              <p className="text-hologram/70 mt-4 leading-relaxed">
                Orbit freely around twelve custom-textured AI technology worlds linked by neural filaments. Search any domain, inspect real-time telemetry, pause orbital motion, and click directly into Beginner, Intermediate, and Advanced deep dives.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/universe" className="btn-primary-holo">
                  <Orbit className="w-4 h-4" />
                  <span>Open 3D Galaxy</span>
                </Link>
                <Link to="/lab" className="btn-secondary-holo">
                  <FlaskConical className="w-4 h-4" />
                  <span>Enter AI Lab</span>
                </Link>
              </div>
            </div>

            {/* Interactive SVG Orbital Preview Card */}
            <div className="relative aspect-square max-w-md mx-auto w-full flex items-center justify-center">
              <div className="absolute inset-4 rounded-full border border-cyan-glow/20 animate-spin-slow" />
              <div className="absolute inset-12 rounded-full border border-electric-violet/30 border-dashed" />
              <div className="absolute inset-24 rounded-full border border-cyan-soft/25" />
              <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-cyan-glow via-electric-blue to-electric-violet shadow-[0_0_60px_rgba(0,240,255,0.65)] flex items-center justify-center">
                <span className="font-heading font-bold text-xs tracking-[0.2em] text-void">CORE</span>
              </div>
              {TECHNOLOGIES.slice(0, 8).map((tech, idx) => {
                const angle = (idx / 8) * Math.PI * 2;
                const radius = idx % 2 === 0 ? 44 : 32;
                const left = 50 + Math.cos(angle) * radius;
                const top = 50 + Math.sin(angle) * radius;
                return (
                  <Link
                    key={tech.id}
                    to={`/technologies/${tech.slug}`}
                    title={tech.name}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group"
                    style={{ left: `${left}%`, top: `${top}%` }}
                  >
                    <div
                      className="w-5 h-5 rounded-full transition-transform duration-300 group-hover:scale-150 border border-white/50"
                      style={{
                        backgroundColor: tech.accentColor,
                        boxShadow: `0 0 18px ${tech.accentColor}`,
                      }}
                    />
                    <span className="hidden sm:block absolute left-1/2 -translate-x-1/2 top-7 whitespace-nowrap text-[10px] font-mono px-2 py-0.5 rounded bg-void/90 border border-white/15 text-hologram/85 opacity-0 group-hover:opacity-100 transition-opacity">
                      {tech.shortName}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ========================= TRENDING DISCOVERIES ========================= */}
      <section className="reveal-section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.24em] text-electric-violet">
              <Radar className="w-3.5 h-3.5 text-cyan-glow" />
              AI Discovery Radar
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mt-2">
              Verified Milestone Research
            </h2>
            <p className="text-sm text-hologram/55 mt-2">
              Curated primary publications with direct external links—no fabricated live feeds.
            </p>
          </div>
          <Link
            to="/discoveries"
            className="inline-flex items-center gap-2 text-sm font-display text-cyan-glow hover:text-white transition-colors"
          >
            <span>Open Discovery Radar</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {trendingDiscoveries.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 rounded-2xl glass-panel glass-panel-hover flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                  <span className="text-cyan-glow uppercase tracking-wider">{item.category}</span>
                  <span className="text-hologram/45">{item.date}</span>
                </div>
                <h3 className="font-heading text-lg font-semibold text-white mt-2 group-hover:text-cyan-glow transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-hologram/60 mt-2 leading-relaxed">{item.summary}</p>
              </div>
              <div className="flex items-center justify-between text-xs font-mono text-hologram/50 pt-3 border-t border-white/10">
                <span>{item.source}</span>
                <span className="inline-flex items-center gap-1 text-cyan-glow">
                  Source <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ========================= EXPLORE THE FUTURE ========================= */}
      <section className="reveal-section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Link
            to="/lab"
            className="lg:col-span-2 group p-8 sm:p-10 rounded-3xl glass-panel glass-panel-hover relative overflow-hidden"
          >
            <div className="absolute -right-12 -bottom-12 w-60 h-60 rounded-full bg-cyan-glow/15 blur-3xl" />
            <FlaskConical className="w-9 h-9 text-cyan-glow mb-5" />
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-cyan-glow">
              Hands-On Experiments
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white mt-2">
              Interactive AI Laboratory
            </h3>
            <p className="text-hologram/65 mt-3 max-w-xl leading-relaxed">
              Train a live neural network right in your browser, classify uploaded images with TensorFlow.js MobileNet, inspect real convolution filters on HTML5 Canvas, analyze text tokens, and step through an interactive AI agent workflow.
            </p>
            <span className="inline-flex items-center gap-2 mt-6 text-sm font-display text-cyan-glow group-hover:translate-x-1 transition-transform">
              Launch All 5 Lab Demos <ArrowRight className="w-4 h-4" />
            </span>
          </Link>

          <Link
            to="/timeline"
            className="group p-8 rounded-3xl glass-panel glass-panel-hover relative overflow-hidden flex flex-col justify-between"
          >
            <div>
              <Compass className="w-9 h-9 text-electric-violet mb-5" />
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-electric-violet">
                1950 → Beyond 2035
              </span>
              <h3 className="font-heading text-2xl font-bold text-white mt-2">
                3D Future Timeline
              </h3>
              <p className="text-sm text-hologram/65 mt-3 leading-relaxed">
                Explore {TIMELINE_ENTRIES.length} milestones clearly separating documented AI history, active research frontiers, and speculative future scenarios.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 mt-6 text-sm font-display text-cyan-glow group-hover:translate-x-1 transition-transform">
              Explore Timeline <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
