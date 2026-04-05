'use client';
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { GlassTooltip } from '@/components/ui/GlassTooltip';
import { MonthlyData } from '@/types';

interface MonthlyBarChartProps {
  data: MonthlyData[];
}

export function MonthlyBarChart({ data }: MonthlyBarChartProps) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <ComposedChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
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
        <Bar dataKey="income" fill="#2dd4bf" radius={[6, 6, 0, 0]} animationDuration={800} />
        <Bar dataKey="expenses" fill="#f87171" radius={[6, 6, 0, 0]} animationDuration={800} animationBegin={200} />
        <Line 
          dataKey="balance" 
          stroke="#a78bfa" 
          strokeWidth={2} 
          dot={{ r: 4 }} 
          type="monotone" 
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
