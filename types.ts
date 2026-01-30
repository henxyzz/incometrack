
export enum UserRole {
  USER = 'user',
  ADMIN = 'admin'
}

export enum TransactionType {
  INCOME = 'income',
  EXPENSE = 'expense'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  balance: number;
  avatarUrl?: string;
  savingsTarget?: number;
  createdAt: string;
}

export interface Transaction {
  id: string;
  userId: string;
  type: TransactionType;
  amount: number;
  category: string;
  note?: string;
  date: string;
}

export interface AdminLog {
  id: string;
  adminId: string;
  action: string;
  timestamp: string;
}

export const CATEGORIES = [
  'Jajan', 
  'Transport', 
  'Tabungan', 
  'Tagihan', 
  'Hiburan', 
  'Gaji', 
  'Kesehatan', 
  'Lainnya'
];
