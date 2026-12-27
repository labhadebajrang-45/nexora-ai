import { Link } from 'react-router-dom';
import { Code2, FlaskConical, Orbit, ShieldCheck } from 'lucide-react';
import { Breadcrumbs } from '@/components/Navigation/Breadcrumbs';
import { NexoraLogo } from '@/components/Navigation/NexoraLogo';

export function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />

      <div className="mt-8 glass-panel holo-border rounded-3xl p-8 sm:p-12">
        <div className="flex items-center gap-4 mb-6">
          <NexoraLogo size={48} />
          <div>
            <div className="text-xs font-mono uppercase tracking-[0.25em] text-cyan-glow">
              Explore What Comes Next
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-white">
              About NEXORA AI
            </h1>
          </div>
        </div>

        <p className="text-base sm:text-lg text-hologram/75 leading-relaxed">
          NEXORA AI is an interactive 3D discovery universe created to make artificial intelligence understandable, tangible, and scientifically grounded. Built for students, engineers, researchers, educators, and curious beginners, it transforms abstract AI architectures into explorable planetary worlds and real browser-based experiments.
        </p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-5 rounded-2xl bg-obsidian/80 border border-white/10">
            <ShieldCheck className="w-6 h-6 text-cyan-glow mb-3" />
            <h2 className="font-display font-semibold text-white">Factual Integrity</h2>
            <p className="text-sm text-hologram/65 mt-2 leading-relaxed">
              Every discovery cites real primary publications (arXiv, Nature, official lab reports, and EU policy texts). Future scenarios are clearly separated from documented history, and deterministic client-side demos are never disguised as live generative AI APIs.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-obsidian/80 border border-white/10">
            <Code2 className="w-6 h-6 text-electric-violet mb-3" />
            <h2 className="font-display font-semibold text-white">Technology Stack</h2>
            <p className="text-sm text-hologram/65 mt-2 leading-relaxed">
              React 18, TypeScript, Vite, Tailwind CSS, Three.js, React Three Fiber, Drei, Framer Motion, GSAP ScrollTrigger, Lucide React, and on-demand TensorFlow.js MobileNet v2.
            </p>
          </div>
        </div>

        <div className="mt-8 p-6 rounded-2xl bg-obsidian/90 border border-cyan-glow/20">
          <h2 className="font-heading text-xl font-bold text-white mb-2">
            Optional Live LLM Backend Integration
          </h2>
          <p className="text-sm text-hologram/70 leading-relaxed mb-3">
            Never expose private API keys (OpenAI, Gemini, Anthropic) in frontend code. To add live generative responses to the AI Text Playground, run a lightweight backend proxy (FastAPI or Node.js Express) that stores credentials in server environment variables and expose its public URL via <code className="text-cyan-glow">VITE_AI_API_PROXY_URL</code> in your local <code className="text-cyan-glow">.env</code> file.
          </p>
          <pre className="p-4 rounded-xl bg-void border border-white/10 text-xs font-mono text-cyan-soft overflow-x-auto">
{`# .env (copy from .env.example)
VITE_AI_API_PROXY_URL=http://localhost:8000/api/analyze

# Backend holds secret keys only on the server:
# LLM_API_KEY=your_private_key_here`}
          </pre>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link to="/universe" className="btn-primary-holo">
            <Orbit className="w-4 h-4" /> Explore 3D Universe
          </Link>
          <Link to="/lab" className="btn-secondary-holo">
            <FlaskConical className="w-4 h-4" /> Launch Interactive Lab
          </Link>
        </div>
      </div>
    </div>
  );
}
