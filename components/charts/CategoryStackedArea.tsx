'use client';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useTransactionStore } from '@/store/useTransactionStore';
import { categoryConfig } from '@/lib/mock-data';
import { MonthlyData } from '@/types';

const expenseCategories = ['Food & Dining', 'Transport', 'Shopping', 'Entertainment', 'Healthcare', 'Utilities'];

interface CategoryStackedAreaProps {
  data: MonthlyData[];
}

export function CategoryStackedArea({ data }: CategoryStackedAreaProps) {
  const transactions = useTransactionStore((s) => s.transactions);
  
  const categoryColors = expenseCategories.map((cat) => categoryConfig[cat as keyof typeof categoryConfig]?.color || '#888');

  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
        <XAxis 
          dataKey="month" 
          stroke="rgba(255,255,255,0.5)" 
          tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
        />
        <YAxis 
          stroke="rgba(255,255,255,0.5)" 
          tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
          tickFormatter={(value) => `₹${value / 1000}k`}
        />
        <Tooltip content={<GlassTooltip />} />
        <Legend wrapperStyle={{ paddingTop: 10 }} />
        {expenseCategories.map((cat, i) => (
          <Area
            key={cat}
            type="monotone"
            dataKey={cat}
            stackId="1"
            stroke={categoryColors[i]}
            fill={categoryColors[i]}
            fillOpacity={0.6}
          />
        ))}
      </AreaChart>
    </ResponsiveContainer>
  );
}

function GlassTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) {
  if (!active || !payload) return null;
  return (
    <div className="rounded-xl border border-white/20 bg-black/60 px-3 py-2 backdrop-blur-xl">
      <p className="mb-1 text-xs text-white/50">{label}</p>
      {payload.map((entry, index) => (
        <div key={index} className="flex items-center gap-2 text-sm">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-white/70">{entry.name}:</span>
          <span className="font-medium text-white">₹{entry.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
}
