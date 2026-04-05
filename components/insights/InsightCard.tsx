'use client';
import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/GlassCard';

interface InsightCardProps {
  title: string;
  description: string;
  type: 'positive' | 'warning' | 'neutral';
  icon: string;
  delay?: number;
}

export function InsightCard({ title, description, type, icon, delay = 0 }: InsightCardProps) {
  const colors = {
    positive: 'border-l-green-400',
    warning: 'border-l-amber-400',
    neutral: 'border-l-purple-400',
  };

  const iconBgColors = {
    positive: 'bg-green-500/20',
    warning: 'bg-amber-500/20',
    neutral: 'bg-purple-500/20',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
    >
      <GlassCard className={`border-l-4 p-4 ${colors[type]}`}>
        <div className="flex items-start gap-3">
          <div className={`flex h-10 w-10 items-center justify-center rounded-full text-xl ${iconBgColors[type]}`}>
            {icon}
          </div>
          <div>
            <h4 className="font-semibold text-white">{title}</h4>
            <p className="mt-1 text-sm text-white/70">{description}</p>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}
