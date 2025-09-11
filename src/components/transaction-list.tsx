'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { TransactionForm } from '@/components/transaction-form'
import { CATEGORY_CONFIGS } from '@/types/transaction'
import type { Transaction } from '@/types/transaction'
import { Edit2, Trash2 } from 'lucide-react'

interface TransactionListProps {
  transactions: Transaction[]
  onDeleteTransaction: (id: string) => void
  onEditTransaction?: (transaction: Transaction) => void
}

export function TransactionList({ transactions, onDeleteTransaction, onEditTransaction }: TransactionListProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    })
  }

  if (transactions.length === 0) {
    return (
      <div className='flex items-center justify-center py-12'>
        <div className='text-center'>
          <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100'>
            <span className='text-2xl'>💸</span>
          </div>
          <p className='text-lg text-gray-500'>Chưa có giao dịch nào</p>
          <p className='mt-1 text-sm text-gray-400'>Thêm giao dịch đầu tiên của bạn</p>
        </div>
      </div>
    )
  }

  return (
    <div className='space-y-3'>
      {transactions.map((transaction) => {
        const categoryConfig = CATEGORY_CONFIGS[transaction.category]
        const isExpense = transaction.type === 'expense'

        return (
          <Card key={transaction.id} className='transition-shadow hover:shadow-md'>
            <CardContent className='p-4'>
              <div className='flex items-center justify-between'>
                <div className='flex flex-1 items-center space-x-4'>
                  {/* Category Icon & Info */}
                  <div className='flex items-center space-x-3'>
                    <div className='flex h-12 w-12 items-center justify-center rounded-full bg-gray-50 text-xl'>{categoryConfig.icon}</div>
                    <div className='flex-1'>
                      <div className='mb-1 flex items-center space-x-2'>
                        <h3 className='font-medium text-gray-900'>{categoryConfig.name}</h3>
                        <Badge variant='secondary' className={`px-2 py-0.5 text-xs ${isExpense ? 'border-red-200 bg-red-50 text-red-700' : 'border-green-200 bg-green-50 text-green-700'}`}>
                          {isExpense ? 'Chi' : 'Thu'}
                        </Badge>
                      </div>
                      <p className='mb-1 text-sm text-gray-600'>{transaction.note}</p>
                      <p className='text-xs text-gray-400'>{formatDate(transaction.date)}</p>
                    </div>
                  </div>
                </div>

                {/* Amount & Delete */}
                <div className='flex items-center space-x-3'>
                  <div className='text-right'>
                    <p className={`font-semibold ${isExpense ? 'text-red-600' : 'text-green-600'}`}>
                      {isExpense ? '-' : '+'}
                      {formatCurrency(transaction.amount)}
                    </p>
                  </div>

                  <div className='flex space-x-1'>
                    {onEditTransaction && (
                      <TransactionForm
                        onSubmit={(data) => onEditTransaction({ ...data, id: transaction.id })}
                        initialData={transaction}
                        trigger={
                          <Button variant='ghost' size='icon' className='h-8 w-8 text-gray-400 hover:bg-blue-50 hover:text-blue-600'>
                            <Edit2 className='h-4 w-4' />
                          </Button>
                        }
                      />
                    )}
                    <Button variant='ghost' size='icon' className='h-8 w-8 text-gray-400 hover:bg-red-50 hover:text-red-600' onClick={() => onDeleteTransaction(transaction.id)}>
                      <Trash2 className='h-4 w-4' />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
