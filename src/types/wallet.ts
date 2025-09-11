export interface Wallet {
  id: string
  name: string
  type: WalletType
  currency: string
  balance: number
  isDefault: boolean
  color: string
  icon: string
  description?: string
  createdAt: Date
  updatedAt: Date
}

export type WalletType = 'cash' | 'bank_account' | 'credit_card' | 'savings' | 'investment' | 'crypto' | 'other'

export interface WalletFormData {
  name: string
  type: WalletType
  currency: string
  balance: number
  color: string
  icon: string
  description?: string
}

export interface WalletSummary {
  totalBalance: number
  totalWallets: number
  defaultWallet?: Wallet
  balanceByType: Record<WalletType, number>
}

export const WALLET_TYPES: { value: WalletType; label: string; icon: string }[] = [
  { value: 'cash', label: 'Tiền mặt', icon: 'Banknote' },
  { value: 'bank_account', label: 'Tài khoản ngân hàng', icon: 'Building' },
  { value: 'credit_card', label: 'Thẻ tín dụng', icon: 'CreditCard' },
  { value: 'savings', label: 'Tiết kiệm', icon: 'PiggyBank' },
  { value: 'investment', label: 'Đầu tư', icon: 'TrendingUp' },
  { value: 'crypto', label: 'Tiền điện tử', icon: 'Bitcoin' },
  { value: 'other', label: 'Khác', icon: 'Wallet' }
]

export const WALLET_COLORS = [
  '#3B82F6', // blue
  '#10B981', // emerald
  '#8B5CF6', // violet
  '#F59E0B', // amber
  '#EF4444', // red
  '#EC4899', // pink
  '#6366F1', // indigo
  '#84CC16', // lime
  '#06B6D4', // cyan
  '#F97316' // orange
]

export const DEFAULT_WALLET_ICONS = ['Wallet', 'CreditCard', 'Banknote', 'PiggyBank', 'Building', 'TrendingUp', 'Bitcoin', 'DollarSign']
