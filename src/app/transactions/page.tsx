import { auth } from '@clerk/nextjs/server'

export default async function TransactionsPage() {
  const { userId } = await auth()

  return (
    <div className='min-h-screen bg-gray-50 p-6'>
      <div className='mx-auto max-w-4xl'>
        <h1 className='mb-6 text-3xl font-bold text-gray-900'>Transactions</h1>
        <div className='rounded-lg bg-white p-6 shadow'>
          <p className='mb-4 text-gray-600'>This is your protected transactions page.</p>
          {userId && <div className='text-sm text-gray-500'>Authenticated user: {userId}</div>}
        </div>
      </div>
    </div>
  )
}
