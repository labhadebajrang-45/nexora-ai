import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, StepForward } from 'lucide-react';

type DatasetType = 'xor' | 'circle' | 'quadrant';

interface DataPoint {
  x: number;
  y: number;
  label: number; // -1 or 1
}

interface NetworkState {
  sizes: number[];
  weights: number[][][]; // weights[layer][to][from]
  biases: number[][]; // biases[layer][to]
}

function generateDataset(type: DatasetType, count = 120): DataPoint[] {
  const pts: DataPoint[] = [];
  for (let i = 0; i < count; i++) {
    const x = Math.random() * 2 - 1;
    const y = Math.random() * 2 - 1;
    let label = 1;
    if (type === 'xor') {
      label = x * y >= 0 ? 1 : -1;
    } else if (type === 'circle') {
      label = x * x + y * y < 0.42 ? 1 : -1;
    } else {
      label = x > 0 && y > 0 ? 1 : -1;
    }
    pts.push({ x, y, label });
  }
  return pts;
}

function createNetwork(sizes: number[]): NetworkState {
  const weights: number[][][] = [];
  const biases: number[][] = [];
  for (let l = 1; l < sizes.length; l++) {
    const scale = Math.sqrt(2 / (sizes[l - 1] + sizes[l]));
    const layerW: number[][] = [];
    const layerB: number[] = [];
    for (let j = 0; j < sizes[l]; j++) {
      const row: number[] = [];
      for (let i = 0; i < sizes[l - 1]; i++) {
        row.push((Math.random() * 2 - 1) * scale * 1.4);
      }
      layerW.push(row);
      layerB.push((Math.random() * 2 - 1) * 0.15);
    }
    weights.push(layerW);
    biases.push(layerB);
  }
  return { sizes, weights, biases };
}

function forward(net: NetworkState, input: number[]): number[][] {
  const activations: number[][] = [input];
  let curr = input;
  for (let l = 0; l < net.weights.length; l++) {
    const next: number[] = [];
    for (let j = 0; j < net.weights[l].length; j++) {
      let sum = net.biases[l][j];
      for (let i = 0; i < curr.length; i++) {
        sum += net.weights[l][j][i] * curr[i];
      }
      next.push(Math.tanh(sum));
    }
    activations.push(next);
    curr = next;
  }
  return activations;
}

function trainEpoch(net: NetworkState, data: DataPoint[], lr: number): number {
  let totalLoss = 0;
  for (const pt of data) {
    const acts = forward(net, [pt.x, pt.y]);
    const outIdx = acts.length - 1;
    const output = acts[outIdx][0];
    const err = output - pt.label;
    totalLoss += err * err;

    const deltas: number[][] = new Array(net.weights.length);
    for (let l = net.weights.length - 1; l >= 0; l--) {
      const layerActs = acts[l + 1];
      const delta = new Array(layerActs.length);
      if (l === net.weights.length - 1) {
        for (let j = 0; j < layerActs.length; j++) {
          const a = layerActs[j];
          delta[j] = (a - pt.label) * (1 - a * a);
        }
      } else {
        for (let j = 0; j < layerActs.length; j++) {
          let sum = 0;
          for (let k = 0; k < net.weights[l + 1].length; k++) {
            sum += net.weights[l + 1][k][j] * deltas[l + 1][k];
          }
          const a = layerActs[j];
          delta[j] = sum * (1 - a * a);
        }
      }
      deltas[l] = delta;
    }

    for (let l = 0; l < net.weights.length; l++) {
      const prevActs = acts[l];
      for (let j = 0; j < net.weights[l].length; j++) {
        for (let i = 0; i < prevActs.length; i++) {
          net.weights[l][j][i] -= lr * deltas[l][j] * prevActs[i];
        }
        net.biases[l][j] -= lr * deltas[l][j];
      }
    }
  }
  return totalLoss / data.length;
}

export function NeuralNetworkDemo() {
  const [datasetType, setDatasetType] = useState<DatasetType>('xor');
  const [hiddenLayers, setHiddenLayers] = useState(2);
  const [neuronsPerLayer, setNeuronsPerLayer] = useState(4);
  const [learningRate, setLearningRate] = useState(0.06);
  const [running, setRunning] = useState(false);
  const [epoch, setEpoch] = useState(0);
  const [loss, setLoss] = useState(0);
  const [accuracy, setAccuracy] = useState(0);
  const [snapshot, setSnapshot] = useState<NetworkState | null>(null);
  const [lastSample, setLastSample] = useState<number[][]>([[0, 0]]);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const netRef = useRef<NetworkState>(createNetwork([2, 4, 4, 1]));
  const dataRef = useRef<DataPoint[]>(generateDataset('xor'));

  const drawBoundary = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    const step = 6;
    const net = netRef.current;

    for (let px = 0; px < w; px += step) {
      for (let py = 0; py < h; py += step) {
        const x = (px / w) * 2 - 1;
        const y = -((py / h) * 2 - 1);
        const acts = forward(net, [x, y]);
        const v = acts[acts.length - 1][0]; // -1..1
        const t = (v + 1) / 2;
        const r = Math.round(139 * (1 - t) + 0 * t);
        const g = Math.round(92 * (1 - t) + 225 * t);
        const b = Math.round(246 * (1 - t) + 255 * t);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${0.18 + Math.abs(v) * 0.42})`;
        ctx.fillRect(px, py, step, step);
      }
    }

    // Draw dataset points
    for (const pt of dataRef.current) {
      const px = ((pt.x + 1) / 2) * w;
      const py = ((-pt.y + 1) / 2) * h;
      ctx.beginPath();
      ctx.arc(px, py, 4.2, 0, Math.PI * 2);
      ctx.fillStyle = pt.label > 0 ? '#00f0ff' : '#a855f7';
      ctx.fill();
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = '#03050a';
      ctx.stroke();
    }
  }, []);

  const evaluate = useCallback(() => {
    const net = netRef.current;
    let correct = 0;
    let mse = 0;
    for (const pt of dataRef.current) {
      const out = forward(net, [pt.x, pt.y]).slice(-1)[0][0];
      if ((out >= 0 ? 1 : -1) === pt.label) correct++;
      mse += (out - pt.label) ** 2;
    }
    setLoss(mse / dataRef.current.length);
    setAccuracy((correct / dataRef.current.length) * 100);
    setLastSample(forward(net, [0.65, -0.45]));
    setSnapshot({
      sizes: [...net.sizes],
      weights: net.weights.map((l) => l.map((r) => [...r])),
      biases: net.biases.map((b) => [...b]),
    });
    drawBoundary();
  }, [drawBoundary]);

  const resetAll = useCallback(
    (ds: DatasetType = datasetType, layers = hiddenLayers, neurons = neuronsPerLayer) => {
      setRunning(false);
      const sizes = [2, ...Array(layers).fill(neurons), 1];
      netRef.current = createNetwork(sizes);
      dataRef.current = generateDataset(ds);
      setEpoch(0);
      evaluate();
    },
    [datasetType, hiddenLayers, neuronsPerLayer, evaluate]
  );

  useEffect(() => {
    resetAll(datasetType, hiddenLayers, neuronsPerLayer);
  }, [datasetType, hiddenLayers, neuronsPerLayer, resetAll]);

  useEffect(() => {
    if (!running) return;
    let raf = 0;
    const tick = () => {
      trainEpoch(netRef.current, dataRef.current, learningRate);
      setEpoch((e) => e + 1);
      evaluate();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running, learningRate, evaluate]);

  const handleStep = () => {
    trainEpoch(netRef.current, dataRef.current, learningRate);
    setEpoch((e) => e + 1);
    evaluate();
  };

  // SVG node layout
  const svgW = 460;
  const svgH = 260;
  const netSnap = snapshot ?? netRef.current;
  const layerPositions = netSnap.sizes.map((count, lIdx) => {
    const x = 48 + (lIdx / (netSnap.sizes.length - 1)) * (svgW - 96);
    return Array.from({ length: count }, (_, nIdx) => {
      const y = count === 1 ? svgH / 2 : 34 + (nIdx / (count - 1)) * (svgH - 68);
      return { x, y };
    });
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-cyan-glow/15 text-cyan-glow border border-cyan-glow/30">
            Real Browser Computation • Tanh MLP + Backpropagation
          </span>
          <h2 className="font-heading text-2xl font-bold text-white mt-2">
            Neural Network Visualizer
          </h2>
          <p className="text-sm text-hologram/65 mt-1">
            Train a real multi-layer perceptron from scratch directly in JavaScript and watch weights and the decision boundary converge live.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="btn-primary-holo py-2.5 px-5 text-xs"
          >
            {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{running ? 'Pause' : 'Train Live'}</span>
          </button>
          <button
            type="button"
            onClick={handleStep}
            className="btn-secondary-holo py-2.5 px-4 text-xs"
            title="Run 1 epoch"
          >
            <StepForward className="w-3.5 h-3.5" /> Step
          </button>
          <button
            type="button"
            onClick={() => resetAll()}
            className="p-2.5 rounded-full bg-obsidian border border-white/15 hover:border-cyan-glow/50 text-hologram"
            title="Reset weights"
            aria-label="Reset neural network"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-obsidian/70 border border-white/10">
          <label className="block text-[11px] font-mono uppercase tracking-wider text-hologram/55 mb-2">
            Dataset Pattern
          </label>
          <div className="flex gap-1.5">
            {(['xor', 'circle', 'quadrant'] as DatasetType[]).map((ds) => (
              <button
                key={ds}
                type="button"
                onClick={() => setDatasetType(ds)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-mono uppercase transition-colors ${
                  datasetType === ds
                    ? 'bg-cyan-glow text-void font-semibold'
                    : 'bg-white/5 text-hologram/70 hover:bg-white/10'
                }`}
              >
                {ds}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-obsidian/70 border border-white/10">
          <label className="flex justify-between text-[11px] font-mono uppercase tracking-wider text-hologram/55 mb-2">
            <span>Hidden Layers</span>
            <span className="text-cyan-glow">{hiddenLayers}</span>
          </label>
          <input
            type="range"
            min={1}
            max={3}
            value={hiddenLayers}
            onChange={(e) => setHiddenLayers(Number(e.target.value))}
            className="w-full accent-[#00f0ff]"
          />
        </div>

        <div className="p-4 rounded-xl bg-obsidian/70 border border-white/10">
          <label className="flex justify-between text-[11px] font-mono uppercase tracking-wider text-hologram/55 mb-2">
            <span>Neurons / Layer</span>
            <span className="text-cyan-glow">{neuronsPerLayer}</span>
          </label>
          <input
            type="range"
            min={2}
            max={6}
            value={neuronsPerLayer}
            onChange={(e) => setNeuronsPerLayer(Number(e.target.value))}
            className="w-full accent-[#00f0ff]"
          />
        </div>

        <div className="p-4 rounded-xl bg-obsidian/70 border border-white/10">
          <label className="flex justify-between text-[11px] font-mono uppercase tracking-wider text-hologram/55 mb-2">
            <span>Learning Rate</span>
            <span className="text-cyan-glow">{learningRate.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min={0.01}
            max={0.2}
            step={0.01}
            value={learningRate}
            onChange={(e) => setLearningRate(Number(e.target.value))}
            className="w-full accent-[#00f0ff]"
          />
        </div>
      </div>

      {/* Live Metrics */}
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-obsidian/80 border border-white/10 text-center">
          <div className="text-[10px] font-mono uppercase tracking-widest text-hologram/45">Epoch</div>
          <div className="font-heading text-2xl font-bold text-white mt-1">{epoch}</div>
        </div>
        <div className="p-4 rounded-xl bg-obsidian/80 border border-white/10 text-center">
          <div className="text-[10px] font-mono uppercase tracking-widest text-hologram/45">MSE Loss</div>
          <div className="font-heading text-2xl font-bold text-cyan-glow mt-1">{loss.toFixed(3)}</div>
        </div>
        <div className="p-4 rounded-xl bg-obsidian/80 border border-white/10 text-center">
          <div className="text-[10px] font-mono uppercase tracking-widest text-hologram/45">Accuracy</div>
          <div className="font-heading text-2xl font-bold text-electric-violet mt-1">{accuracy.toFixed(1)}%</div>
        </div>
      </div>

      {/* Visualizations */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
        <div className="lg:col-span-3 p-4 rounded-2xl bg-obsidian/85 border border-white/10">
          <div className="flex items-center justify-between text-[11px] font-mono text-hologram/55 mb-2">
            <span>Network Graph (Cyan = +weight, Violet = -weight)</span>
            <span>Probe input: (0.65, -0.45)</span>
          </div>
          <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-auto">
            {netSnap.weights.map((layerW, lIdx) =>
              layerW.map((row, toIdx) =>
                row.map((w, fromIdx) => {
                  const p1 = layerPositions[lIdx][fromIdx];
                  const p2 = layerPositions[lIdx + 1][toIdx];
                  const mag = Math.min(Math.abs(w) * 1.4, 3.6);
                  return (
                    <line
                      key={`${lIdx}-${fromIdx}-${toIdx}`}
                      x1={p1.x}
                      y1={p1.y}
                      x2={p2.x}
                      y2={p2.y}
                      stroke={w >= 0 ? '#00f0ff' : '#a855f7'}
                      strokeOpacity={Math.min(0.2 + Math.abs(w) * 0.45, 0.9)}
                      strokeWidth={Math.max(0.7, mag)}
                    />
                  );
                })
              )
            )}
            {layerPositions.map((layer, lIdx) =>
              layer.map((pos, nIdx) => {
                const act = lastSample[lIdx]?.[nIdx] ?? 0;
                const fill =
                  act >= 0
                    ? `rgba(0, 240, 255, ${0.25 + Math.abs(act) * 0.75})`
                    : `rgba(168, 85, 247, ${0.25 + Math.abs(act) * 0.75})`;
                return (
                  <g key={`n-${lIdx}-${nIdx}`}>
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={13}
                      fill={fill}
                      stroke="#e2f1ff"
                      strokeWidth={1.2}
                    />
                    <text
                      x={pos.x}
                      y={pos.y + 3.5}
                      textAnchor="middle"
                      fill="#03050a"
                      fontSize="8.5"
                      fontFamily="monospace"
                      fontWeight="700"
                    >
                      {act.toFixed(1)}
                    </text>
                  </g>
                );
              })
            )}
          </svg>
        </div>

        <div className="lg:col-span-2 p-4 rounded-2xl bg-obsidian/85 border border-white/10">
          <div className="text-[11px] font-mono text-hologram/55 mb-2">
            Learned Decision Boundary
          </div>
          <canvas
            ref={canvasRef}
            width={240}
            height={240}
            className="w-full aspect-square rounded-xl border border-white/10 bg-void"
          />
          <p className="text-[11px] text-hologram/50 mt-2 leading-relaxed">
            Each colored pixel shows the network&apos;s predicted output for coordinate (x, y). Click <strong>Train Live</strong> to watch gradients bend the boundary around the data clusters.
          </p>
        </div>
      </div>
    </div>
  );
}
