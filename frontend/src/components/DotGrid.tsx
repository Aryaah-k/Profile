"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useTheme } from "./ThemeProvider";

export function DotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const reduce = useReducedMotion();
  const mouse = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    const spacing = 28;
    const baseRadius = 1.4;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onLeave = () => {
      mouse.current = { x: -9999, y: -9999 };
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      const isDark = document.documentElement.classList.contains("dark");
      const dotColor = isDark ? "244,244,240" : "20,20,20";
      const accent = isDark ? "198,255,61" : "255,90,31";
      const t = reduce ? 0 : time * 0.002;

      for (let x = spacing / 2; x < w; x += spacing) {
        for (let y = spacing / 2; y < h; y += spacing) {
          const wave = reduce ? 0 : Math.sin(x * 0.02 + y * 0.02 + t) * 2.5;
          const dx = x - mouse.current.x;
          const dy = y - mouse.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const influence = Math.max(0, 1 - dist / 180);
          const pushX = dist > 0 && !reduce ? (dx / dist) * influence * 8 : 0;
          const pushY = dist > 0 && !reduce ? (dy / dist) * influence * 8 : 0;
          const r = baseRadius + influence * 2.8;
          const alpha = 0.14 + influence * 0.6;
          ctx.beginPath();
          ctx.arc(x + pushX, y + wave + pushY, r, 0, Math.PI * 2);
          ctx.fillStyle =
            influence > 0.2
              ? `rgba(${accent}, ${alpha})`
              : `rgba(${dotColor}, ${0.12 + influence * 0.12})`;
          ctx.fill();
        }
      }
      if (!reduce) {
        raf = requestAnimationFrame(draw);
      }
    };

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, [theme, reduce]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
