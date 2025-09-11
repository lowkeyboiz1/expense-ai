'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Lightbulb, Target, PiggyBank, TrendingUp, DollarSign, Calendar, CheckCircle, AlertCircle, Star } from 'lucide-react'
import { useState } from 'react'

export default function SuggestionsPage() {
  const [activeTab, setActiveTab] = useState('budget')

  const suggestions = {
    budget: [
      {
        id: 1,
        type: 'saving',
        title: 'Tăng quỹ khẩn cấp',
        description: 'Dựa trên chi tiêu hàng tháng, bạn nên tích lũy ít nhất 3 tháng lương cho quỹ khẩn cấp.',
        impact: 'Cao',
        savings: 1500000,
        timeframe: '3 tháng',
        icon: '🛡️',
        color: 'bg-green-500'
      },
      {
        id: 2,
        type: 'optimization',
        title: 'Tối ưu hóa chi tiêu ăn uống',
        description: 'Chi tiêu ăn uống chiếm 21% tổng chi phí. Thử nấu ăn tại nhà 3 bữa/tuần có thể tiết kiệm 300k/tháng.',
        impact: 'Trung bình',
        savings: 300000,
        timeframe: 'Hàng tháng',
        icon: '🍽️',
        color: 'bg-orange-500'
      },
      {
        id: 3,
        type: 'alert',
        title: 'Cảnh báo chi tiêu tiện ích',
        description: 'Chi tiêu điện nước tăng 15% so với tháng trước. Hãy kiểm tra và tối ưu hóa việc sử dụng.',
        impact: 'Cao',
        savings: 150000,
        timeframe: 'Ngay lập tức',
        icon: '⚡',
        color: 'bg-yellow-500'
      }
    ],

    goals: [
      {
        id: 1,
        title: 'Mua laptop mới',
        target: 15000000,
        current: 4500000,
        deadline: '2025-06-01',
        priority: 'Cao',
        category: 'Mua sắm'
      },
      {
        id: 2,
        title: 'Du lịch hè',
        target: 8000000,
        current: 3200000,
        deadline: '2025-07-01',
        priority: 'Trung bình',
        category: 'Du lịch'
      },
      {
        id: 3,
        title: 'Quỹ đầu tư',
        target: 50000000,
        current: 12000000,
        deadline: '2026-01-01',
        priority: 'Thấp',
        category: 'Đầu tư'
      }
    ],

    insights: [
      {
        id: 1,
        type: 'positive',
        title: 'Xu hướng tiết kiệm tốt',
        message: 'Bạn đã duy trì tỷ lệ tiết kiệm 25.5% trong 3 tháng qua. Tiếp tục phát huy!',
        icon: '🎉'
      },
      {
        id: 2,
        type: 'opportunity',
        title: 'Cơ hội đầu tư',
        message: 'Với số dư hiện tại, bạn có thể bắt đầu đầu tư vào quỹ mở với số vốn nhỏ.',
        icon: '📈'
      },
      {
        id: 3,
        type: 'warning',
        title: 'Chi tiêu không mong muốn',
        message: 'Chi tiêu giải trí tăng 30% trong tuần qua. Hãy theo dõi để tránh vượt ngân sách.',
        icon: '⚠️'
      }
    ]
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'Cao':
        return 'bg-red-100 text-red-800'
      case 'Trung bình':
        return 'bg-yellow-100 text-yellow-800'
      case 'Thấp':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Cao':
        return 'text-red-600'
      case 'Trung bình':
        return 'text-yellow-600'
      case 'Thấp':
        return 'text-green-600'
      default:
        return 'text-gray-600'
    }
  }

  return (
    <div className='min-h-screen bg-gray-50'>
      <div className='space-y-6 p-6'>
        {/* Page Header */}
        <div className='flex items-center justify-between'>
          <div>
            <h1 className='text-3xl font-bold text-gray-900'>Gợi ý tiết kiệm</h1>
            <p className='mt-1 text-gray-600'>Khuyến nghị từ MoneyAI để tối ưu hóa tài chính</p>
          </div>
          <Button className='flex items-center space-x-2'>
            <Star className='h-4 w-4' />
            <span>Đánh giá AI</span>
          </Button>
        </div>

        {/* Tab Navigation */}
        <div className='flex space-x-1 rounded-lg bg-white p-1 shadow-sm'>
          {[
            { id: 'budget', label: 'Ngân sách', icon: PiggyBank },
            { id: 'goals', label: 'Mục tiêu', icon: Target },
            { id: 'insights', label: 'Insights', icon: Lightbulb }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === tab.id ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <tab.icon className='h-4 w-4' />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Budget Suggestions */}
        {activeTab === 'budget' && (
          <div className='space-y-4'>
            {suggestions.budget.map((suggestion) => (
              <Card key={suggestion.id} className='transition-shadow hover:shadow-md'>
                <CardContent className='p-6'>
                  <div className='flex items-start space-x-4'>
                    <div className={`h-12 w-12 rounded-full ${suggestion.color} flex flex-shrink-0 items-center justify-center text-xl text-white`}>{suggestion.icon}</div>
                    <div className='flex-1'>
                      <div className='flex items-start justify-between'>
                        <div>
                          <h3 className='text-lg font-semibold text-gray-900'>{suggestion.title}</h3>
                          <p className='mt-1 text-gray-600'>{suggestion.description}</p>
                        </div>
                        <Badge className={getImpactColor(suggestion.impact)}>{suggestion.impact}</Badge>
                      </div>

                      <div className='mt-4 flex items-center space-x-6'>
                        <div className='flex items-center space-x-2'>
                          <DollarSign className='h-4 w-4 text-green-600' />
                          <span className='text-sm text-gray-600'>Tiết kiệm:</span>
                          <span className='font-semibold text-green-600'>{formatCurrency(suggestion.savings)}</span>
                        </div>

                        <div className='flex items-center space-x-2'>
                          <Calendar className='h-4 w-4 text-blue-600' />
                          <span className='text-sm text-gray-600'>Thời gian:</span>
                          <span className='font-semibold text-blue-600'>{suggestion.timeframe}</span>
                        </div>
                      </div>

                      <div className='mt-4 flex justify-end'>
                        <Button variant='outline' size='sm'>
                          <CheckCircle className='mr-2 h-4 w-4' />
                          Áp dụng
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Goals Tracking */}
        {activeTab === 'goals' && (
          <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
            {suggestions.goals.map((goal) => {
              const progress = (goal.current / goal.target) * 100
              const remaining = goal.target - goal.current
              const daysLeft = Math.ceil((new Date(goal.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))

              return (
                <Card key={goal.id} className='transition-shadow hover:shadow-md'>
                  <CardHeader>
                    <div className='flex items-start justify-between'>
                      <CardTitle className='text-lg'>{goal.title}</CardTitle>
                      <Badge className={getPriorityColor(goal.priority)}>{goal.priority}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className='space-y-4'>
                    <div>
                      <div className='mb-2 flex justify-between text-sm text-gray-600'>
                        <span>Tiến độ</span>
                        <span>{progress.toFixed(1)}%</span>
                      </div>
                      <Progress value={progress} className='h-2' />
                    </div>

                    <div className='space-y-2'>
                      <div className='flex justify-between text-sm'>
                        <span className='text-gray-600'>Đã tiết kiệm:</span>
                        <span className='font-medium text-green-600'>{formatCurrency(goal.current)}</span>
                      </div>
                      <div className='flex justify-between text-sm'>
                        <span className='text-gray-600'>Còn cần:</span>
                        <span className='font-medium text-red-600'>{formatCurrency(remaining)}</span>
                      </div>
                      <div className='flex justify-between text-sm'>
                        <span className='text-gray-600'>Mục tiêu:</span>
                        <span className='font-medium'>{formatCurrency(goal.target)}</span>
                      </div>
                      <div className='flex justify-between text-sm'>
                        <span className='text-gray-600'>Còn lại:</span>
                        <span className='font-medium text-blue-600'>{daysLeft} ngày</span>
                      </div>
                    </div>

                    <div className='flex space-x-2'>
                      <Button size='sm' className='flex-1'>
                        <DollarSign className='mr-2 h-4 w-4' />
                        Thêm tiền
                      </Button>
                      <Button size='sm' variant='outline' className='flex-1'>
                        Chỉnh sửa
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}

        {/* AI Insights */}
        {activeTab === 'insights' && (
          <div className='space-y-4'>
            {suggestions.insights.map((insight) => (
              <Card key={insight.id} className={`border-l-4 ${insight.type === 'positive' ? 'border-l-green-500' : insight.type === 'warning' ? 'border-l-yellow-500' : 'border-l-blue-500'}`}>
                <CardContent className='p-6'>
                  <div className='flex items-start space-x-4'>
                    <div className='text-2xl'>{insight.icon}</div>
                    <div className='flex-1'>
                      <h3 className='mb-2 text-lg font-semibold text-gray-900'>{insight.title}</h3>
                      <p className='text-gray-600'>{insight.message}</p>
                      <div className='mt-4 flex items-center justify-between'>
                        <Badge variant='outline' className='text-xs'>
                          AI Analysis
                        </Badge>
                        <Button size='sm' variant='ghost'>
                          <AlertCircle className='mr-2 h-4 w-4' />
                          Chi tiết
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Quick Actions */}
        <Card className='bg-gradient-to-r from-blue-500 to-purple-600 text-white'>
          <CardContent className='p-6'>
            <div className='flex items-center justify-between'>
              <div>
                <h3 className='mb-2 text-xl font-bold'>🚀 Tăng tốc hành trình tài chính</h3>
                <p className='text-blue-100'>Áp dụng các gợi ý trên để đạt mục tiêu tiết kiệm nhanh hơn</p>
              </div>
              <div className='flex space-x-3'>
                <Button variant='secondary' size='sm'>
                  Tạo mục tiêu mới
                </Button>
                <Button variant='secondary' size='sm'>
                  Xem báo cáo chi tiết
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
