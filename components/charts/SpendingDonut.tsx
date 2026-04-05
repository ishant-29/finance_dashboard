'use client';
import { PieChart, Pie, Cell, ResponsiveContainer, Label } from 'recharts';
import { useTransactionStore } from '@/store/useTransactionStore';
import { categoryConfig } from '@/lib/mock-data';
import { formatCurrency } from '@/lib/utils';

export function SpendingDonut() {
  const transactions = useTransactionStore((s) => s.transactions);
  
  const expenses = transactions.filter((t) => t.type === 'expense');
  const categoryTotals = expenses.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + t.amount;
    return acc;
  }, {} as Record<string, number>);

  const data = Object.entries(categoryTotals)
    .map(([category, amount]) => ({
      name: category,
      value: amount,
      color: categoryConfig[category as keyof typeof categoryConfig]?.color || '#888',
    }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6);

  const total = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={70}
          outerRadius={100}
          paddingAngle={2}
          dataKey="value"
          animationDuration={800}
          animationBegin={200}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Label
          content={() => (
            <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle">
              <tspan x="50%" dy="-8" fill="white" fontSize={20} fontWeight="bold">
                {formatCurrency(total)}
              </tspan>
              <tspan x="50%" dy="24" fill="rgba(255,255,255,0.5)" fontSize={12}>
                Total Spent
              </tspan>
            </text>
          )}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
