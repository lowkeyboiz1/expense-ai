'use client'

import { useUser } from '@clerk/nextjs'

export function AuthCheckExample() {
  const { isLoaded, isSignedIn, user } = useUser()

  if (!isLoaded) {
    return (
      <div className='flex items-center justify-center p-4'>
        <div className='text-gray-600'>Đang tải thông tin người dùng...</div>
      </div>
    )
  }

  if (!isSignedIn) {
    return (
      <div className='flex items-center justify-center p-4'>
        <div className='text-red-600'>Bạn chưa đăng nhập!</div>
      </div>
    )
  }

  return (
    <div className='rounded-lg bg-white p-4 shadow'>
      <h3 className='mb-2 text-lg font-semibold'>Thông tin người dùng (Client-side)</h3>
      <div className='space-y-1'>
        <p className='text-sm text-gray-600'>
          <span className='font-medium'>Tên:</span> {user.firstName} {user.lastName}
        </p>
        <p className='text-sm text-gray-600'>
          <span className='font-medium'>Email:</span> {user.primaryEmailAddress?.emailAddress}
        </p>
        <p className='text-sm text-gray-600'>
          <span className='font-medium'>User ID:</span> {user.id}
        </p>
      </div>
    </div>
  )
}
