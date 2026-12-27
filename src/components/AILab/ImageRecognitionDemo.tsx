import { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, ImagePlus, Loader2, Sparkles } from 'lucide-react';

interface Prediction {
  className: string;
  probability: number;
}

interface ImageTelemetry {
  width: number;
  height: number;
  avgBrightness: number;
  contrast: number;
  edgeDensity: number;
  dominantHex: string[];
}

export function ImageRecognitionDemo() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [telemetry, setTelemetry] = useState<ImageTelemetry | null>(null);
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [modelStatus, setModelStatus] = useState<'idle' | 'loading' | 'classifying' | 'ready' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const imgRef = useRef<HTMLImageElement>(null);
  const modelRef = useRef<{ classify: (el: HTMLImageElement) => Promise<Prediction[]> } | null>(null);

  const computeTelemetry = (img: HTMLImageElement) => {
    const canvas = document.createElement('canvas');
    const maxDim = 160;
    const scale = Math.min(maxDim / img.naturalWidth, maxDim / img.naturalHeight, 1);
    canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);

    let sumLum = 0;
    const lums: number[] = [];
    const buckets = new Map<string, number>();

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      sumLum += lum;
      lums.push(lum);

      const qr = Math.round(r / 48) * 48;
      const qg = Math.round(g / 48) * 48;
      const qb = Math.round(b / 48) * 48;
      const key = `#${[qr, qg, qb].map((v) => Math.min(255, v).toString(16).padStart(2, '0')).join('')}`;
      buckets.set(key, (buckets.get(key) || 0) + 1);
    }

    const avg = sumLum / lums.length;
    const variance = lums.reduce((acc, v) => acc + (v - avg) ** 2, 0) / lums.length;
    let strongEdges = 0;
    for (let y = 0; y < height - 1; y++) {
      for (let x = 0; x < width - 1; x++) {
        const idx = y * width + x;
        const dx = Math.abs(lums[idx] - lums[idx + 1]);
        const dy = Math.abs(lums[idx] - lums[idx + width]);
        if (dx + dy > 42) strongEdges++;
      }
    }

    const dominantHex = [...buckets.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([hex]) => hex);

    setTelemetry({
      width: img.naturalWidth,
      height: img.naturalHeight,
      avgBrightness: Math.round((avg / 255) * 100),
      contrast: Math.round(Math.sqrt(variance)),
      edgeDensity: Math.round((strongEdges / (width * height)) * 100),
      dominantHex,
    });
  };

  useEffect(() => {
    // Load a built-in canvas sample image initially
    const canvas = document.createElement('canvas');
    canvas.width = 400;
    canvas.height = 300;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 400, 300);
      grad.addColorStop(0, '#09152b');
      grad.addColorStop(1, '#1e1b4b');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 400, 300);
      // Draw stylized coffee mug / geometric test object
      ctx.fillStyle = '#00f0ff';
      ctx.beginPath();
      ctx.arc(200, 150, 74, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#e2f1ff';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(200, 150, 128, 34, -0.35, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#03050a';
      ctx.font = 'bold 18px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('SAMPLE', 200, 156);
      setImageSrc(canvas.toDataURL('image/png'));
      setFileName('sample-orbital-graphic.png');
    }
  }, []);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      setImageSrc(String(reader.result));
      setFileName(file.name);
      setPredictions([]);
      setModelStatus('idle');
      setErrorMsg('');
    };
    reader.readAsDataURL(file);
  };

  const runMobileNet = async () => {
    if (!imgRef.current) return;
    setErrorMsg('');
    setPredictions([]);
    try {
      if (!modelRef.current) {
        setModelStatus('loading');
        const tf = await import('@tensorflow/tfjs');
        await tf.ready();
        const mobilenet = await import('@tensorflow-models/mobilenet');
        modelRef.current = await mobilenet.load({ version: 2, alpha: 1.0 });
      }
      setModelStatus('classifying');
      const results = await modelRef.current.classify(imgRef.current);
      setPredictions(results);
      setModelStatus('ready');
    } catch (err) {
      console.error(err);
      setModelStatus('error');
      setErrorMsg(
        'Could not download MobileNet weights (network/offline or CDN blocked). Local pixel telemetry above is still 100% real and computed on-device.'
      );
    }
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-white/10">
        <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-cyan-glow/15 text-cyan-glow border border-cyan-glow/30">
          TensorFlow.js MobileNet v2 + On-Device Pixel Diagnostics
        </span>
        <h2 className="font-heading text-2xl font-bold text-white mt-2">
          Image Recognition Demo
        </h2>
        <p className="text-sm text-hologram/65 mt-1">
          Upload any photograph (processed locally in your browser, never sent to a server). Click <strong>Run MobileNet Classifier</strong> to download the real TensorFlow.js vision model and inspect top prediction labels &amp; confidence scores.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <label className="group block rounded-2xl border-2 border-dashed border-white/15 hover:border-cyan-glow/55 bg-obsidian/70 p-4 cursor-pointer transition-colors text-center">
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleFile(f);
              }}
            />
            {imageSrc ? (
              <div className="space-y-3">
                <img
                  ref={imgRef}
                  src={imageSrc}
                  alt="Uploaded preview for classification"
                  onLoad={(e) => computeTelemetry(e.currentTarget)}
                  className="max-h-72 mx-auto rounded-xl object-contain border border-white/10"
                  crossOrigin="anonymous"
                />
                <div className="text-xs font-mono text-hologram/55">
                  {fileName} • Click to upload another image
                </div>
              </div>
            ) : (
              <div className="py-12">
                <ImagePlus className="w-8 h-8 mx-auto text-cyan-glow mb-2" />
                <span className="text-sm text-white">Click to upload an image</span>
              </div>
            )}
          </label>

          <button
            type="button"
            onClick={runMobileNet}
            disabled={!imageSrc || modelStatus === 'loading' || modelStatus === 'classifying'}
            className="btn-primary-holo w-full disabled:opacity-60"
          >
            {modelStatus === 'loading' || modelStatus === 'classifying' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>
                  {modelStatus === 'loading'
                    ? 'Loading MobileNet v2 Model...'
                    : 'Running Neural Inference...'}
                </span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Run MobileNet Classifier</span>
              </>
            )}
          </button>
        </div>

        <div className="space-y-5">
          {/* Model Output */}
          <div className="p-5 rounded-2xl bg-obsidian/85 border border-white/10">
            <h3 className="font-display font-semibold text-white text-sm mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-glow" />
              MobileNet v2 Predictions (1,000 ImageNet Classes)
            </h3>

            {modelStatus === 'idle' && (
              <p className="text-xs text-hologram/55 leading-relaxed">
                Ready. Upload a real photo (cat, keyboard, coffee cup, car, flower, etc.) and run the classifier to download the ~14 MB MobileNet weights from TensorFlow Hub / CDN into browser memory.
              </p>
            )}

            {modelStatus === 'error' && (
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/30 flex items-start gap-2.5 text-xs text-amber-200">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {predictions.length > 0 && (
              <div className="space-y-3">
                {predictions.map((p, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-white truncate pr-3 capitalize">{p.className}</span>
                      <span className="text-cyan-glow shrink-0">
                        {(p.probability * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-glow to-electric-violet transition-all duration-500"
                        style={{ width: `${Math.max(2, p.probability * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Instant Real Pixel Telemetry */}
          {telemetry && (
            <div className="p-5 rounded-2xl bg-obsidian/85 border border-white/10">
              <h3 className="font-display font-semibold text-white text-sm mb-3">
                Instant On-Device Pixel Diagnostics
              </h3>
              <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-3 rounded-xl bg-void border border-white/10">
                  <span className="text-hologram/45 block text-[10px] uppercase">Resolution</span>
                  <span className="text-white mt-0.5 block">
                    {telemetry.width} × {telemetry.height}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-void border border-white/10">
                  <span className="text-hologram/45 block text-[10px] uppercase">Avg Brightness</span>
                  <span className="text-cyan-glow mt-0.5 block">{telemetry.avgBrightness}%</span>
                </div>
                <div className="p-3 rounded-xl bg-void border border-white/10">
                  <span className="text-hologram/45 block text-[10px] uppercase">RMS Contrast</span>
                  <span className="text-electric-violet mt-0.5 block">{telemetry.contrast}</span>
                </div>
                <div className="p-3 rounded-xl bg-void border border-white/10">
                  <span className="text-hologram/45 block text-[10px] uppercase">Edge Density</span>
                  <span className="text-white mt-0.5 block">{telemetry.edgeDensity}%</span>
                </div>
              </div>
              <div className="mt-4">
                <span className="text-[10px] font-mono uppercase text-hologram/45 block mb-2">
                  Dominant Color Quantization
                </span>
                <div className="flex gap-2">
                  {telemetry.dominantHex.map((hex) => (
                    <div
                      key={hex}
                      className="flex-1 rounded-lg border border-white/15 p-2 flex flex-col items-center gap-1 bg-void"
                    >
                      <div className="w-full h-5 rounded" style={{ backgroundColor: hex }} />
                      <span className="text-[10px] font-mono text-hologram/70">{hex}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
