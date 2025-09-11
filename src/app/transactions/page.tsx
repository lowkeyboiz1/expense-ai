'use client'

import { MoneyAIChat } from '@/components/money-ai-chat'
import { TransactionList } from '@/components/transaction-list'
import { TransactionForm } from '@/components/transaction-form'
import { mockTransactions } from '@/data/mockTransactions'
import type { Transaction } from '@/types/transaction'
import { useState } from 'react'

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions)

  const handleDeleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((transaction) => transaction.id !== id))
  }

  const handleAddTransaction = (transactionData: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transactionData,
      id: Date.now().toString()
    }
    setTransactions((prev) => [newTransaction, ...prev])
  }

  const handleEditTransaction = (transactionData: Transaction) => {
    setTransactions((prev) => prev.map((transaction) => (transaction.id === transactionData.id ? transactionData : transaction)))
  }

  const totalExpenses = transactions.filter((t) => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0)

  const totalIncome = transactions.filter((t) => t.type === 'income').reduce((sum, t) => sum + t.amount, 0)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0
    }).format(amount)
  }

  return (
    <div className='min-h-screen bg-gray-50'>
      <div className='space-y-6 p-6'>
        {/* Page Header */}
        <div className='flex items-center justify-between'>
          <h1 className='text-3xl font-bold text-gray-900'>Giao dịch</h1>
          <div className='flex items-center space-x-4 text-sm'>
            <div className='text-right'>
              <p className='text-gray-500'>Tổng thu</p>
              <p className='font-semibold text-green-600'>+{formatCurrency(totalIncome)}</p>
            </div>
            <div className='text-right'>
              <p className='text-gray-500'>Tổng chi</p>
              <p className='font-semibold text-red-600'>-{formatCurrency(totalExpenses)}</p>
            </div>
            <div className='text-right'>
              <p className='text-gray-500'>Số dư</p>
              <p className={`font-semibold ${totalIncome - totalExpenses >= 0 ? 'text-green-600' : 'text-red-600'}`}>{formatCurrency(totalIncome - totalExpenses)}</p>
            </div>
          </div>
        </div>

        {/* MoneyAI Chat */}
        <MoneyAIChat />

        {/* Transactions Section */}
        <div className='space-y-4'>
          <div className='flex items-center justify-between'>
            <h2 className='text-xl font-semibold text-gray-900'>Danh sách giao dịch ({transactions.length})</h2>
            <TransactionForm onSubmit={handleAddTransaction} />
          </div>

          {/* Transaction List */}
          <TransactionList transactions={transactions} onDeleteTransaction={handleDeleteTransaction} onEditTransaction={handleEditTransaction} />
        </div>
      </div>
    </div>
  )
}
