import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Bot,
  BrainCircuit,
  Eye,
  FlaskConical,
  ScanSearch,
  Type,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/Navigation/Breadcrumbs';
import { NeuralNetworkDemo } from '@/components/AILab/NeuralNetworkDemo';
import { ImageRecognitionDemo } from '@/components/AILab/ImageRecognitionDemo';
import { TextPlaygroundDemo } from '@/components/AILab/TextPlaygroundDemo';
import { ComputerVisionDemo } from '@/components/AILab/ComputerVisionDemo';
import { AgentSimulatorDemo } from '@/components/AILab/AgentSimulatorDemo';

type DemoKey =
  | 'neural-network'
  | 'image-recognition'
  | 'text-playground'
  | 'computer-vision'
  | 'agent-simulator';

const DEMOS: {
  id: DemoKey;
  label: string;
  short: string;
  icon: typeof BrainCircuit;
}[] = [
  { id: 'neural-network', label: 'Neural Network Visualizer', short: 'Neural Net', icon: BrainCircuit },
  { id: 'image-recognition', label: 'Image Recognition', short: 'Image Rec', icon: ScanSearch },
  { id: 'text-playground', label: 'AI Text Playground', short: 'Text NLP', icon: Type },
  { id: 'computer-vision', label: 'Computer Vision Explorer', short: 'CV Filters', icon: Eye },
  { id: 'agent-simulator', label: 'Agent Workflow Simulator', short: 'AI Agent', icon: Bot },
];

export function AILabPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialParam = searchParams.get('demo') as DemoKey | null;
  const [activeDemo, setActiveDemo] = useState<DemoKey>(
    DEMOS.some((d) => d.id === initialParam) ? (initialParam as DemoKey) : 'neural-network'
  );

  useEffect(() => {
    const p = searchParams.get('demo') as DemoKey | null;
    if (p && DEMOS.some((d) => d.id === p)) {
      setActiveDemo(p);
    }
  }, [searchParams]);

  const selectDemo = (id: DemoKey) => {
    setActiveDemo(id);
    setSearchParams({ demo: id });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'AI Lab' }]} />

      <div className="mt-6 max-w-3xl">
        <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-cyan-glow">
          <FlaskConical className="w-3.5 h-3.5" /> Interactive Browser Experiments
        </span>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white mt-2">
          NEXORA Interactive AI Lab
        </h1>
        <p className="text-hologram/65 mt-3 leading-relaxed">
          Every demonstration runs genuinely inside your browser—zero fake buttons and zero hidden mock outputs. Where an external neural model is downloaded (MobileNet v2) or deterministic algorithms are used instead of an LLM, it is explicitly labeled.
        </p>
      </div>

      {/* Lab Selector Tabs */}
      <div className="mt-10 flex flex-wrap gap-2.5">
        {DEMOS.map((demo) => {
          const Icon = demo.icon;
          const active = activeDemo === demo.id;
          return (
            <button
              key={demo.id}
              type="button"
              onClick={() => selectDemo(demo.id)}
              className={`inline-flex items-center gap-2 px-4 py-3 rounded-2xl text-xs sm:text-sm font-display font-medium transition-all border ${
                active
                  ? 'bg-cyan-glow text-void border-cyan-glow shadow-cyan'
                  : 'glass-panel border-white/10 text-hologram/75 hover:text-white hover:border-cyan-glow/40'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="hidden sm:inline">{demo.label}</span>
              <span className="sm:hidden">{demo.short}</span>
            </button>
          );
        })}
      </div>

      {/* Active Demo Container */}
      <div className="mt-8 glass-panel holo-border rounded-3xl p-6 sm:p-8 lg:p-10">
        {activeDemo === 'neural-network' && <NeuralNetworkDemo />}
        {activeDemo === 'image-recognition' && <ImageRecognitionDemo />}
        {activeDemo === 'text-playground' && <TextPlaygroundDemo />}
        {activeDemo === 'computer-vision' && <ComputerVisionDemo />}
        {activeDemo === 'agent-simulator' && <AgentSimulatorDemo />}
      </div>
    </div>
  );
}
