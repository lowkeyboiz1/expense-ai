'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { User, Bell, Palette, Globe, Shield, Download, Trash2, Save, Camera, Mail, Lock, Smartphone } from 'lucide-react'

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile')
  const [profile, setProfile] = useState({
    name: 'Nguyễn Văn A',
    email: 'nguyenvana@example.com',
    phone: '+84 123 456 789',
    avatar: '/avatar-placeholder.jpg'
  })

  const [preferences, setPreferences] = useState({
    theme: 'light',
    language: 'vi',
    currency: 'VND',
    notifications: {
      email: true,
      push: true,
      sms: false,
      weeklyReport: true,
      budgetAlerts: true
    }
  })

  const tabs = [
    { id: 'profile', label: 'Hồ sơ', icon: User },
    { id: 'preferences', label: 'Tùy chỉnh', icon: Palette },
    { id: 'notifications', label: 'Thông báo', icon: Bell },
    { id: 'account', label: 'Tài khoản', icon: Shield }
  ]

  const handleSaveProfile = () => {
    // TODO: Implement save profile
    console.log('Saving profile:', profile)
  }

  const handleSavePreferences = () => {
    // TODO: Implement save preferences
    console.log('Saving preferences:', preferences)
  }

  return (
    <div className='min-h-screen bg-gray-50'>
      <div className='space-y-6 p-6'>
        {/* Page Header */}
        <div className='flex items-center justify-between'>
          <div>
            <h1 className='text-3xl font-bold text-gray-900'>Cài đặt</h1>
            <p className='mt-1 text-gray-600'>Quản lý tài khoản và tùy chỉnh ứng dụng</p>
          </div>
        </div>

        <div className='grid grid-cols-1 gap-6 lg:grid-cols-4'>
          {/* Sidebar Navigation */}
          <div className='lg:col-span-1'>
            <Card>
              <CardContent className='p-4'>
                <nav className='space-y-2'>
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex w-full items-center space-x-3 rounded-lg px-3 py-2 text-left transition-colors ${
                        activeTab === tab.id ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <tab.icon className='h-5 w-5' />
                      <span className='font-medium'>{tab.label}</span>
                    </button>
                  ))}
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className='lg:col-span-3'>
            {/* Profile Settings */}
            {activeTab === 'profile' && (
              <Card>
                <CardHeader>
                  <CardTitle className='flex items-center space-x-2'>
                    <User className='h-5 w-5' />
                    <span>Thông tin cá nhân</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className='space-y-6'>
                  {/* Avatar Section */}
                  <div className='flex items-center space-x-6'>
                    <Avatar className='h-20 w-20'>
                      <AvatarImage src={profile.avatar} alt={profile.name} />
                      <AvatarFallback className='text-lg font-bold'>
                        {profile.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <Button variant='outline' className='flex items-center space-x-2'>
                        <Camera className='h-4 w-4' />
                        <span>Đổi ảnh đại diện</span>
                      </Button>
                      <p className='mt-2 text-sm text-gray-500'>JPG, PNG hoặc GIF. Tối đa 2MB.</p>
                    </div>
                  </div>

                  <Separator />

                  {/* Profile Form */}
                  <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
                    <div className='space-y-2'>
                      <Label htmlFor='name'>Họ và tên</Label>
                      <Input id='name' value={profile.name} onChange={(e) => setProfile((prev) => ({ ...prev, name: e.target.value }))} />
                    </div>

                    <div className='space-y-2'>
                      <Label htmlFor='email'>Email</Label>
                      <Input id='email' type='email' value={profile.email} onChange={(e) => setProfile((prev) => ({ ...prev, email: e.target.value }))} />
                    </div>

                    <div className='space-y-2'>
                      <Label htmlFor='phone'>Số điện thoại</Label>
                      <Input id='phone' value={profile.phone} onChange={(e) => setProfile((prev) => ({ ...prev, phone: e.target.value }))} />
                    </div>
                  </div>

                  <div className='flex justify-end'>
                    <Button onClick={handleSaveProfile} className='flex items-center space-x-2'>
                      <Save className='h-4 w-4' />
                      <span>Lưu thay đổi</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Preferences Settings */}
            {activeTab === 'preferences' && (
              <div className='space-y-6'>
                <Card>
                  <CardHeader>
                    <CardTitle className='flex items-center space-x-2'>
                      <Palette className='h-5 w-5' />
                      <span>Giao diện</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className='space-y-4'>
                    <div className='space-y-2'>
                      <Label>Chủ đề</Label>
                      <Select value={preferences.theme} onValueChange={(value) => setPreferences((prev) => ({ ...prev, theme: value }))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value='light'>Sáng</SelectItem>
                          <SelectItem value='dark'>Tối</SelectItem>
                          <SelectItem value='system'>Theo hệ thống</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className='space-y-2'>
                      <Label>Ngôn ngữ</Label>
                      <Select value={preferences.language} onValueChange={(value) => setPreferences((prev) => ({ ...prev, language: value }))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value='vi'>Tiếng Việt</SelectItem>
                          <SelectItem value='en'>English</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className='space-y-2'>
                      <Label>Đơn vị tiền tệ</Label>
                      <Select value={preferences.currency} onValueChange={(value) => setPreferences((prev) => ({ ...prev, currency: value }))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value='VND'>VNĐ</SelectItem>
                          <SelectItem value='USD'>USD</SelectItem>
                          <SelectItem value='EUR'>EUR</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>

                <div className='flex justify-end'>
                  <Button onClick={handleSavePreferences} className='flex items-center space-x-2'>
                    <Save className='h-4 w-4' />
                    <span>Lưu tùy chỉnh</span>
                  </Button>
                </div>
              </div>
            )}

            {/* Notifications Settings */}
            {activeTab === 'notifications' && (
              <Card>
                <CardHeader>
                  <CardTitle className='flex items-center space-x-2'>
                    <Bell className='h-5 w-5' />
                    <span>Cài đặt thông báo</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className='space-y-6'>
                  {/* Email Notifications */}
                  <div>
                    <h4 className='mb-4 flex items-center space-x-2 font-medium'>
                      <Mail className='h-4 w-4' />
                      <span>Email</span>
                    </h4>
                    <div className='ml-6 space-y-4'>
                      <div className='flex items-center justify-between'>
                        <div>
                          <p className='font-medium'>Báo cáo hàng tuần</p>
                          <p className='text-sm text-gray-600'>Nhận báo cáo tổng kết hàng tuần</p>
                        </div>
                        <Switch
                          checked={preferences.notifications.weeklyReport}
                          onCheckedChange={(checked) =>
                            setPreferences((prev) => ({
                              ...prev,
                              notifications: { ...prev.notifications, weeklyReport: checked }
                            }))
                          }
                        />
                      </div>

                      <div className='flex items-center justify-between'>
                        <div>
                          <p className='font-medium'>Cảnh báo ngân sách</p>
                          <p className='text-sm text-gray-600'>Thông báo khi vượt quá ngân sách</p>
                        </div>
                        <Switch
                          checked={preferences.notifications.budgetAlerts}
                          onCheckedChange={(checked) =>
                            setPreferences((prev) => ({
                              ...prev,
                              notifications: { ...prev.notifications, budgetAlerts: checked }
                            }))
                          }
                        />
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Push Notifications */}
                  <div>
                    <h4 className='mb-4 flex items-center space-x-2 font-medium'>
                      <Smartphone className='h-4 w-4' />
                      <span>Push Notifications</span>
                    </h4>
                    <div className='ml-6 space-y-4'>
                      <div className='flex items-center justify-between'>
                        <div>
                          <p className='font-medium'>Thông báo đẩy</p>
                          <p className='text-sm text-gray-600'>Nhận thông báo trên thiết bị</p>
                        </div>
                        <Switch
                          checked={preferences.notifications.push}
                          onCheckedChange={(checked) =>
                            setPreferences((prev) => ({
                              ...prev,
                              notifications: { ...prev.notifications, push: checked }
                            }))
                          }
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Account Settings */}
            {activeTab === 'account' && (
              <div className='space-y-6'>
                <Card>
                  <CardHeader>
                    <CardTitle className='flex items-center space-x-2'>
                      <Shield className='h-5 w-5' />
                      <span>Bảo mật tài khoản</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className='space-y-4'>
                    <div className='flex items-center justify-between rounded-lg border p-4'>
                      <div className='flex items-center space-x-3'>
                        <Lock className='h-5 w-5 text-gray-500' />
                        <div>
                          <p className='font-medium'>Đổi mật khẩu</p>
                          <p className='text-sm text-gray-600'>Cập nhật mật khẩu đăng nhập</p>
                        </div>
                      </div>
                      <Button variant='outline'>Đổi mật khẩu</Button>
                    </div>

                    <div className='flex items-center justify-between rounded-lg border p-4'>
                      <div className='flex items-center space-x-3'>
                        <Download className='h-5 w-5 text-gray-500' />
                        <div>
                          <p className='font-medium'>Xuất dữ liệu</p>
                          <p className='text-sm text-gray-600'>Tải xuống tất cả dữ liệu của bạn</p>
                        </div>
                      </div>
                      <Button variant='outline'>Xuất dữ liệu</Button>
                    </div>

                    <div className='flex items-center justify-between rounded-lg border border-red-200 bg-red-50 p-4'>
                      <div className='flex items-center space-x-3'>
                        <Trash2 className='h-5 w-5 text-red-500' />
                        <div>
                          <p className='font-medium text-red-700'>Xóa tài khoản</p>
                          <p className='text-sm text-red-600'>Xóa vĩnh viễn tài khoản và dữ liệu</p>
                        </div>
                      </div>
                      <Button variant='destructive'>Xóa tài khoản</Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Thông tin ứng dụng</CardTitle>
                  </CardHeader>
                  <CardContent className='space-y-4'>
                    <div className='grid grid-cols-2 gap-4 text-sm'>
                      <div>
                        <p className='text-gray-600'>Phiên bản</p>
                        <p className='font-medium'>1.0.0</p>
                      </div>
                      <div>
                        <p className='text-gray-600'>Cập nhật cuối</p>
                        <p className='font-medium'>11/09/2025</p>
                      </div>
                      <div>
                        <p className='text-gray-600'>Plan hiện tại</p>
                        <Badge variant='secondary'>Free Plan</Badge>
                      </div>
                      <div>
                        <p className='text-gray-600'>Trạng thái</p>
                        <Badge variant='secondary' className='bg-green-100 text-green-800'>
                          Hoạt động
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
