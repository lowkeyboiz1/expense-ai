'use client'
import { useGetStatus } from '@/queries/status'

export const StatusDisplay = () => {
  const { data, isLoading, isError, error } = useGetStatus()

  if (isLoading) {
    return (
      <div className='flex items-center justify-center p-4'>
        <div className='h-8 w-8 animate-spin rounded-full border-b-2 border-blue-600'></div>
        <span className='ml-2 text-gray-600'>Loading status...</span>
      </div>
    )
  }

  if (isError) {
    return (
      <div className='rounded-lg border border-red-200 bg-red-50 p-4'>
        <p className='font-medium text-red-600'>Error loading status</p>
        <p className='mt-1 text-sm text-red-500'>{error?.message || 'Something went wrong'}</p>
      </div>
    )
  }

  if (!data) {
    return (
      <div className='rounded-lg border border-gray-200 bg-gray-50 p-4'>
        <p className='text-gray-600'>No status data available</p>
      </div>
    )
  }

  return (
    <div className='rounded-lg border border-gray-200 bg-white p-6 shadow-sm'>
      <h2 className='mb-4 text-2xl font-bold text-gray-800'>Status Check</h2>

      <div className='space-y-3'>
        <div className='flex items-center space-x-2'>
          <span className='font-medium text-gray-700'>Message:</span>
          <span className='text-lg font-semibold text-blue-600'>{data.message}</span>
        </div>

        <div className='flex items-center space-x-2'>
          <span className='font-medium text-gray-700'>Status:</span>
          <span className={`rounded-full px-2 py-1 text-xs font-medium ${data.status === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{data.status}</span>
        </div>

        <div className='flex items-center space-x-2'>
          <span className='font-medium text-gray-700'>Timestamp:</span>
          <span className='text-sm text-gray-600'>{new Date(data.timestamp).toLocaleString()}</span>
        </div>
      </div>
    </div>
  )
}
