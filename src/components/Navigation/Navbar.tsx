import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Search, Sparkles, X } from 'lucide-react';
import { NexoraLogo } from './NexoraLogo';

interface NavbarProps {
  onOpenSearch: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Universe', to: '/universe' },
  { label: 'Technologies', to: '/technologies' },
  { label: 'AI Lab', to: '/lab' },
  { label: 'Discoveries', to: '/discoveries' },
  { label: 'Timeline', to: '/timeline' },
  { label: 'About', to: '/about' },
];

export function Navbar({ onOpenSearch }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-void/80 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.45)]'
          : 'bg-gradient-to-b from-void/85 via-void/40 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow rounded-lg"
          aria-label="NEXORA AI Home"
        >
          <div className="relative flex items-center justify-center">
            <NexoraLogo
              size={34}
              className="transition-transform duration-500 group-hover:rotate-12 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-heading font-bold tracking-[0.18em] text-base sm:text-lg text-white">
              NEXORA<span className="text-cyan-glow">.AI</span>
            </span>
            <span className="hidden sm:block text-[9px] font-mono uppercase tracking-[0.26em] text-cyan-soft/75 mt-1">
              Explore What Comes Next
            </span>
          </div>
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1 rounded-full bg-obsidian/70 border border-white/10 backdrop-blur-lg p-1.5">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative px-3.5 py-1.5 rounded-full text-xs font-display font-medium tracking-wide transition-colors duration-200 ${
                  isActive
                    ? 'text-cyan-glow'
                    : 'text-hologram/70 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-cyan-glow/12 border border-cyan-glow/35 shadow-[0_0_20px_rgba(0,240,255,0.2)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open global search"
            className="flex items-center gap-2 px-3 py-2 rounded-full bg-obsidian/75 border border-white/10 hover:border-cyan-glow/40 text-hologram/80 hover:text-white transition-all text-xs font-mono"
          >
            <Search className="w-3.5 h-3.5 text-cyan-glow" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] rounded bg-white/5 border border-white/10 text-hologram/60">
              Ctrl K
            </kbd>
          </button>

          <Link
            to="/universe"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-glow/20 to-electric-violet/25 border border-cyan-glow/40 hover:border-cyan-glow text-xs font-display font-semibold tracking-wider uppercase text-white transition-all hover:shadow-cyan"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-glow" />
            <span>Launch 3D</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-full bg-obsidian/80 border border-white/15 text-hologram hover:border-cyan-glow/50"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-void/95 backdrop-blur-2xl border-b border-white/10"
          >
            <nav aria-label="Mobile navigation" className="px-4 py-4 flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl font-display text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-cyan-glow/12 text-cyan-glow border border-cyan-glow/30'
                        : 'text-hologram/80 hover:bg-white/5 hover:text-white border border-transparent'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
