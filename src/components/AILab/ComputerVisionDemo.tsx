import { useCallback, useEffect, useRef, useState } from 'react';
import { Upload } from 'lucide-react';

type FilterId = 'original' | 'grayscale' | 'sobel' | 'sharpen' | 'blur' | 'threshold';

const FILTER_META: Record<
  FilterId,
  { label: string; desc: string; kernel?: number[][] }
> = {
  original: {
    label: 'Original RGB',
    desc: 'Raw 3-channel pixel tensor (Red, Green, Blue values 0–255).',
  },
  grayscale: {
    label: 'Luminance',
    desc: 'Converts RGB to perceived intensity: Y = 0.299R + 0.587G + 0.114B.',
  },
  sobel: {
    label: 'Sobel Edges',
    desc: 'Combines horizontal (Gx) and vertical (Gy) gradient kernels to extract object contours.',
    kernel: [
      [-1, 0, 1],
      [-2, 0, 2],
      [-1, 0, 1],
    ],
  },
  sharpen: {
    label: 'Sharpen Kernel',
    desc: 'Amplifies center pixel contrast relative to its 4-connected neighbors.',
    kernel: [
      [0, -1, 0],
      [-1, 5, -1],
      [0, -1, 0],
    ],
  },
  blur: {
    label: 'Box Blur',
    desc: 'Low-pass spatial filter averaging a 3×3 neighborhood to suppress noise.',
    kernel: [
      [1, 1, 1],
      [1, 1, 1],
      [1, 1, 1],
    ],
  },
  threshold: {
    label: 'Binary Mask',
    desc: 'Segments foreground from background using an adjustable intensity threshold.',
  },
};

export function ComputerVisionDemo() {
  const [filter, setFilter] = useState<FilterId>('sobel');
  const [threshold, setThreshold] = useState(120);
  const [scene, setScene] = useState<'grid' | 'orbit' | 'upload'>('orbit');
  const sourceCanvasRef = useRef<HTMLCanvasElement>(null);
  const outputCanvasRef = useRef<HTMLCanvasElement>(null);
  const uploadedImgRef = useRef<HTMLImageElement | null>(null);

  const drawScene = useCallback(() => {
    const src = sourceCanvasRef.current;
    if (!src) return;
    const ctx = src.getContext('2d');
    if (!ctx) return;
    const w = src.width;
    const h = src.height;

    if (scene === 'upload' && uploadedImgRef.current) {
      ctx.fillStyle = '#03050a';
      ctx.fillRect(0, 0, w, h);
      const img = uploadedImgRef.current;
      const scale = Math.min(w / img.width, h / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
      return;
    }

    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#070f22');
    bg.addColorStop(1, '#151030');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    if (scene === 'orbit') {
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.25)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.ellipse(w / 2, h / 2, 55 + i * 28, 22 + i * 14, -0.3 + i * 0.25, 0, Math.PI * 2);
        ctx.stroke();
      }
      const orb = ctx.createRadialGradient(w / 2 - 18, h / 2 - 18, 6, w / 2, h / 2, 58);
      orb.addColorStop(0, '#ffffff');
      orb.addColorStop(0.4, '#00f0ff');
      orb.addColorStop(1, '#4f46e5');
      ctx.fillStyle = orb;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, 56, 0, Math.PI * 2);
      ctx.fill();
      // geometric cubes
      ctx.fillStyle = '#a855f7';
      ctx.fillRect(42, 42, 46, 46);
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.moveTo(w - 40, h - 38);
      ctx.lineTo(w - 92, h - 38);
      ctx.lineTo(w - 66, h - 92);
      ctx.closePath();
      ctx.fill();
    } else {
      // Architectural high-contrast grid
      for (let y = 20; y < h; y += 36) {
        for (let x = 20; x < w; x += 48) {
          ctx.fillStyle = (x + y) % 96 === 0 ? '#00f0ff' : '#e2f1ff';
          ctx.fillRect(x, y, 28, 20);
        }
      }
      ctx.strokeStyle = '#a855f7';
      ctx.lineWidth = 6;
      ctx.strokeRect(86, 52, 148, 136);
    }
  }, [scene]);

  const applyFilter = useCallback(() => {
    const src = sourceCanvasRef.current;
    const out = outputCanvasRef.current;
    if (!src || !out) return;
    const sCtx = src.getContext('2d');
    const oCtx = out.getContext('2d');
    if (!sCtx || !oCtx) return;

    const w = src.width;
    const h = src.height;
    const input = sCtx.getImageData(0, 0, w, h);
    const output = oCtx.createImageData(w, h);
    const d = input.data;
    const res = output.data;

    const lumAt = (x: number, y: number) => {
      const cx = Math.max(0, Math.min(w - 1, x));
      const cy = Math.max(0, Math.min(h - 1, y));
      const i = (cy * w + cx) * 4;
      return 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
    };

    if (filter === 'original') {
      res.set(d);
    } else if (filter === 'grayscale' || filter === 'threshold') {
      for (let i = 0; i < d.length; i += 4) {
        const l = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
        const v = filter === 'threshold' ? (l >= threshold ? 255 : 0) : l;
        res[i] = filter === 'threshold' && v > 0 ? 0 : v;
        res[i + 1] = v;
        res[i + 2] = v;
        res[i + 3] = 255;
      }
    } else if (filter === 'sobel') {
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const gx =
            -lumAt(x - 1, y - 1) + lumAt(x + 1, y - 1) +
            -2 * lumAt(x - 1, y) + 2 * lumAt(x + 1, y) +
            -lumAt(x - 1, y + 1) + lumAt(x + 1, y + 1);
          const gy =
            -lumAt(x - 1, y - 1) - 2 * lumAt(x, y - 1) - lumAt(x + 1, y - 1) +
            lumAt(x - 1, y + 1) + 2 * lumAt(x, y + 1) + lumAt(x + 1, y + 1);
          const mag = Math.min(255, Math.sqrt(gx * gx + gy * gy));
          const i = (y * w + x) * 4;
          res[i] = mag * 0.15;
          res[i + 1] = mag * 0.94;
          res[i + 2] = mag;
          res[i + 3] = 255;
        }
      }
    } else {
      const k =
        filter === 'sharpen'
          ? [0, -1, 0, -1, 5, -1, 0, -1, 0]
          : [1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9];
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          let r = 0, g = 0, b = 0;
          for (let ky = -1; ky <= 1; ky++) {
            for (let kx = -1; kx <= 1; kx++) {
              const cx = Math.max(0, Math.min(w - 1, x + kx));
              const cy = Math.max(0, Math.min(h - 1, y + ky));
              const weight = k[(ky + 1) * 3 + (kx + 1)];
              const idx = (cy * w + cx) * 4;
              r += d[idx] * weight;
              g += d[idx + 1] * weight;
              b += d[idx + 2] * weight;
            }
          }
          const i = (y * w + x) * 4;
          res[i] = Math.max(0, Math.min(255, r));
          res[i + 1] = Math.max(0, Math.min(255, g));
          res[i + 2] = Math.max(0, Math.min(255, b));
          res[i + 3] = 255;
        }
      }
    }

    oCtx.putImageData(output, 0, 0);
  }, [filter, threshold]);

  useEffect(() => {
    drawScene();
    applyFilter();
  }, [drawScene, applyFilter]);

  const handleUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        uploadedImgRef.current = img;
        setScene('upload');
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const activeMeta = FILTER_META[filter];

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-white/10">
        <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-cyan-glow/15 text-cyan-glow border border-cyan-glow/30">
          Real HTML5 Canvas Convolution Engine
        </span>
        <h2 className="font-heading text-2xl font-bold text-white mt-2">
          Computer Vision Explorer
        </h2>
        <p className="text-sm text-hologram/65 mt-1">
          Apply mathematical convolution kernels used in classical vision and early CNN layers to inspect edges, sharpness, and binary masks in real time.
        </p>
      </div>

      {/* Scene & Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(FILTER_META) as FilterId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              className={`px-3.5 py-2 rounded-full text-xs font-display font-medium transition-all ${
                filter === id
                  ? 'bg-cyan-glow text-void shadow-cyan'
                  : 'bg-obsidian border border-white/10 text-hologram/70 hover:text-white'
              }`}
            >
              {FILTER_META[id].label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setScene('orbit')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono border ${
              scene === 'orbit' ? 'border-cyan-glow text-cyan-glow' : 'border-white/10 text-hologram/60'
            }`}
          >
            Orbital Scene
          </button>
          <button
            type="button"
            onClick={() => setScene('grid')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono border ${
              scene === 'grid' ? 'border-cyan-glow text-cyan-glow' : 'border-white/10 text-hologram/60'
            }`}
          >
            Grid Scene
          </button>
          <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border border-white/15 hover:border-cyan-glow/50 text-white cursor-pointer">
            <Upload className="w-3.5 h-3.5 text-cyan-glow" />
            <span>Upload</span>
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleUpload(f);
              }}
            />
          </label>
        </div>
      </div>

      {filter === 'threshold' && (
        <div className="p-4 rounded-xl bg-obsidian/70 border border-white/10 max-w-md">
          <label className="flex justify-between text-xs font-mono text-hologram/65 mb-2">
            <span>Binary Threshold Cutoff</span>
            <span className="text-cyan-glow">{threshold}</span>
          </label>
          <input
            type="range"
            min={10}
            max={240}
            value={threshold}
            onChange={(e) => setThreshold(Number(e.target.value))}
            className="w-full accent-[#00f0ff]"
          />
        </div>
      )}

      {/* Side-by-side canvases */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-4 rounded-2xl bg-obsidian/85 border border-white/10">
          <div className="text-[11px] font-mono uppercase tracking-wider text-hologram/50 mb-2">
            Input Tensor (320 × 240)
          </div>
          <canvas
            ref={sourceCanvasRef}
            width={320}
            height={240}
            className="w-full rounded-xl border border-white/10 bg-void"
          />
        </div>

        <div className="p-4 rounded-2xl bg-obsidian/85 border border-cyan-glow/25">
          <div className="text-[11px] font-mono uppercase tracking-wider text-cyan-glow mb-2">
            Filtered Output — {activeMeta.label}
          </div>
          <canvas
            ref={outputCanvasRef}
            width={320}
            height={240}
            className="w-full rounded-xl border border-white/10 bg-void"
          />
        </div>
      </div>

      {/* Explanation + Kernel Matrix */}
      <div className="p-5 rounded-2xl bg-obsidian/80 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h3 className="font-display font-semibold text-white text-sm">{activeMeta.label}</h3>
          <p className="text-xs text-hologram/65 mt-1 max-w-xl leading-relaxed">{activeMeta.desc}</p>
        </div>

        {activeMeta.kernel && (
          <div className="shrink-0">
            <div className="text-[10px] font-mono uppercase text-hologram/45 mb-1.5 text-center">
              3×3 Kernel Weights
            </div>
            <div className="grid grid-cols-3 gap-1">
              {activeMeta.kernel.flat().map((v, i) => (
                <div
                  key={i}
                  className="w-9 h-9 rounded-md bg-void border border-cyan-glow/30 flex items-center justify-center font-mono text-xs text-cyan-glow"
                >
                  {v}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
