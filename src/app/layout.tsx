import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { cookies } from 'next/headers'
import './globals.css'
import { Providers } from '@/components/providers'
import { Toaster } from 'sonner'
import { AppSidebar } from '@/components/app-sidebar'
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import { ClerkProvider, SignInButton, SignUpButton, SignedIn, SignedOut, UserButton } from '@clerk/nextjs'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin']
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin']
})

export const metadata: Metadata = {
  title: 'MoneyAI - Quản lý chi tiêu thông minh',
  description: 'Ứng dụng quản lý tài chính cá nhân với AI hỗ trợ'
}

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  const cookieStore = await cookies()
  const defaultOpen = cookieStore.get('sidebar_state')?.value === 'true'

  return (
    <ClerkProvider>
      <html lang='vi'>
        <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
          <Providers>
            <SidebarProvider defaultOpen={defaultOpen}>
              <AppSidebar />
              <main className='flex flex-1 flex-col'>
                <div className='bg-background flex h-14 items-center border-b px-4'>
                  <SidebarTrigger />
                  <div className='ml-auto flex items-center space-x-4'>
                    <SignedOut>
                      <SignInButton />
                      <SignUpButton />
                    </SignedOut>
                    <SignedIn>
                      <UserButton />
                    </SignedIn>
                  </div>
                </div>
                <div className='flex-1 overflow-auto bg-gray-50 p-4'>{children}</div>
              </main>
            </SidebarProvider>
          </Providers>
          <Toaster />
        </body>
      </html>
    </ClerkProvider>
  )
}
