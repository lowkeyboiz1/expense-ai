import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'

export default async function Home() {
  // Check if user is authenticated
  const { userId } = await auth()

  // If user is authenticated, redirect to dashboard
  if (userId) {
    redirect('/dashboard')
  }

  // If user is not authenticated, they will be redirected to sign-in by middleware
  // This page should not be reached in normal circumstances due to middleware protection
  return (
    <div className='flex min-h-screen items-center justify-center bg-gray-50'>
      <div className='text-center'>
        <h1 className='mb-4 text-2xl font-bold text-gray-900'>Đang chuyển hướng...</h1>
        <p className='text-gray-600'>Vui lòng chờ trong giây lát</p>
      </div>
    </div>
  )
}
