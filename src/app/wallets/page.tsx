'use client'

import { useState } from 'react'
import { Plus, MoreHorizontal, Star, Edit, Trash2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Wallet, WalletType, WalletFormData, WALLET_TYPES } from '@/types/wallet'
import { WalletFormDialog } from '@/components/wallet-form-dialog'

// Mock data for demonstration
const mockWallets: Wallet[] = [
  {
    id: '1',
    name: 'Ví tiền mặt',
    type: 'cash',
    currency: 'VND',
    balance: 2500000,
    isDefault: true,
    color: '#3B82F6',
    icon: 'Banknote',
    description: 'Tiền mặt thường dùng',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: '2',
    name: 'Techcombank',
    type: 'bank_account',
    currency: 'VND',
    balance: 15000000,
    isDefault: false,
    color: '#10B981',
    icon: 'Building',
    description: 'Tài khoản chính Techcombank',
    createdAt: new Date('2024-01-02'),
    updatedAt: new Date('2024-01-14')
  },
  {
    id: '3',
    name: 'Thẻ tín dụng Sacombank',
    type: 'credit_card',
    currency: 'VND',
    balance: -500000,
    isDefault: false,
    color: '#EF4444',
    icon: 'CreditCard',
    description: 'Thẻ tín dụng cho chi tiêu',
    createdAt: new Date('2024-01-03'),
    updatedAt: new Date('2024-01-13')
  },
  {
    id: '4',
    name: 'Ví tiết kiệm',
    type: 'savings',
    currency: 'VND',
    balance: 50000000,
    isDefault: false,
    color: '#8B5CF6',
    icon: 'PiggyBank',
    description: 'Tiết kiệm dài hạn',
    createdAt: new Date('2024-01-04'),
    updatedAt: new Date('2024-01-12')
  }
]

function formatCurrency(amount: number, currency: string = 'VND'): string {
  if (currency === 'VND') {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount)
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency
  }).format(amount)
}

function getWalletTypeLabel(type: WalletType): string {
  return WALLET_TYPES.find((t) => t.value === type)?.label || type
}

export default function WalletsPage() {
  const [wallets, setWallets] = useState<Wallet[]>(mockWallets)
  const [isFormDialogOpen, setIsFormDialogOpen] = useState(false)
  const [editingWallet, setEditingWallet] = useState<Wallet | null>(null)

  const totalBalance = wallets.reduce((sum, wallet) => sum + wallet.balance, 0)
  const defaultWallet = wallets.find((w) => w.isDefault)

  const handleSetDefault = (walletId: string) => {
    setWallets((prev) =>
      prev.map((wallet) => ({
        ...wallet,
        isDefault: wallet.id === walletId
      }))
    )
  }

  const handleDeleteWallet = (walletId: string) => {
    setWallets((prev) => prev.filter((wallet) => wallet.id !== walletId))
  }

  const handleSaveWallet = (formData: WalletFormData) => {
    if (editingWallet) {
      // Update existing wallet
      setWallets((prev) =>
        prev.map((wallet) =>
          wallet.id === editingWallet.id
            ? {
                ...wallet,
                ...formData,
                updatedAt: new Date()
              }
            : wallet
        )
      )
    } else {
      // Create new wallet
      const newWallet: Wallet = {
        id: Date.now().toString(),
        ...formData,
        isDefault: wallets.length === 0, // First wallet becomes default
        createdAt: new Date(),
        updatedAt: new Date()
      }
      setWallets((prev) => [...prev, newWallet])
    }
    setEditingWallet(null)
  }

  const handleEditWallet = (wallet: Wallet) => {
    setEditingWallet(wallet)
    setIsFormDialogOpen(true)
  }

  const handleAddWallet = () => {
    setEditingWallet(null)
    setIsFormDialogOpen(true)
  }

  return (
    <div className='min-h-screen bg-gray-50 p-6'>
      <div className='mx-auto max-w-7xl space-y-6'>
        {/* Header */}
        <div className='flex items-center justify-between'>
          <div>
            <h1 className='text-3xl font-bold text-gray-900'>Quản lý ví tiền</h1>
            <p className='mt-2 text-gray-600'>Theo dõi và quản lý tất cả các ví tiền của bạn</p>
          </div>
          <Button onClick={handleAddWallet} className='gap-2'>
            <Plus className='h-4 w-4' />
            Thêm ví mới
          </Button>
        </div>

        {/* Summary Cards */}
        <div className='grid grid-cols-1 gap-6 md:grid-cols-3'>
          <Card>
            <CardHeader>
              <CardTitle className='text-sm font-medium text-gray-600'>Tổng số dư</CardTitle>
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>{formatCurrency(totalBalance)}</div>
              <p className='mt-1 text-sm text-gray-600'>Trên {wallets.length} ví</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className='text-sm font-medium text-gray-600'>Ví mặc định</CardTitle>
            </CardHeader>
            <CardContent>
              <div className='text-xl font-semibold'>{defaultWallet?.name || 'Chưa có'}</div>
              <p className='mt-1 text-sm text-gray-600'>{defaultWallet ? formatCurrency(defaultWallet.balance) : 'Không có ví mặc định'}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className='text-sm font-medium text-gray-600'>Số lượng ví</CardTitle>
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>{wallets.length}</div>
              <p className='mt-1 text-sm text-gray-600'>Đang hoạt động</p>
            </CardContent>
          </Card>
        </div>

        {/* Wallets Grid */}
        <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
          {wallets.map((wallet) => (
            <Card key={wallet.id} className='relative'>
              <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                <div className='flex items-center gap-3'>
                  <div className='flex h-10 w-10 items-center justify-center rounded-full text-white' style={{ backgroundColor: wallet.color }}>
                    <span className='text-sm font-semibold'>{wallet.name.charAt(0).toUpperCase()}</span>
                  </div>
                  <div>
                    <CardTitle className='text-lg'>{wallet.name}</CardTitle>
                    <div className='mt-1 flex items-center gap-2'>
                      <Badge variant='secondary' className='text-xs'>
                        {getWalletTypeLabel(wallet.type)}
                      </Badge>
                      {wallet.isDefault && (
                        <Badge variant='default' className='flex items-center gap-1 text-xs'>
                          <Star className='h-3 w-3' />
                          Mặc định
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant='ghost' size='icon'>
                      <MoreHorizontal className='h-4 w-4' />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align='end'>
                    <DropdownMenuItem onClick={() => handleSetDefault(wallet.id)}>
                      <Star className='mr-2 h-4 w-4' />
                      Đặt làm mặc định
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleEditWallet(wallet)}>
                      <Edit className='mr-2 h-4 w-4' />
                      Chỉnh sửa
                    </DropdownMenuItem>
                    <DropdownMenuItem className='text-red-600' onClick={() => handleDeleteWallet(wallet.id)}>
                      <Trash2 className='mr-2 h-4 w-4' />
                      Xóa ví
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </CardHeader>
              <CardContent>
                <div className='space-y-3'>
                  <div>
                    <p className='text-sm text-gray-600'>Số dư hiện tại</p>
                    <p className={`text-2xl font-bold ${wallet.balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>{formatCurrency(wallet.balance)}</p>
                  </div>
                  {wallet.description && <p className='text-sm text-gray-500'>{wallet.description}</p>}
                  <div className='flex justify-between text-xs text-gray-500'>
                    <span>Tiền tệ: {wallet.currency}</span>
                    <span>Cập nhật: {wallet.updatedAt.toLocaleDateString('vi-VN')}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {wallets.length === 0 && (
          <Card className='p-12 text-center'>
            <div className='mx-auto max-w-sm'>
              <div className='mx-auto mb-4 h-12 w-12 text-gray-400'>
                <svg fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1} d='M12 6v6m0 0v6m0-6h6m-6 0H6' />
                </svg>
              </div>
              <h3 className='mb-2 text-lg font-medium text-gray-900'>Chưa có ví nào</h3>
              <p className='mb-6 text-gray-500'>Bắt đầu bằng cách thêm ví đầu tiên của bạn</p>
              <Button onClick={handleAddWallet}>
                <Plus className='mr-2 h-4 w-4' />
                Thêm ví đầu tiên
              </Button>
            </div>
          </Card>
        )}

        {/* Wallet Form Dialog */}
        <WalletFormDialog open={isFormDialogOpen} onOpenChange={setIsFormDialogOpen} wallet={editingWallet} onSave={handleSaveWallet} />
      </div>
    </div>
  )
}
