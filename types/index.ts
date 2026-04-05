export type Category =
  | 'Food & Dining'
  | 'Transport'
  | 'Shopping'
  | 'Entertainment'
  | 'Healthcare'
  | 'Housing'
  | 'Utilities'
  | 'Salary'
  | 'Freelance'
  | 'Investment';

export type TransactionType = 'income' | 'expense';

export type Role = 'viewer' | 'editor' | 'admin';

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: Category;
  type: TransactionType;
  merchant?: string;
}

export interface MonthlyData {
  month: string;
  income: number;
  expenses: number;
  balance: number;
  [key: string]: string | number;
}

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title?: string;
  message?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}
