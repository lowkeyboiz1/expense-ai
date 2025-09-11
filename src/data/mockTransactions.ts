import { Transaction } from '@/types/transaction'

export const mockTransactions: Transaction[] = [
  {
    id: '1',
    category: 'food',
    type: 'expense',
    amount: 50000,
    note: 'Cà phê sáng tại Highlands',
    date: '2024-01-15'
  },
  {
    id: '2',
    category: 'transport',
    type: 'expense', 
    amount: 85000,
    note: 'Grab về nhà từ công ty',
    date: '2024-01-15'
  },
  {
    id: '3',
    category: 'income',
    type: 'income',
    amount: 2000000,
    note: 'Lương tháng 1',
    date: '2024-01-14'
  },
  {
    id: '4',
    category: 'shopping',
    type: 'expense',
    amount: 250000,
    note: 'Mua sách lập trình',
    date: '2024-01-14'
  },
  {
    id: '5',
    category: 'food',
    type: 'expense',
    amount: 120000,
    note: 'Ăn trưa cùng đồng nghiệp',
    date: '2024-01-13'
  },
  {
    id: '6',
    category: 'entertainment',
    type: 'expense',
    amount: 180000,
    note: 'Vé xem phim CGV',
    date: '2024-01-13'
  },
  {
    id: '7',
    category: 'utilities',
    type: 'expense',
    amount: 350000,
    note: 'Tiền điện tháng 12',
    date: '2024-01-12'
  },
  {
    id: '8',
    category: 'healthcare',
    type: 'expense',
    amount: 450000,
    note: 'Khám răng định kỳ',
    date: '2024-01-12'
  }
]
