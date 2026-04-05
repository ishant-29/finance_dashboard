'use client';
import { useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, animate } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { cn } from '@/lib/utils';

interface SummaryCardProps {
  label: string;
  value: number;
  trend?: number;
  icon: LucideIcon;
  iconColor: string;
}

function AnimatedNumber({ value, prefix = '' }: { value: number; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const motionVal = useMotionValue(0);

  useEffect(() => {
    if (inView) {
      animate(motionVal, value, { duration: 1.2, ease: 'easeOut' });
    }
  }, [inView, value, motionVal]);

  useEffect(() => {
    return motionVal.on('change', (latest) => {
      if (ref.current) {
        ref.current.textContent = prefix + Math.round(latest).toLocaleString();
      }
    });
  }, [motionVal, prefix]);

  return <span ref={ref} className="text-2xl font-bold text-white" />;
}

export function SummaryCard({ label, value, trend, icon: Icon, iconColor }: SummaryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <GlassCard tilt className="p-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm text-white/50">{label}</span>
          <div className="rounded-full bg-white/10 p-2" style={{ backgroundColor: `${iconColor}20` }}>
            <Icon size={18} style={{ color: iconColor }} />
          </div>
        </div>
        <div className="mb-2">
          <AnimatedNumber value={value} prefix="₹" />
        </div>
        {trend !== undefined && (
          <div className={cn(
            'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium',
            trend >= 0 ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
          )}>
            <span>{trend >= 0 ? '↑' : '↓'}</span>
            <span>{Math.abs(trend).toFixed(1)}%</span>
          </div>
        )}
      </GlassCard>
    </motion.div>
  );
}
