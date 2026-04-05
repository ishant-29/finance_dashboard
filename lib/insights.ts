import { Transaction } from '@/types';

export interface Insight {
  id: string;
  title: string;
  description: string;
  type: 'positive' | 'warning' | 'neutral';
  icon: string;
}

export function generateInsights(transactions: Transaction[]): Insight[] {
  const insights: Insight[] = [];
  const now = new Date();
  const currentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  
  const currentMonthTransactions = transactions.filter(t => {
    const d = new Date(t.date);
    return d >= currentMonth;
  });
  
  const lastMonthTransactions = transactions.filter(t => {
    const d = new Date(t.date);
    return d >= lastMonth && d < currentMonth;
  });
  
  const currentIncome = currentMonthTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const currentExpenses = currentMonthTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const lastExpenses = lastMonthTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  
  if (currentIncome > 0) {
    const savingsRate = ((currentIncome - currentExpenses) / currentIncome) * 100;
    if (savingsRate >= 20) {
      insights.push({
        id: crypto.randomUUID(),
        title: 'Great Savings Rate!',
        description: `You saved ${savingsRate.toFixed(0)}% of your income this month. Keep it up! 🎉`,
        type: 'positive',
        icon: '💰',
      });
    } else if (savingsRate < 10) {
      insights.push({
        id: crypto.randomUUID(),
        title: 'Low Savings Rate',
        description: `You saved only ${savingsRate.toFixed(0)}% of your income this month. Consider reducing expenses.`,
        type: 'warning',
        icon: '⚠️',
      });
    }
  }
  
  if (lastExpenses > 0) {
    const changePercent = ((currentExpenses - lastExpenses) / lastExpenses) * 100;
    if (changePercent > 20) {
      insights.push({
        id: crypto.randomUUID(),
        title: 'Spending Spike',
        description: `Your expenses are up ${changePercent.toFixed(0)}% compared to last month.`,
        type: 'warning',
        icon: '📈',
      });
    } else if (changePercent < -10) {
      insights.push({
        id: crypto.randomUUID(),
        title: 'Spending Down',
        description: `Great job! You spent ${Math.abs(changePercent).toFixed(0)}% less than last month.`,
        type: 'positive',
        icon: '📉',
      });
    }
  }
  
  const categorySpending: Record<string, number> = {};
  currentMonthTransactions
    .filter(t => t.type === 'expense')
    .forEach(t => {
      categorySpending[t.category] = (categorySpending[t.category] || 0) + t.amount;
    });
  
  const topCategory = Object.entries(categorySpending)
    .sort(([, a], [, b]) => b - a)[0];
  
  if (topCategory && currentExpenses > 0) {
    const percent = (topCategory[1] / currentExpenses) * 100;
    insights.push({
      id: crypto.randomUUID(),
      title: `Top Spending: ${topCategory[0]}`,
      description: `${topCategory[0]} accounts for ${percent.toFixed(0)}% of your expenses this month.`,
      type: 'neutral',
      icon: '🏆',
    });
  }
  
  const merchantSpending: Record<string, number> = {};
  currentMonthTransactions
    .filter(t => t.type === 'expense' && t.merchant)
    .forEach(t => {
      const m = t.merchant!;
      merchantSpending[m] = (merchantSpending[m] || 0) + t.amount;
    });
  
  const topMerchant = Object.entries(merchantSpending)
    .sort(([, a], [, b]) => b - a)[0];
  
  if (topMerchant) {
    insights.push({
      id: crypto.randomUUID(),
      title: `Top Merchant: ${topMerchant[0]}`,
      description: `You spent ₹${topMerchant[1].toLocaleString()} at ${topMerchant[0]} this month.`,
      type: 'neutral',
      icon: '🛒',
    });
  }
  
  const bigTransactions = currentMonthTransactions
    .filter(t => t.type === 'expense' && t.amount > 10000)
    .sort((a, b) => b.amount - a.amount);
  
  if (bigTransactions.length > 0) {
    const biggest = bigTransactions[0];
    insights.push({
      id: crypto.randomUUID(),
      title: 'Large Transaction',
      description: `₹${biggest.amount.toLocaleString()} spent on ${biggest.description}.`,
      type: 'neutral',
      icon: '💳',
    });
  }
  
  return insights;
}
