import { Transaction } from '@/types';

export interface CoachInsight {
  type: 'warning' | 'tip' | 'success' | 'prediction';
  title: string;
  body: string;
  icon: string;
}

function getThisMonthTotal(transactions: Transaction[], type: 'income' | 'expense'): number {
  const now = new Date();
  const thisMonth = now.getMonth();
  const thisYear = now.getFullYear();
  
  return transactions
    .filter(t => {
      const d = new Date(t.date);
      return t.type === type && d.getMonth() === thisMonth && d.getFullYear() === thisYear;
    })
    .reduce((sum, t) => sum + t.amount, 0);
}

function getLastMonthTotal(transactions: Transaction[], type: 'income' | 'expense'): number {
  const now = new Date();
  const lastMonth = now.getMonth() === 0 ? 11 : now.getMonth() - 1;
  const lastYear = now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear();
  
  return transactions
    .filter(t => {
      const d = new Date(t.date);
      return t.type === type && d.getMonth() === lastMonth && d.getFullYear() === lastYear;
    })
    .reduce((sum, t) => sum + t.amount, 0);
}

function getTopCategory(transactions: Transaction[]): string {
  const categoryTotals: Record<string, number> = {};
  const now = new Date();
  const thisMonth = now.getMonth();
  const thisYear = now.getFullYear();
  
  transactions
    .filter(t => t.type === 'expense' && new Date(t.date).getMonth() === thisMonth && new Date(t.date).getFullYear() === thisYear)
    .forEach(t => {
      categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
    });
  
  return Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';
}

function getSavingsRate(transactions: Transaction[]): number {
  const income = getThisMonthTotal(transactions, 'income');
  const expense = getThisMonthTotal(transactions, 'expense');
  if (income === 0) return 0;
  return Math.max(0, (income - expense) / income);
}

function projectEndOfMonth(transactions: Transaction[]): number {
  const now = new Date();
  const dayOfMonth = now.getDate();
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const remainingDays = daysInMonth - dayOfMonth;
  
  const thisMonthExpense = getThisMonthTotal(transactions, 'expense');
  const dailySpending = thisMonthExpense / dayOfMonth;
  const projectedAdditional = dailySpending * remainingDays;
  
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  return Math.max(0, totalIncome - thisMonthExpense - projectedAdditional);
}

function pct(current: number, previous: number): string {
  if (previous === 0) return '100';
  return ((current - previous) / previous * 100).toFixed(0);
}

export function generateCoachInsights(transactions: Transaction[]): CoachInsight[] {
  const insights: CoachInsight[] = [];
  
  const thisMonth = getThisMonthTotal(transactions, 'expense');
  const lastMonth = getLastMonthTotal(transactions, 'expense');
  
  if (thisMonth > lastMonth * 1.2 && lastMonth > 0) {
    insights.push({
      type: 'warning',
      title: 'Spending spike detected',
      body: `You've spent ${pct(thisMonth, lastMonth)}% more than last month. Your highest category is ${getTopCategory(transactions)}.`,
      icon: '⚠️',
    });
  }
  
  const savingsRate = getSavingsRate(transactions);
  if (savingsRate > 0.2) {
    insights.push({ 
      type: 'success', 
      title: 'Great savings!', 
      body: `You're saving ${(savingsRate * 100).toFixed(0)}% of your income this month. Keep it up!`, 
      icon: '🎉' 
    });
  } else if (savingsRate < 0.1 && savingsRate > 0) {
    insights.push({
      type: 'tip',
      title: 'Low savings rate',
      body: 'Consider reducing discretionary spending to build your savings buffer.',
      icon: '💡',
    });
  }
  
  const projected = projectEndOfMonth(transactions);
  insights.push({
    type: 'prediction',
    title: 'Month-end projection',
    body: `At your current rate, you'll end the month with ₹${projected.toLocaleString('en-IN')}.`,
    icon: '🔮',
  });
  
  const income = getThisMonthTotal(transactions, 'income');
  const expense = getThisMonthTotal(transactions, 'expense');
  if (expense > income && income > 0) {
    insights.push({
      type: 'warning',
      title: 'Over budget this month',
      body: 'Your expenses exceed your income. Consider reducing spending.',
      icon: '📊',
    });
  }
  
  return insights;
}