
import { User, UserRole, Transaction, TransactionType } from '../types';

export const mockUsers: User[] = [
  {
    id: 'u1',
    name: 'Budi Santoso',
    email: 'user@test.com',
    role: UserRole.USER,
    balance: 2500000,
    avatarUrl: 'https://picsum.photos/seed/user1/200/200',
    savingsTarget: 10000000,
    createdAt: '2023-10-01T08:00:00Z'
  },
  {
    id: 'a1',
    name: 'Admin FinTrack',
    email: 'admin@test.com',
    role: UserRole.ADMIN,
    balance: 0,
    avatarUrl: 'https://picsum.photos/seed/admin1/200/200',
    createdAt: '2023-01-01T08:00:00Z'
  }
];

export const mockTransactions: Transaction[] = [
  {
    id: 't1',
    userId: 'u1',
    type: TransactionType.INCOME,
    amount: 5000000,
    category: 'Gaji',
    note: 'Gaji bulan Oktober',
    date: '2023-10-01T09:00:00Z'
  },
  {
    id: 't2',
    userId: 'u1',
    type: TransactionType.EXPENSE,
    amount: 150000,
    category: 'Hiburan',
    note: 'Nonton Bioskop',
    date: '2023-10-02T19:30:00Z'
  },
  {
    id: 't3',
    userId: 'u1',
    type: TransactionType.EXPENSE,
    amount: 50000,
    category: 'Transport',
    note: 'Ojek Online',
    date: '2023-10-03T08:00:00Z'
  }
];
