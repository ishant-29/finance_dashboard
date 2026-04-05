import { Transaction, Category, MonthlyData } from '@/types';

export const categoryConfig: Record<Category, { color: string; icon: string }> = {
  'Food & Dining':  { color: '#f97316', icon: '🍔' },
  'Transport':      { color: '#3b82f6', icon: '🚗' },
  'Shopping':       { color: '#a855f7', icon: '🛍️' },
  'Entertainment':  { color: '#ec4899', icon: '🎬' },
  'Healthcare':     { color: '#22c55e', icon: '💊' },
  'Housing':        { color: '#64748b', icon: '🏠' },
  'Utilities':      { color: '#06b6d4', icon: '⚡' },
  'Salary':         { color: '#10b981', icon: '💰' },
  'Freelance':      { color: '#8b5cf6', icon: '💻' },
  'Investment':     { color: '#f59e0b', icon: '📈' },
};

const now = new Date('2026-04-04');
const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function createDate(year: number, month: number, day: number): string {
  return new Date(year, month - 1, day).toISOString();
}

export const mockTransactions: Transaction[] = [
  { id: '1', date: createDate(2026, 4, 1), description: 'Monthly Salary', amount: 75000, category: 'Salary', type: 'income', merchant: 'Acme Corp' },
  { id: '2', date: createDate(2026, 4, 15), description: 'Monthly Salary', amount: 75000, category: 'Salary', type: 'income', merchant: 'Acme Corp' },
  { id: '3', date: createDate(2026, 4, 5), description: 'Order from Swiggy', amount: 450, category: 'Food & Dining', type: 'expense', merchant: 'Swiggy' },
  { id: '4', date: createDate(2026, 4, 8), description: 'Ride with Uber', amount: 320, category: 'Transport', type: 'expense', merchant: 'Uber' },
  { id: '5', date: createDate(2026, 4, 10), description: 'Purchase from Amazon', amount: 2500, category: 'Shopping', type: 'expense', merchant: 'Amazon' },
  { id: '6', date: createDate(2026, 4, 12), description: 'Subscription - Netflix', amount: 499, category: 'Entertainment', type: 'expense', merchant: 'Netflix' },
  { id: '7', date: createDate(2026, 4, 14), description: 'Pharmacy', amount: 380, category: 'Healthcare', type: 'expense', merchant: 'Pharmacy' },
  { id: '8', date: createDate(2026, 4, 18), description: 'Electricity Bill', amount: 1200, category: 'Utilities', type: 'expense', merchant: 'BESCOM' },
  { id: '9', date: createDate(2026, 4, 20), description: 'Rent', amount: 25000, category: 'Housing', type: 'expense', merchant: 'Landlord' },
  { id: '10', date: createDate(2026, 4, 22), description: 'Order from Zomato', amount: 680, category: 'Food & Dining', type: 'expense', merchant: 'Zomato' },
  { id: '11', date: createDate(2026, 3, 1), description: 'Monthly Salary', amount: 75000, category: 'Salary', type: 'income', merchant: 'Acme Corp' },
  { id: '12', date: createDate(2026, 3, 15), description: 'Monthly Salary', amount: 75000, category: 'Salary', type: 'income', merchant: 'Acme Corp' },
  { id: '13', date: createDate(2026, 3, 5), description: 'Freelance Project', amount: 25000, category: 'Freelance', type: 'income', merchant: 'Client XYZ' },
  { id: '14', date: createDate(2026, 3, 8), description: 'Order from Swiggy', amount: 520, category: 'Food & Dining', type: 'expense', merchant: 'Swiggy' },
  { id: '15', date: createDate(2026, 3, 12), description: 'Metro', amount: 150, category: 'Transport', type: 'expense', merchant: 'Metro' },
  { id: '16', date: createDate(2026, 3, 18), description: 'Purchase from Myntra', amount: 3500, category: 'Shopping', type: 'expense', merchant: 'Myntra' },
  { id: '17', date: createDate(2026, 3, 22), description: 'Movie Theater', amount: 600, category: 'Entertainment', type: 'expense', merchant: 'PVR' },
  { id: '18', date: createDate(2026, 3, 25), description: 'Doctor Visit', amount: 1200, category: 'Healthcare', type: 'expense', merchant: 'Hospital' },
  { id: '19', date: createDate(2026, 3, 28), description: 'Internet', amount: 999, category: 'Utilities', type: 'expense', merchant: 'Airtel' },
  { id: '20', date: createDate(2026, 2, 1), description: 'Monthly Salary', amount: 75000, category: 'Salary', type: 'income', merchant: 'Acme Corp' },
  { id: '21', date: createDate(2026, 2, 15), description: 'Monthly Salary', amount: 75000, category: 'Salary', type: 'income', merchant: 'Acme Corp' },
  { id: '22', date: createDate(2026, 2, 10), description: 'Order from Swiggy', amount: 380, category: 'Food & Dining', type: 'expense', merchant: 'Swiggy' },
  { id: '23', date: createDate(2026, 2, 14), description: 'Petrol Pump', amount: 800, category: 'Transport', type: 'expense', merchant: 'Petrol Pump' },
  { id: '24', date: createDate(2026, 2, 20), description: 'Maintenance', amount: 3000, category: 'Housing', type: 'expense', merchant: 'Apartment' },
  { id: '25', date: createDate(2026, 1, 1), description: 'Monthly Salary', amount: 75000, category: 'Salary', type: 'income', merchant: 'Acme Corp' },
  { id: '26', date: createDate(2026, 1, 15), description: 'Monthly Salary', amount: 75000, category: 'Salary', type: 'income', merchant: 'Acme Corp' },
  { id: '27', date: createDate(2026, 1, 8), description: 'Freelance Project', amount: 18000, category: 'Freelance', type: 'income', merchant: 'Client ABC' },
  { id: '28', date: createDate(2026, 1, 12), description: 'Purchase from Flipkart', amount: 4200, category: 'Shopping', type: 'expense', merchant: 'Flipkart' },
  { id: '29', date: createDate(2026, 1, 18), description: 'Spotify', amount: 199, category: 'Entertainment', type: 'expense', merchant: 'Spotify' },
  { id: '30', date: createDate(2025, 12, 1), description: 'Monthly Salary', amount: 75000, category: 'Salary', type: 'income', merchant: 'Acme Corp' },
  { id: '31', date: createDate(2025, 12, 15), description: 'Monthly Salary', amount: 75000, category: 'Salary', type: 'income', merchant: 'Acme Corp' },
  { id: '32', date: createDate(2025, 12, 5), description: 'Order from Swiggy', amount: 590, category: 'Food & Dining', type: 'expense', merchant: 'Swiggy' },
  { id: '33', date: createDate(2025, 12, 15), description: 'Investment in Stocks', amount: 50000, category: 'Investment', type: 'expense', merchant: 'Zerodha' },
  { id: '34', date: createDate(2025, 11, 1), description: 'Monthly Salary', amount: 75000, category: 'Salary', type: 'income', merchant: 'Acme Corp' },
  { id: '35', date: createDate(2025, 11, 15), description: 'Monthly Salary', amount: 75000, category: 'Salary', type: 'income', merchant: 'Acme Corp' },
  { id: '36', date: createDate(2025, 11, 20), description: 'Laptop Purchase', amount: 85000, category: 'Shopping', type: 'expense', merchant: 'Amazon' },
  { id: '37', date: createDate(2025, 10, 1), description: 'Monthly Salary', amount: 75000, category: 'Salary', type: 'income', merchant: 'Acme Corp' },
  { id: '38', date: createDate(2025, 10, 15), description: 'Monthly Salary', amount: 75000, category: 'Salary', type: 'income', merchant: 'Acme Corp' },
  { id: '39', date: createDate(2025, 10, 8), description: 'Freelance Project', amount: 30000, category: 'Freelance', type: 'income', merchant: 'Client DEF' },
  { id: '40', date: createDate(2025, 9, 1), description: 'Monthly Salary', amount: 75000, category: 'Salary', type: 'income', merchant: 'Acme Corp' },
  { id: '41', date: createDate(2025, 9, 15), description: 'Monthly Salary', amount: 75000, category: 'Salary', type: 'income', merchant: 'Acme Corp' },
  { id: '42', date: createDate(2025, 9, 22), description: 'Health Insurance', amount: 5000, category: 'Healthcare', type: 'expense', merchant: 'Insurance Co' },
].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

export const monthlyData: MonthlyData[] = [
  { month: 'Oct', income: 105000, expenses: 45000, balance: 60000, 'Food & Dining': 12000, 'Transport': 5000, 'Shopping': 15000, 'Entertainment': 3000, 'Healthcare': 2000, 'Utilities': 8000 },
  { month: 'Nov', income: 150000, expenses: 130000, balance: 20000, 'Food & Dining': 15000, 'Transport': 6000, 'Shopping': 90000, 'Entertainment': 5000, 'Healthcare': 4000, 'Utilities': 10000 },
  { month: 'Dec', income: 150000, expenses: 125000, balance: 25000, 'Food & Dining': 18000, 'Transport': 7000, 'Shopping': 75000, 'Entertainment': 8000, 'Healthcare': 5000, 'Utilities': 12000 },
  { month: 'Jan', income: 168000, expenses: 95000, balance: 73000, 'Food & Dining': 14000, 'Transport': 5500, 'Shopping': 50000, 'Entertainment': 12000, 'Healthcare': 3500, 'Utilities': 10000 },
  { month: 'Feb', income: 150000, expenses: 80000, balance: 70000, 'Food & Dining': 16000, 'Transport': 8000, 'Shopping': 35000, 'Entertainment': 6000, 'Healthcare': 7000, 'Utilities': 8000 },
  { month: 'Mar', income: 175000, expenses: 110000, balance: 65000, 'Food & Dining': 20000, 'Transport': 9000, 'Shopping': 55000, 'Entertainment': 10000, 'Healthcare': 6000, 'Utilities': 10000 },
  { month: 'Apr', income: 150000, expenses: 77104, balance: 72896, 'Food & Dining': 15000, 'Transport': 6000, 'Shopping': 40000, 'Entertainment': 5000, 'Healthcare': 4000, 'Utilities': 7104 },
];
