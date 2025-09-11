'use client'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar'
import { BarChart3, CreditCard, Home, Lightbulb, Settings, Wallet } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

// Menu items.
const items = [
  {
    title: 'Tổng quan',
    url: '/',
    icon: Home
  },
  {
    title: 'Giao dịch',
    url: '/transactions',
    icon: CreditCard
  },
  {
    title: 'Ví tiền',
    url: '/wallets',
    icon: Wallet
  },
  {
    title: 'Báo cáo',
    url: '/reports',
    icon: BarChart3
  },
  {
    title: 'Gợi ý tiết kiệm',
    url: '/suggestions',
    icon: Lightbulb
  },
  {
    title: 'Cài đặt',
    url: '/settings',
    icon: Settings
  }
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar>
      <SidebarHeader>
        {/* Logo and Slogan */}
        <div className='px-2 py-4'>
          <div className='flex items-center space-x-2'>
            <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600'>
              <span className='text-sm font-bold text-white'>M</span>
            </div>
            <span className='text-sidebar-foreground text-xl font-bold'>MoneyAI</span>
          </div>
          <p className='text-sidebar-foreground/70 mt-2 text-sm'>Quản lý chi tiêu thông minh</p>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Ứng dụng</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
                const isActive = pathname === item.url
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild isActive={isActive}>
                      <Link href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        {/* User Info */}
        <div className='px-2 py-4'>
          <div className='flex items-center space-x-3'>
            <Avatar className='h-10 w-10'>
              <AvatarImage src='/avatar-placeholder.jpg' alt='User' />
              <AvatarFallback className='bg-sidebar-accent text-sidebar-accent-foreground font-medium'>NV</AvatarFallback>
            </Avatar>
            <div className='min-w-0 flex-1'>
              <p className='text-sidebar-foreground truncate text-sm font-medium'>Nguyễn Văn A</p>
              <div className='mt-1 flex items-center'>
                <Badge variant='secondary' className='bg-sidebar-accent text-sidebar-accent-foreground text-xs'>
                  Free Plan
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
