import { Link } from 'react-router-dom';
import { NexoraLogo } from '@/components/Navigation/NexoraLogo';
import { TECHNOLOGIES } from '@/data/technologies';

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-obsidian/85 backdrop-blur-xl mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <NexoraLogo size={32} />
              <span className="font-heading font-bold tracking-[0.18em] text-lg text-white">
                NEXORA<span className="text-cyan-glow">.AI</span>
              </span>
            </Link>
            <p className="text-sm text-hologram/60 leading-relaxed max-w-xs">
              An interactive 3D discovery universe making artificial intelligence accessible through exploration, experimentation, and transparent research.
            </p>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-cyan-glow/75">
              Explore What Comes Next.
            </p>
          </div>

          <div>
            <h3 className="font-display text-xs uppercase tracking-[0.2em] text-white mb-4">
              Navigate
            </h3>
            <ul className="space-y-2.5 text-sm text-hologram/65">
              <li><Link to="/" className="hover:text-cyan-glow transition-colors">Home</Link></li>
              <li><Link to="/universe" className="hover:text-cyan-glow transition-colors">3D AI Universe</Link></li>
              <li><Link to="/technologies" className="hover:text-cyan-glow transition-colors">Technology Explorer</Link></li>
              <li><Link to="/lab" className="hover:text-cyan-glow transition-colors">Interactive AI Lab</Link></li>
              <li><Link to="/discoveries" className="hover:text-cyan-glow transition-colors">Discovery Radar</Link></li>
              <li><Link to="/timeline" className="hover:text-cyan-glow transition-colors">Future Timeline</Link></li>
              <li><Link to="/about" className="hover:text-cyan-glow transition-colors">About</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs uppercase tracking-[0.2em] text-white mb-4">
              Featured Worlds
            </h3>
            <ul className="space-y-2.5 text-sm text-hologram/65">
              {TECHNOLOGIES.slice(0, 6).map((tech) => (
                <li key={tech.id}>
                  <Link
                    to={`/technologies/${tech.slug}`}
                    className="hover:text-cyan-glow transition-colors"
                  >
                    {tech.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs uppercase tracking-[0.2em] text-white mb-4">
              Transparency
            </h3>
            <p className="text-xs text-hologram/55 leading-relaxed mb-3">
              Research entries cite real primary publications with direct source links. Interactive browser demos clearly distinguish genuine on-device computation, deterministic simulations, and optional backend LLM API integration.
            </p>
            <Link
              to="/lab"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-glow hover:underline"
            >
              Open Interactive Lab →
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-hologram/45 font-mono">
          <span>© {new Date().getFullYear()} NEXORA AI. Built for exploration & education.</span>
          <span>React • Three.js • React Three Fiber • TensorFlow.js</span>
        </div>
      </div>
    </footer>
  );
}
