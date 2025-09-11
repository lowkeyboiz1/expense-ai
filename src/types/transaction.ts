export interface Transaction {
  id: string
  category: TransactionCategory
  type: 'income' | 'expense'
  amount: number
  note: string
  date: string
}

export type TransactionCategory = 
  | 'food'
  | 'transport'
  | 'shopping'
  | 'income'
  | 'entertainment'
  | 'healthcare'
  | 'utilities'
  | 'other'

export interface CategoryConfig {
  name: string
  icon: string
  color: string
}

export const CATEGORY_CONFIGS: Record<TransactionCategory, CategoryConfig> = {
  food: {
    name: 'Ăn uống',
    icon: '🍽️',
    color: 'bg-orange-100 text-orange-800'
  },
  transport: {
    name: 'Di chuyển',
    icon: '🚗',
    color: 'bg-blue-100 text-blue-800'
  },
  shopping: {
    name: 'Mua sắm',
    icon: '🛍️',
    color: 'bg-purple-100 text-purple-800'
  },
  income: {
    name: 'Thu nhập',
    icon: '💰',
    color: 'bg-green-100 text-green-800'
  },
  entertainment: {
    name: 'Giải trí',
    icon: '🎬',
    color: 'bg-pink-100 text-pink-800'
  },
  healthcare: {
    name: 'Sức khỏe',
    icon: '🏥',
    color: 'bg-red-100 text-red-800'
  },
  utilities: {
    name: 'Tiện ích',
    icon: '⚡',
    color: 'bg-yellow-100 text-yellow-800'
  },
  other: {
    name: 'Khác',
    icon: '📝',
    color: 'bg-gray-100 text-gray-800'
  }
}
