'use client';
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface GlassCardProps {
  tilt?: boolean;
  shimmer?: boolean;
  glow?: string;
  className?: string;
  children: ReactNode;
  style?: React.CSSProperties;
}

export function GlassCard({ tilt = false, shimmer = true, glow, className, children, style }: GlassCardProps) {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    e.currentTarget.style.transform =
      `perspective(1000px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) scale(1.02)`;
  };
  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (tilt) {
      e.currentTarget.style.transform = '';
    }
  };

  return (
    <div
      className={cn('glass-card', shimmer && 'glass-shimmer', className)}
      style={{ '--glow': glow, ...style } as React.CSSProperties}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="glass-refraction-overlay" />
      {children}
    </div>
  );
}
