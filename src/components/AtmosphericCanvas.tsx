"use client";

import { useEffect, useRef } from "react";
import type { CeremonyStage } from "@/config/ceremony";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
  hue: "gold" | "ivory";
}

export function AtmosphericCanvas({ stage }: { stage: CeremonyStage }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<CeremonyStage>(stage);

  useEffect(() => {
    stageRef.current = stage;
  }, [stage]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let disposed = false;

    const particles: Particle[] = [];
    const count = width < 768 ? 42 : 76;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.14,
        vy: -0.08 - Math.random() * 0.22,
        radius: 0.7 + Math.random() * 1.7,
        alpha: 0.18 + Math.random() * 0.52,
        twinkleSpeed: 0.8 + Math.random() * 1.8,
        phase: Math.random() * Math.PI * 2,
        hue: Math.random() < 0.78 ? "gold" : "ivory",
      });
    }

    let lastTime = performance.now();

    const draw = (time: number) => {
      rafId = 0;
      if (disposed || document.hidden) return;

      const dt = Math.min(time - lastTime, 48);
      lastTime = time;
      const t = time * 0.001;
      const energized = stageRef.current === "inaugurated" || stageRef.current === "cutting";
      const speedMult = energized ? 1.55 : 1;

      ctx.clearRect(0, 0, width, height);

      // Subtle aerospace orbital arcs centered behind the emblem
      const cx = width * 0.5;
      const cy = height * 0.45;
      const baseR = Math.min(width, height) * 0.34;

      ctx.save();
      ctx.strokeStyle = energized ? "rgba(212, 175, 55, 0.11)" : "rgba(212, 175, 55, 0.06)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = energized ? "rgba(247, 227, 161, 0.08)" : "rgba(130, 170, 220, 0.05)";
      ctx.setLineDash([4, 10]);
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 1.32, t * 0.05, t * 0.05 + Math.PI * 1.65);
      ctx.stroke();
      ctx.restore();

      for (const p of particles) {
        if (!reducedMotion.matches) {
          p.x += p.vx * dt * 0.06 * speedMult;
          p.y += p.vy * dt * 0.06 * speedMult;
          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
        }

        const shimmer = 0.55 + 0.45 * Math.sin(t * p.twinkleSpeed + p.phase);
        const alpha = p.alpha * shimmer * (energized ? 1.15 : 0.9);
        ctx.fillStyle =
          p.hue === "gold"
            ? `rgba(243, 212, 120, ${Math.min(1, alpha)})`
            : `rgba(235, 240, 250, ${Math.min(1, alpha * 0.75)})`;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion.matches) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const start = () => {
      if (disposed || document.hidden) return;
      if (reducedMotion.matches) {
        draw(performance.now());
      } else if (!rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const stop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    const onMotionChange = () => {
      stop();
      start();
    };

    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    reducedMotion.addEventListener("change", onMotionChange);
    start();

    return () => {
      disposed = true;
      stop();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      reducedMotion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
