'use client';

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  opacity: number;
  size: number;
  symbol: string;
  color: string;
}

const SYMBOLS = ['$', '₹', '€', '↑', '↗', '◆', '+', '▲'];
const COLORS = ['#10b981', '#a78bfa', '#fbbf24', '#60a5fa', '#f472b6'];

export function AuroraBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles: Particle[] = Array.from({ length: 30 }, () => spawnParticle(canvas));

    function spawnParticle(c: HTMLCanvasElement): Particle {
      return {
        x: Math.random() * c.width,
        y: c.height + 20,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -(0.3 + Math.random() * 0.5),
        opacity: 0,
        size: 10 + Math.random() * 8,
        symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      };
    }

    function tick() {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.y > canvas.height * 0.8) p.opacity = Math.min(1, p.opacity + 0.02);
        if (p.y < canvas.height * 0.3) p.opacity = Math.max(0, p.opacity - 0.015);

        if (p.opacity <= 0 && p.y < canvas.height * 0.2) {
          particles[i] = spawnParticle(canvas);
          return;
        }

        ctx.save();
        ctx.globalAlpha = p.opacity * 0.35;
        ctx.font = `${p.size}px monospace`;
        ctx.fillStyle = p.color;
        ctx.fillText(p.symbol, p.x, p.y);
        ctx.restore();
      });

      animId = requestAnimationFrame(tick);
    }

    tick();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="aurora-bg">
      <div className="aurora-ribbon ribbon-1" />
      <div className="aurora-ribbon ribbon-2" />
      <div className="aurora-ribbon ribbon-3" />
      <div className="aurora-grid" />
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />
      <div className="aurora-scanlines" />
    </div>
  );
}