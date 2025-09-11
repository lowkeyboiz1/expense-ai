import { auth } from '@clerk/nextjs/server'

export default async function DashboardPage() {
  // Server-side authentication check
  const { userId } = await auth()

  if (!userId) {
    // This shouldn't happen due to middleware, but good to have as fallback
    return <div>Please sign in to access the dashboard.</div>
  }

  return (
    <div className='space-y-6'>
      {/* Page Header */}
      <div className='flex items-center justify-between'>
        <h1 className='text-3xl font-bold text-gray-900'>Tổng quan</h1>
      </div>

      {/* Welcome Section */}
      <div className='rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 p-6 text-white'>
        <h2 className='mb-2 text-2xl font-bold'>Chào mừng đến với MoneyAI!</h2>
        <p className='text-blue-100'>Quản lý tài chính thông minh với trí tuệ nhân tạo</p>
      </div>

      {/* Quick Stats */}
      <div className='grid grid-cols-1 gap-6 md:grid-cols-3'>
        <div className='rounded-lg bg-white p-6 shadow-sm'>
          <div className='flex items-center space-x-3'>
            <div className='flex h-12 w-12 items-center justify-center rounded-full bg-green-100'>
              <span className='text-2xl'>💰</span>
            </div>
            <div>
              <p className='text-sm text-gray-500'>Tổng thu nhập</p>
              <p className='text-2xl font-bold text-green-600'>2,000,000đ</p>
            </div>
          </div>
        </div>

        <div className='rounded-lg bg-white p-6 shadow-sm'>
          <div className='flex items-center space-x-3'>
            <div className='flex h-12 w-12 items-center justify-center rounded-full bg-red-100'>
              <span className='text-2xl'>💸</span>
            </div>
            <div>
              <p className='text-sm text-gray-500'>Tổng chi tiêu</p>
              <p className='text-2xl font-bold text-red-600'>1,485,000đ</p>
            </div>
          </div>
        </div>

        <div className='rounded-lg bg-white p-6 shadow-sm'>
          <div className='flex items-center space-x-3'>
            <div className='flex h-12 w-12 items-center justify-center rounded-full bg-blue-100'>
              <span className='text-2xl'>📊</span>
            </div>
            <div>
              <p className='text-sm text-gray-500'>Số dư</p>
              <p className='text-2xl font-bold text-blue-600'>515,000đ</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className='rounded-lg bg-white p-6 shadow-sm'>
        <h3 className='mb-4 text-lg font-semibold text-gray-900'>Hoạt động gần đây</h3>
        <div className='py-8 text-center text-gray-500'>
          <p>Chưa có hoạt động nào. Hãy bắt đầu thêm giao dịch!</p>
        </div>
      </div>
    </div>
  )
}
