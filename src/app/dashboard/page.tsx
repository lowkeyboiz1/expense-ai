'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { DollarSign, TrendingUp, TrendingDown, Calendar, Target, AlertCircle, Plus, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { mockTransactions } from '@/data/mockTransactions'
import Link from 'next/link'

export default function DashboardPage() {
  // Calculate dashboard data
  const dashboardData = {
    balance: 515000,
    monthlyIncome: 2000000,
    monthlyExpenses: 1485000,
    savingsRate: 25.75,
    recentTransactions: mockTransactions.slice(0, 5),
    upcomingBills: [
      { name: 'Tiền điện', amount: 350000, dueDate: '2024-01-25', category: 'Tiện ích' },
      { name: 'Internet', amount: 180000, dueDate: '2024-01-28', category: 'Tiện ích' },
      { name: 'Bảo hiểm', amount: 250000, dueDate: '2024-02-01', category: 'Sức khỏe' }
    ],
    goals: [
      { name: 'Mua laptop', current: 4500000, target: 15000000, progress: 30 },
      { name: 'Du lịch hè', current: 3200000, target: 8000000, progress: 40 }
    ]
  }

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
      month: '2-digit'
    })
  }

  const getCategoryIcon = (category: string) => {
    const icons: Record<string, string> = {
      food: '🍽️',
      transport: '🚗',
      shopping: '🛍️',
      income: '💰',
      entertainment: '🎬',
      healthcare: '🏥',
      utilities: '⚡',
      other: '📝'
    }
    return icons[category] || '📝'
  }

  return (
    <div className='min-h-screen bg-gray-50'>
      <div className='space-y-6 p-6'>
        {/* Page Header */}
        <div className='flex items-center justify-between'>
          <div>
            <h1 className='text-3xl font-bold text-gray-900'>Dashboard</h1>
            <p className='mt-1 text-gray-600'>Tổng quan tài chính của bạn</p>
          </div>
          <Button asChild className='flex items-center space-x-2'>
            <Link href='/transactions'>
              <Plus className='h-4 w-4' />
              <span>Thêm giao dịch</span>
            </Link>
          </Button>
        </div>

        {/* Quick Stats */}
        <div className='grid grid-cols-1 gap-6 md:grid-cols-4'>
          <Card>
            <CardContent className='p-6'>
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-sm text-gray-600'>Số dư hiện tại</p>
                  <p className='text-2xl font-bold text-blue-600'>{formatCurrency(dashboardData.balance)}</p>
                  <div className='mt-1 flex items-center'>
                    <ArrowUpRight className='mr-1 h-4 w-4 text-green-500' />
                    <span className='text-xs text-green-600'>+2.5% so với tháng trước</span>
                  </div>
                </div>
                <div className='rounded-full bg-blue-100 p-3'>
                  <DollarSign className='h-6 w-6 text-blue-600' />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className='p-6'>
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-sm text-gray-600'>Thu nhập tháng này</p>
                  <p className='text-2xl font-bold text-green-600'>{formatCurrency(dashboardData.monthlyIncome)}</p>
                  <div className='mt-1 flex items-center'>
                    <ArrowUpRight className='mr-1 h-4 w-4 text-green-500' />
                    <span className='text-xs text-green-600'>+5.2% so với tháng trước</span>
                  </div>
                </div>
                <div className='rounded-full bg-green-100 p-3'>
                  <TrendingUp className='h-6 w-6 text-green-600' />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className='p-6'>
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-sm text-gray-600'>Chi tiêu tháng này</p>
                  <p className='text-2xl font-bold text-red-600'>{formatCurrency(dashboardData.monthlyExpenses)}</p>
                  <div className='mt-1 flex items-center'>
                    <ArrowDownRight className='mr-1 h-4 w-4 text-red-500' />
                    <span className='text-xs text-red-600'>+8.1% so với tháng trước</span>
                  </div>
                </div>
                <div className='rounded-full bg-red-100 p-3'>
                  <TrendingDown className='h-6 w-6 text-red-600' />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className='p-6'>
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-sm text-gray-600'>Tỷ lệ tiết kiệm</p>
                  <p className='text-2xl font-bold text-purple-600'>{dashboardData.savingsRate}%</p>
                  <div className='mt-1 flex items-center'>
                    <ArrowUpRight className='mr-1 h-4 w-4 text-green-500' />
                    <span className='text-xs text-green-600'>+1.3% so với tháng trước</span>
                  </div>
                </div>
                <div className='rounded-full bg-purple-100 p-3'>
                  <Target className='h-6 w-6 text-purple-600' />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className='grid grid-cols-1 gap-6 lg:grid-cols-3'>
          {/* Recent Transactions */}
          <Card className='lg:col-span-2'>
            <CardHeader>
              <div className='flex items-center justify-between'>
                <CardTitle>Giao dịch gần đây</CardTitle>
                <Button variant='ghost' size='sm' asChild>
                  <Link href='/transactions'>Xem tất cả</Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className='space-y-4'>
                {dashboardData.recentTransactions.map((transaction) => (
                  <div key={transaction.id} className='flex items-center justify-between rounded-lg bg-gray-50 p-3'>
                    <div className='flex items-center space-x-3'>
                      <div className='text-xl'>{getCategoryIcon(transaction.category)}</div>
                      <div>
                        <p className='font-medium text-gray-900'>{transaction.note}</p>
                        <p className='text-sm text-gray-500'>{formatDate(transaction.date)}</p>
                      </div>
                    </div>
                    <div className='text-right'>
                      <p className={`font-semibold ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                        {transaction.type === 'income' ? '+' : '-'}
                        {formatCurrency(transaction.amount)}
                      </p>
                      <Badge variant='secondary' className='text-xs'>
                        {transaction.type === 'income' ? 'Thu' : 'Chi'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Goals & Bills */}
          <div className='space-y-6'>
            {/* Savings Goals */}
            <Card>
              <CardHeader>
                <CardTitle className='flex items-center space-x-2'>
                  <Target className='h-5 w-5' />
                  <span>Mục tiêu tiết kiệm</span>
                </CardTitle>
              </CardHeader>
              <CardContent className='space-y-4'>
                {dashboardData.goals.map((goal, index) => (
                  <div key={index}>
                    <div className='mb-2 flex justify-between text-sm'>
                      <span className='font-medium'>{goal.name}</span>
                      <span>{goal.progress}%</span>
                    </div>
                    <Progress value={goal.progress} className='mb-2 h-2' />
                    <div className='flex justify-between text-xs text-gray-600'>
                      <span>{formatCurrency(goal.current)}</span>
                      <span>{formatCurrency(goal.target)}</span>
                    </div>
                  </div>
                ))}
                <Button size='sm' className='w-full' asChild>
                  <Link href='/suggestions'>Xem chi tiết</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Upcoming Bills */}
            <Card>
              <CardHeader>
                <CardTitle className='flex items-center space-x-2'>
                  <Calendar className='h-5 w-5' />
                  <span>Hóa đơn sắp đến</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className='space-y-3'>
                  {dashboardData.upcomingBills.map((bill, index) => (
                    <div key={index} className='flex items-center justify-between rounded-lg bg-orange-50 p-3'>
                      <div>
                        <p className='font-medium text-gray-900'>{bill.name}</p>
                        <p className='text-sm text-gray-600'>{bill.category}</p>
                      </div>
                      <div className='text-right'>
                        <p className='font-semibold text-red-600'>{formatCurrency(bill.amount)}</p>
                        <p className='text-xs text-gray-500'>{formatDate(bill.dueDate)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* AI Insights Summary */}
        <Card className='bg-gradient-to-r from-blue-500 to-purple-600 text-white'>
          <CardContent className='p-6'>
            <div className='flex items-center justify-between'>
              <div className='flex items-center space-x-4'>
                <div className='rounded-full bg-white/20 p-3'>
                  <AlertCircle className='h-6 w-6' />
                </div>
                <div>
                  <h3 className='text-xl font-bold'>💡 AI Insights</h3>
                  <p className='text-blue-100'>Bạn đang tiến bộ tốt! Chi tiêu hợp lý và tỷ lệ tiết kiệm ổn định.</p>
                </div>
              </div>
              <Button variant='secondary' asChild>
                <Link href='/suggestions'>Xem gợi ý chi tiết</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
