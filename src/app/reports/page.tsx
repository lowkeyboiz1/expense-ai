'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { CalendarDays, TrendingUp, TrendingDown, DollarSign, PieChart, BarChart3, Download } from 'lucide-react'
import { mockTransactions } from '@/data/mockTransactions'
import { useState } from 'react'

export default function ReportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('month')

  // Calculate analytics from mock data
  const analytics = {
    totalIncome: mockTransactions.filter((t) => t.type === 'income').reduce((sum, t) => sum + t.amount, 0),

    totalExpenses: mockTransactions.filter((t) => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0),

    categoryBreakdown: [
      { category: 'Ăn uống', amount: 105000, percentage: 21, color: 'bg-orange-500' },
      { category: 'Di chuyển', amount: 85000, percentage: 17, color: 'bg-blue-500' },
      { category: 'Mua sắm', amount: 250000, percentage: 50, color: 'bg-purple-500' },
      { category: 'Giải trí', amount: 180000, percentage: 36, color: 'bg-pink-500' },
      { category: 'Sức khỏe', amount: 450000, percentage: 90, color: 'bg-red-500' },
      { category: 'Tiện ích', amount: 350000, percentage: 70, color: 'bg-yellow-500' }
    ],

    monthlyData: [
      { month: 'Tháng 11', income: 2000000, expenses: 1485000 },
      { month: 'Tháng 12', income: 2000000, expenses: 1520000 },
      { month: 'Tháng 1', income: 2000000, expenses: 1450000 }
    ]
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const savings = analytics.totalIncome - analytics.totalExpenses
  const savingsRate = ((savings / analytics.totalIncome) * 100).toFixed(1)

  return (
    <div className='min-h-screen bg-gray-50'>
      <div className='space-y-6 p-6'>
        {/* Page Header */}
        <div className='flex items-center justify-between'>
          <div>
            <h1 className='text-3xl font-bold text-gray-900'>Báo cáo</h1>
            <p className='mt-1 text-gray-600'>Phân tích chi tiêu và xu hướng tài chính</p>
          </div>
          <div className='flex items-center space-x-3'>
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className='w-40'>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='week'>Tuần này</SelectItem>
                <SelectItem value='month'>Tháng này</SelectItem>
                <SelectItem value='quarter'>Quý này</SelectItem>
                <SelectItem value='year'>Năm nay</SelectItem>
              </SelectContent>
            </Select>
            <Button variant='outline' className='flex items-center space-x-2'>
              <Download className='h-4 w-4' />
              <span>Xuất báo cáo</span>
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className='grid grid-cols-1 gap-6 md:grid-cols-4'>
          <Card>
            <CardContent className='p-6'>
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-sm text-gray-600'>Tổng thu nhập</p>
                  <p className='text-2xl font-bold text-green-600'>{formatCurrency(analytics.totalIncome)}</p>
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
                  <p className='text-sm text-gray-600'>Tổng chi tiêu</p>
                  <p className='text-2xl font-bold text-red-600'>{formatCurrency(analytics.totalExpenses)}</p>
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
                  <p className='text-sm text-gray-600'>Tiết kiệm</p>
                  <p className={`text-2xl font-bold ${savings >= 0 ? 'text-green-600' : 'text-red-600'}`}>{formatCurrency(savings)}</p>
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
                  <p className='text-sm text-gray-600'>Tỷ lệ tiết kiệm</p>
                  <p className='text-2xl font-bold text-purple-600'>{savingsRate}%</p>
                </div>
                <div className='rounded-full bg-purple-100 p-3'>
                  <PieChart className='h-6 w-6 text-purple-600' />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className='grid grid-cols-1 gap-6 lg:grid-cols-2'>
          {/* Expenses by Category */}
          <Card>
            <CardHeader>
              <CardTitle className='flex items-center space-x-2'>
                <BarChart3 className='h-5 w-5' />
                <span>Chi tiêu theo danh mục</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className='space-y-4'>
                {analytics.categoryBreakdown.map((item, index) => (
                  <div key={index} className='flex items-center justify-between'>
                    <div className='flex flex-1 items-center space-x-3'>
                      <div className={`h-4 w-4 rounded-full ${item.color}`}></div>
                      <span className='text-sm font-medium'>{item.category}</span>
                    </div>
                    <div className='flex items-center space-x-3'>
                      <div className='h-2 w-24 rounded-full bg-gray-200'>
                        <div className={`h-2 rounded-full ${item.color}`} style={{ width: `${item.percentage}%` }}></div>
                      </div>
                      <span className='w-20 text-right text-sm font-medium'>{formatCurrency(item.amount)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Monthly Trend */}
          <Card>
            <CardHeader>
              <CardTitle className='flex items-center space-x-2'>
                <TrendingUp className='h-5 w-5' />
                <span>Xu hướng theo tháng</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className='space-y-4'>
                {analytics.monthlyData.map((item, index) => (
                  <div key={index} className='space-y-2'>
                    <div className='flex items-center justify-between'>
                      <span className='text-sm font-medium'>{item.month}</span>
                      <Badge variant='outline' className='text-xs'>
                        {formatCurrency(item.income - item.expenses)} dư
                      </Badge>
                    </div>
                    <div className='space-y-1'>
                      <div className='flex items-center justify-between text-xs'>
                        <span>Thu nhập</span>
                        <span className='text-green-600'>{formatCurrency(item.income)}</span>
                      </div>
                      <div className='h-2 w-full rounded-full bg-green-100'>
                        <div className='h-2 rounded-full bg-green-500' style={{ width: '100%' }}></div>
                      </div>
                      <div className='flex items-center justify-between text-xs'>
                        <span>Chi tiêu</span>
                        <span className='text-red-600'>{formatCurrency(item.expenses)}</span>
                      </div>
                      <div className='h-2 w-full rounded-full bg-red-100'>
                        <div className='h-2 rounded-full bg-red-500' style={{ width: `${(item.expenses / item.income) * 100}%` }}></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Insights Section */}
        <Card>
          <CardHeader>
            <CardTitle>💡 Insights từ MoneyAI</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
              <div className='rounded-lg bg-blue-50 p-4'>
                <h4 className='mb-2 font-medium text-blue-900'>Xu hướng chi tiêu</h4>
                <p className='text-sm text-blue-700'>Chi tiêu cho sức khỏe tăng 15% so với tháng trước. Bạn có thể cân nhắc mua bảo hiểm để tiết kiệm chi phí y tế.</p>
              </div>

              <div className='rounded-lg bg-green-50 p-4'>
                <h4 className='mb-2 font-medium text-green-900'>Mục tiêu tiết kiệm</h4>
                <p className='text-sm text-green-700'>Với tỷ lệ tiết kiệm hiện tại là {savingsRate}%, bạn có thể đạt mục tiêu tiết kiệm 5 triệu trong 3 tháng tới nếu duy trì xu hướng này.</p>
              </div>

              <div className='rounded-lg bg-orange-50 p-4'>
                <h4 className='mb-2 font-medium text-orange-900'>Đề xuất tối ưu</h4>
                <p className='text-sm text-orange-700'>Chi tiêu ăn uống chiếm 21% tổng chi phí. Hãy thử nấu ăn tại nhà để tiết kiệm và cải thiện sức khỏe.</p>
              </div>

              <div className='rounded-lg bg-purple-50 p-4'>
                <h4 className='mb-2 font-medium text-purple-900'>Phân tích rủi ro</h4>
                <p className='text-sm text-purple-700'>Chi tiêu tiện ích đang tăng. Hãy theo dõi hóa đơn điện nước để tránh phát sinh chi phí không mong muốn.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
