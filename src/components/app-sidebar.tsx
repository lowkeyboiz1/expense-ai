'use client'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar'
import { BarChart3, CreditCard, Home, Lightbulb, Settings, Wallet, LogOut, User, ChevronDown } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useUser, SignOutButton } from '@clerk/nextjs'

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
  const { user, isLoaded } = useUser()

  // Get user initials for avatar fallback
  const getUserInitials = () => {
    if (!user) return 'U'
    const firstName = user.firstName || ''
    const lastName = user.lastName || ''
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase() || 'U'
  }

  // Get full user name
  const getUserName = () => {
    if (!user) return 'Loading...'
    const firstName = user.firstName || ''
    const lastName = user.lastName || ''
    return `${firstName} ${lastName}`.trim() || user.primaryEmailAddress?.emailAddress || 'User'
  }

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
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <Button
                variant='ghost'
                className='hover:bg-sidebar-accent/50 h-auto w-full justify-between p-2 ring-0 transition-all duration-200 outline-none focus:ring-0 focus:outline-none data-[state=closed]:ring-0 data-[state=open]:ring-0 [&[data-state=closed]]:ring-0 [&[data-state=open]]:ring-0'
                disabled={!isLoaded}
              >
                <div className='flex items-center space-x-3'>
                  <Avatar className='h-10 w-10'>
                    <AvatarImage src={user?.imageUrl || '/avatar-placeholder.jpg'} alt='User' />
                    <AvatarFallback className='bg-sidebar-accent text-sidebar-accent-foreground font-medium'>{getUserInitials()}</AvatarFallback>
                  </Avatar>
                  <div className='min-w-0 flex-1 text-left'>
                    <p className='text-sidebar-foreground truncate text-sm font-medium'>{getUserName()}</p>
                    <div className='mt-1 flex items-center'>
                      <Badge variant='secondary' className='bg-sidebar-accent text-sidebar-accent-foreground text-xs'>
                        Free Plan
                      </Badge>
                    </div>
                  </div>
                </div>
                <ChevronDown className='text-sidebar-foreground/60 h-4 w-4 transition-transform duration-200 data-[state=open]:rotate-180' />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className='border-sidebar-border bg-sidebar w-56 ring-0 outline-none focus:ring-0 focus:outline-none data-[state=closed]:ring-0 data-[state=open]:ring-0 [&[data-state=closed]]:ring-0 [&[data-state=open]]:ring-0'
              align='start'
              side='top'
              sideOffset={4}
            >
              <DropdownMenuLabel className='text-sidebar-foreground/70 text-xs font-medium ring-0 outline-none focus:ring-0 focus:outline-none'>Tài khoản</DropdownMenuLabel>
              <DropdownMenuSeparator className='bg-sidebar-border ring-0 outline-none focus:ring-0 focus:outline-none' />
              <DropdownMenuItem className='hover:bg-sidebar-accent hover:text-sidebar-accent-foreground cursor-pointer ring-0 outline-none focus:ring-0 focus:outline-none'>
                <User className='mr-2 h-4 w-4' />
                Hồ sơ
              </DropdownMenuItem>
              <DropdownMenuSeparator className='bg-sidebar-border ring-0 outline-none focus:ring-0 focus:outline-none' />
              <SignOutButton>
                <DropdownMenuItem className='cursor-pointer text-red-600 ring-0 outline-none hover:bg-red-50 hover:text-red-700 focus:bg-red-50 focus:text-red-700 focus:ring-0 focus:outline-none'>
                  <LogOut className='mr-2 h-4 w-4' />
                  Đăng xuất
                </DropdownMenuItem>
              </SignOutButton>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
