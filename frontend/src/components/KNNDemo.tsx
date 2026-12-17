"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Reveal } from "./Reveal";
import { useTheme } from "./ThemeProvider";

type Point = { x: number; y: number; label: 0 | 1 };

const W = 420;
const H = 320;

const SEED: Point[] = [
  { x: 80, y: 75, label: 0 }, { x: 115, y: 115, label: 0 }, { x: 145, y: 85, label: 0 },
  { x: 100, y: 160, label: 0 }, { x: 165, y: 135, label: 0 }, { x: 65, y: 135, label: 0 },
  { x: 280, y: 210, label: 1 }, { x: 315, y: 250, label: 1 }, { x: 340, y: 195, label: 1 },
  { x: 260, y: 250, label: 1 }, { x: 305, y: 165, label: 1 }, { x: 350, y: 240, label: 1 },
];

function dist(a: { x: number; y: number }, b: { x: number; y: number }) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function predict(points: Point[], x: number, y: number, k: number): { label: 0 | 1 | null; neighbors: Point[] } {
  if (points.length === 0) return { label: null, neighbors: [] };
  const sorted = [...points]
    .map((p) => ({ p, d: dist(p, { x, y }) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, Math.max(1, Math.min(k, points.length)));
  let votes0 = 0;
  let votes1 = 0;
  sorted.forEach(({ p }) => (p.label === 0 ? votes0++ : votes1++));
  return { label: votes1 >= votes0 ? 1 : 0, neighbors: sorted.map((s) => s.p) };
}

export function KNNDemo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const [points, setPoints] = useState<Point[]>(SEED);
  const [activeLabel, setActiveLabel] = useState<0 | 1>(0);
  const [k, setK] = useState(3);
  const [hover, setHover] = useState<{ x: number; y: number } | null>(null);

  const hoverResult = useMemo(() => {
    if (!hover) return null;
    return predict(points, hover.x, hover.y, k);
  }, [hover, points, k]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const isDark = document.documentElement.classList.contains("dark");
    const borderColor = isDark ? "#f4f4f0" : "#141414";

    // Decision boundary grid on canvas
    const step = 10;
    if (points.length > 0) {
      for (let x = 0; x < W; x += step) {
        for (let y = 0; y < H; y += step) {
          const { label } = predict(points, x + step / 2, y + step / 2, k);
          if (label !== null) {
            ctx.fillStyle = label === 0 ? "rgba(198, 255, 61, 0.28)" : "rgba(255, 90, 31, 0.28)";
            ctx.fillRect(x, y, step, step);
          }
        }
      }
    }

    // Neighbor lines on hover
    if (hover && hoverResult) {
      ctx.save();
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = isDark ? "rgba(244,244,240,0.65)" : "rgba(20,20,20,0.65)";
      ctx.lineWidth = 1.25;
      for (const n of hoverResult.neighbors) {
        ctx.beginPath();
        ctx.moveTo(hover.x, hover.y);
        ctx.lineTo(n.x, n.y);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Data points
    for (const p of points) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = p.label === 0 ? "#c6ff3d" : "#ff5a1f";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = borderColor;
      ctx.stroke();
    }

    // Hover cursor ring
    if (hover) {
      ctx.save();
      ctx.setLineDash([4, 2]);
      ctx.beginPath();
      ctx.arc(hover.x, hover.y, 8, 0, Math.PI * 2);
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }
  }, [points, k, hover, hoverResult, theme]);

  function getCoords(e: React.MouseEvent<HTMLCanvasElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * W,
      y: ((e.clientY - rect.top) / rect.height) * H,
    };
  }

  function handleClick(e: React.MouseEvent<HTMLCanvasElement>) {
    const { x, y } = getCoords(e);
    setPoints((prev) => [...prev, { x, y, label: activeLabel }]);
  }

  function handleRandom() {
    const next: Point[] = [];
    for (let i = 0; i < 14; i++) {
      const label: 0 | 1 = i < 7 ? 0 : 1;
      const cx = label === 0 ? W * 0.32 : W * 0.68;
      const cy = label === 0 ? H * 0.35 : H * 0.65;
      next.push({
        x: Math.max(16, Math.min(W - 16, cx + (Math.random() - 0.5) * 160)),
        y: Math.max(16, Math.min(H - 16, cy + (Math.random() - 0.5) * 140)),
        label,
      });
    }
    setPoints(next);
  }

  return (
    <section id="demo" className="section-pad border-b-2 border-[var(--border)] bg-[var(--bg-alt)] scroll-mt-20">
      <div className="container-wrap">
        <Reveal>
          <p className="section-label mb-4">Live ML lab</p>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-display text-4xl leading-tight sm:text-5xl">
                k-NN, <span className="text-[var(--accent-2)]">in your browser.</span>
              </h2>
              <p className="mt-4 max-w-2xl text-sm text-[var(--muted)]">
                Click the canvas to add points. The shaded background shows the live decision boundary for <span className="font-bold text-[var(--ink)]">k = {k}</span>. Hover to inspect nearest neighbors.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 grid gap-8 lg:grid-cols-[auto_1fr] items-start">
            <div className="brutal-card p-4 bg-[var(--bg)]">
              <canvas
                ref={canvasRef}
                onClick={handleClick}
                onMouseMove={(e) => setHover(getCoords(e))}
                onMouseLeave={() => setHover(null)}
                aria-label="Interactive k-nearest neighbors classifier canvas. Click to add data points."
                className="w-full max-w-[520px] aspect-[420/320] cursor-crosshair touch-manipulation border-2 border-[var(--border)] bg-[var(--bg-alt)]"
              />
              <p className="mt-3 font-mono text-xs text-[var(--muted)]">
                {hoverResult?.label === null
                  ? "Add points to start classifying."
                  : hover
                    ? <>Prediction at cursor: <span className="font-bold" style={{ color: hoverResult?.label === 0 ? "#7da800" : "#ff5a1f" }}>Class {hoverResult?.label === 0 ? "A" : "B"}</span></>
                    : "Hover over the canvas to see a prediction."}
              </p>
            </div>

            <div className="space-y-6">
              <div className="brutal-card p-5">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--muted)] mb-3">1. Pick a class to place</p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveLabel(0)}
                    className={`brutal-btn ${activeLabel === 0 ? "primary" : ""}`}
                    aria-pressed={activeLabel === 0}
                  >
                    <span className="inline-block h-3 w-3 rounded-full bg-[#c6ff3d] border border-[#141414]" /> Class A
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveLabel(1)}
                    className={`brutal-btn ${activeLabel === 1 ? "accent" : ""}`}
                    aria-pressed={activeLabel === 1}
                  >
                    <span className="inline-block h-3 w-3 rounded-full bg-[#ff5a1f] border border-[#141414]" /> Class B
                  </button>
                </div>
              </div>

              <div className="brutal-card p-5">
                <label htmlFor="k-range" className="mb-2 flex items-center justify-between">
                  <span>2. Neighbors (k)</span>
                  <span className="font-mono text-base text-[var(--accent-2)]">{k}</span>
                </label>
                <input
                  id="k-range"
                  type="range"
                  min={1}
                  max={9}
                  step={2}
                  value={k}
                  onChange={(e) => setK(Number(e.target.value))}
                  className="p-0 border-0 shadow-none accent-[var(--accent-2)]"
                />
              </div>

              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={handleRandom} className="brutal-btn">Random data</button>
                <button type="button" onClick={() => setPoints(SEED)} className="brutal-btn">Reset</button>
                <button type="button" onClick={() => setPoints([])} className="brutal-btn">Clear</button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
