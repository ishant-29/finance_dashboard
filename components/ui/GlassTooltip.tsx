'use client';
import { motion } from 'framer-motion';

interface GlassTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; name: string; color: string }>;
  label?: string;
}

export function GlassTooltip({ active, payload, label }: GlassTooltipProps) {
  if (!active || !payload) return null;

  return (
    <div className="rounded-xl border border-white/20 bg-black/60 px-3 py-2 backdrop-blur-xl">
      <p className="mb-1 text-xs text-white/50">{label}</p>
      {payload.map((entry, index) => (
        <div key={index} className="flex items-center gap-2 text-sm">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-white/70">{entry.name}:</span>
          <span className="font-medium text-white">
            ₹{entry.value.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}
