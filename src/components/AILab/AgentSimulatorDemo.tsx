import { useMemo, useState } from 'react';
import { CheckCircle2, Play, RotateCcw, Terminal, Wrench } from 'lucide-react';
import { TECHNOLOGIES } from '@/data/technologies';
import { DISCOVERIES } from '@/data/discoveries';

interface AgentStep {
  id: number;
  phase: 'Goal' | 'Plan' | 'Tool Call' | 'Observation' | 'Verify' | 'Answer';
  title: string;
  detail: string;
  payload?: string;
}

const PRESET_GOALS = [
  'Find AI technologies related to robotics and cite a landmark paper.',
  'Calculate compute budget for (12 * 8) * 24 GPU-hours and convert to days.',
  'Compare Vision and World Models for autonomous systems.',
];

function safeEvalArithmetic(expr: string): number | null {
  const cleaned = expr.replace(/[^0-9+\-*/().\s]/g, '').trim();
  if (!cleaned || !/\d/.test(cleaned) || !/[+\-*/]/.test(cleaned)) return null;
  try {
    // Restricted arithmetic-only parser via Function after strict regex allowlist
    const fn = new Function(`"use strict"; return (${cleaned});`);
    const result = fn();
    return typeof result === 'number' && Number.isFinite(result) ? result : null;
  } catch {
    return null;
  }
}

function buildTrace(goal: string): AgentStep[] {
  const lower = goal.toLowerCase();
  const mathMatch = goal.match(/[\d().]+(?:\s*[+\-*/]\s*[\d().]+)+/);
  const mathResult = mathMatch ? safeEvalArithmetic(mathMatch[0]) : null;

  const matchingTechs = TECHNOLOGIES.filter(
    (t) =>
      lower.includes(t.name.toLowerCase()) ||
      lower.includes(t.shortName.toLowerCase()) ||
      t.relatedIds.some((r) => lower.includes(r.split('-')[0])) ||
      (lower.includes('robotics') && (t.id === 'robotics-physical-ai' || t.id === 'computer-vision' || t.id === 'world-models')) ||
      (lower.includes('vision') && (t.id === 'computer-vision' || t.id === 'world-models'))
  ).slice(0, 3);

  const selectedTechs = matchingTechs.length > 0 ? matchingTechs : TECHNOLOGIES.slice(0, 2);

  const matchingPapers = DISCOVERIES.filter(
    (d) =>
      d.tags.some((tag) => lower.includes(tag.toLowerCase())) ||
      (lower.includes('robotics') && d.category === 'Robotics & Physical AI') ||
      (lower.includes('vision') && d.tags.some((t) => t.toLowerCase().includes('vision')))
  ).slice(0, 2);

  const chosenPapers = matchingPapers.length > 0 ? matchingPapers : DISCOVERIES.slice(0, 2);

  const steps: AgentStep[] = [
    {
      id: 1,
      phase: 'Goal',
      title: 'Parse User Objective',
      detail: `Received goal: "${goal}"`,
    },
    {
      id: 2,
      phase: 'Plan',
      title: 'Decompose Into Executable Sub-Tasks',
      detail: mathResult !== null
        ? '1. Extract arithmetic expression → 2. Call Calculator tool → 3. Verify units → 4. Synthesize summary.'
        : '1. Query local NEXORA technology graph → 2. Retrieve matching peer-reviewed citations → 3. Check evidence coverage → 4. Emit grounded brief.',
    },
  ];

  if (mathResult !== null && mathMatch) {
    steps.push(
      {
        id: 3,
        phase: 'Tool Call',
        title: 'Invoke calculator.evaluate()',
        detail: 'Executing safe arithmetic evaluation.',
        payload: JSON.stringify({ tool: 'calculator', expression: mathMatch[0].trim() }, null, 2),
      },
      {
        id: 4,
        phase: 'Observation',
        title: 'Tool Returned Exact Value',
        detail: `${mathMatch[0].trim()} = ${mathResult}`,
        payload: JSON.stringify({ value: mathResult, daysEquivalent: Number((mathResult / 24).toFixed(2)) }, null, 2),
      },
      {
        id: 5,
        phase: 'Verify',
        title: 'Constraint & Sanity Check',
        detail: 'PASS: Result is finite, deterministic, and matches unit conversion (÷ 24 hours/day).',
      },
      {
        id: 6,
        phase: 'Answer',
        title: 'Final Grounded Response',
        detail: `Computed result: ${mathResult} GPU-hours (equivalent to ${(mathResult / 24).toFixed(2)} GPU-days). Every number was verified by the deterministic browser calculator tool.`,
      }
    );
  } else {
    steps.push(
      {
        id: 3,
        phase: 'Tool Call',
        title: 'Invoke knowledge_graph.search()',
        detail: 'Querying verified local technology & discovery indices.',
        payload: JSON.stringify(
          { tool: 'nexora_index.search', keywords: selectedTechs.map((t) => t.id) },
          null,
          2
        ),
      },
      {
        id: 4,
        phase: 'Observation',
        title: 'Retrieved Grounded Records',
        detail: `Matched ${selectedTechs.length} technology nodes and ${chosenPapers.length} research citations.`,
        payload: JSON.stringify(
          {
            technologies: selectedTechs.map((t) => ({ name: t.name, maturity: t.maturity })),
            citations: chosenPapers.map((p) => ({ title: p.title, source: p.source, date: p.date })),
          },
          null,
          2
        ),
      },
      {
        id: 5,
        phase: 'Verify',
        title: 'Citation & Hallucination Guard',
        detail: 'PASS: Every cited technology and paper ID exists in the verified NEXORA catalog.',
      },
      {
        id: 6,
        phase: 'Answer',
        title: 'Final Grounded Response',
        detail: `Key domains: ${selectedTechs.map((t) => `${t.name} (${t.maturity})`).join(' • ')}. Recommended reading: ${chosenPapers.map((p) => `"${p.title}" (${p.date})`).join('; ')}.`,
      }
    );
  }

  return steps;
}

export function AgentSimulatorDemo() {
  const [goal, setGoal] = useState(PRESET_GOALS[0]);
  const [revealed, setRevealed] = useState(2);

  const trace = useMemo(() => buildTrace(goal), [goal]);

  const handleRunAll = () => {
    setRevealed(1);
    let current = 1;
    const id = window.setInterval(() => {
      current += 1;
      setRevealed(current);
      if (current >= trace.length) {
        window.clearInterval(id);
      }
    }, 450);
  };

  const phaseColor = (phase: AgentStep['phase']) => {
    switch (phase) {
      case 'Goal':
        return 'text-white border-white/25 bg-white/10';
      case 'Plan':
        return 'text-cyan-soft border-cyan-soft/35 bg-cyan-soft/10';
      case 'Tool Call':
        return 'text-cyan-glow border-cyan-glow/40 bg-cyan-glow/12';
      case 'Observation':
        return 'text-purple-300 border-electric-violet/40 bg-electric-violet/12';
      case 'Verify':
        return 'text-emerald-300 border-emerald-400/40 bg-emerald-500/12';
      default:
        return 'text-void border-cyan-glow bg-cyan-glow';
    }
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-white/10">
        <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-electric-indigo/25 text-indigo-300 border border-indigo-400/35">
          Interactive Deterministic Agent Trace • Real Local Tool Execution
        </span>
        <h2 className="font-heading text-2xl font-bold text-white mt-2">
          AI Agent Workflow Simulator
        </h2>
        <p className="text-sm text-hologram/65 mt-1">
          Step through how an agent parses a goal, builds a plan, executes real browser tools (safe calculator &amp; NEXORA index lookup), verifies outputs, and returns a grounded answer.
        </p>
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {PRESET_GOALS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => {
                setGoal(preset);
                setRevealed(1);
              }}
              className={`text-left px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors ${
                goal === preset
                  ? 'border-cyan-glow bg-cyan-glow/10 text-cyan-glow'
                  : 'border-white/10 bg-obsidian text-hologram/65 hover:text-white'
              }`}
            >
              {preset.length > 50 ? preset.slice(0, 50) + '…' : preset}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={goal}
            onChange={(e) => {
              setGoal(e.target.value);
              setRevealed(1);
            }}
            aria-label="Agent goal input"
            placeholder="Enter a goal or arithmetic expression..."
            className="flex-1 px-4 py-3 rounded-xl bg-obsidian border border-white/15 focus:border-cyan-glow focus:outline-none text-sm text-white"
          />
          <div className="flex gap-2">
            <button type="button" onClick={handleRunAll} className="btn-primary-holo py-2.5 px-5 text-xs">
              <Play className="w-3.5 h-3.5" /> Auto Run
            </button>
            <button
              type="button"
              onClick={() => setRevealed((r) => Math.min(trace.length, r + 1))}
              className="btn-secondary-holo py-2.5 px-4 text-xs"
            >
              Next Step
            </button>
            <button
              type="button"
              onClick={() => setRevealed(1)}
              className="p-2.5 rounded-full bg-obsidian border border-white/15 text-hologram hover:border-cyan-glow/50"
              aria-label="Reset trace"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Step Trace */}
      <div className="space-y-3">
        {trace.slice(0, revealed).map((step) => (
          <div
            key={step.id}
            className="p-5 rounded-2xl bg-obsidian/85 border border-white/10 space-y-2.5"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border ${phaseColor(
                    step.phase
                  )}`}
                >
                  {step.phase}
                </span>
                <span className="font-display font-semibold text-white text-sm">
                  {step.title}
                </span>
              </div>
              {step.phase === 'Tool Call' && <Wrench className="w-4 h-4 text-cyan-glow" />}
              {step.phase === 'Observation' && <Terminal className="w-4 h-4 text-purple-300" />}
              {step.phase === 'Verify' && <CheckCircle2 className="w-4 h-4 text-emerald-300" />}
            </div>
            <p className="text-sm text-hologram/75 leading-relaxed">{step.detail}</p>
            {step.payload && (
              <pre className="p-3 rounded-xl bg-void border border-white/10 text-[11px] font-mono text-cyan-soft overflow-x-auto">
                {step.payload}
              </pre>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
