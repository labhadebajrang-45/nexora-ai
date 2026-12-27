import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from '@/components/Navigation/Navbar';
import { GlobalSearchModal } from '@/components/Navigation/GlobalSearchModal';
import { BackToTop } from '@/components/Navigation/BackToTop';
import { Footer } from '@/components/Footer/Footer';
import { CustomCursor } from '@/components/CursorEffects/CustomCursor';
import { LoadingScreen } from '@/components/Shared/LoadingScreen';
import { ErrorBoundary } from '@/components/Shared/ErrorBoundary';

const HomePage = lazy(() =>
  import('@/pages/Home/HomePage').then((m) => ({ default: m.HomePage }))
);
const UniversePage = lazy(() =>
  import('@/pages/Universe/UniversePage').then((m) => ({ default: m.UniversePage }))
);
const TechnologiesPage = lazy(() =>
  import('@/pages/Technologies/TechnologiesPage').then((m) => ({ default: m.TechnologiesPage }))
);
const TechnologyDetailsPage = lazy(() =>
  import('@/pages/TechnologyDetails/TechnologyDetailsPage').then((m) => ({
    default: m.TechnologyDetailsPage,
  }))
);
const AILabPage = lazy(() =>
  import('@/pages/AILab/AILabPage').then((m) => ({ default: m.AILabPage }))
);
const DiscoveriesPage = lazy(() =>
  import('@/pages/Discoveries/DiscoveriesPage').then((m) => ({ default: m.DiscoveriesPage }))
);
const TimelinePage = lazy(() =>
  import('@/pages/Timeline/TimelinePage').then((m) => ({ default: m.TimelinePage }))
);
const AboutPage = lazy(() =>
  import('@/pages/About/AboutPage').then((m) => ({ default: m.AboutPage }))
);

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 pt-24">
      <div className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-glow mb-3">
        Signal Lost • 404
      </div>
      <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white">
        Coordinates Outside Known Universe
      </h1>
      <p className="text-hologram/60 mt-3 max-w-md">
        The requested route could not be located. Return to the main hub or jump straight into the 3D AI Galaxy.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn-primary-holo">Return Home</Link>
        <Link to="/universe" className="btn-secondary-holo">Open Universe</Link>
      </div>
    </div>
  );
}

function AppShell() {
  const [searchOpen, setSearchOpen] = useState(false);
  const { pathname } = useLocation();
  const isFullViewportUniverse = pathname === '/universe';

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-void text-hologram relative">
      <ScrollToTop />
      <CustomCursor />
      <Navbar onOpenSearch={() => setSearchOpen(true)} />
      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />

      <main className="flex-1">
        <ErrorBoundary>
          <Suspense fallback={<LoadingScreen />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/universe" element={<UniversePage />} />
              <Route path="/technologies" element={<TechnologiesPage />} />
              <Route path="/technologies/:slug" element={<TechnologyDetailsPage />} />
              <Route path="/lab" element={<AILabPage />} />
              <Route path="/discoveries" element={<DiscoveriesPage />} />
              <Route path="/timeline" element={<TimelinePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>

      {!isFullViewportUniverse && <Footer />}
      {!isFullViewportUniverse && <BackToTop />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
