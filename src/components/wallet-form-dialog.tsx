'use client'

import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Wallet, WalletFormData, WalletType, WALLET_TYPES, WALLET_COLORS, DEFAULT_WALLET_ICONS } from '@/types/wallet'
import { Badge } from '@/components/ui/badge'

interface WalletFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  wallet?: Wallet | null
  onSave: (data: WalletFormData) => void
}

const CURRENCIES = [
  { value: 'VND', label: 'VND - Việt Nam Đồng' },
  { value: 'USD', label: 'USD - US Dollar' },
  { value: 'EUR', label: 'EUR - Euro' },
  { value: 'JPY', label: 'JPY - Japanese Yen' }
]

export function WalletFormDialog({ open, onOpenChange, wallet, onSave }: WalletFormDialogProps) {
  const [formData, setFormData] = useState<WalletFormData>({
    name: '',
    type: 'cash',
    currency: 'VND',
    balance: 0,
    color: WALLET_COLORS[0],
    icon: DEFAULT_WALLET_ICONS[0],
    description: ''
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const isEdit = Boolean(wallet)

  // Reset form when dialog opens/closes or wallet changes
  useEffect(() => {
    if (open) {
      if (wallet) {
        setFormData({
          name: wallet.name,
          type: wallet.type,
          currency: wallet.currency,
          balance: wallet.balance,
          color: wallet.color,
          icon: wallet.icon,
          description: wallet.description || ''
        })
      } else {
        setFormData({
          name: '',
          type: 'cash',
          currency: 'VND',
          balance: 0,
          color: WALLET_COLORS[0],
          icon: DEFAULT_WALLET_ICONS[0],
          description: ''
        })
      }
      setErrors({})
    }
  }, [open, wallet])

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Tên ví là bắt buộc'
    } else if (formData.name.length < 2) {
      newErrors.name = 'Tên ví phải có ít nhất 2 ký tự'
    }

    if (!formData.type) {
      newErrors.type = 'Loại ví là bắt buộc'
    }

    if (!formData.currency) {
      newErrors.currency = 'Tiền tệ là bắt buộc'
    }

    if (isNaN(formData.balance)) {
      newErrors.balance = 'Số dư phải là một số hợp lệ'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (validateForm()) {
      onSave(formData)
      onOpenChange(false)
    }
  }

  const updateFormData = (field: keyof WalletFormData, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-w-2xl'>
        <DialogHeader>
          <DialogTitle>{isEdit ? 'Chỉnh sửa ví' : 'Thêm ví mới'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className='space-y-6'>
          {/* Basic Information */}
          <div className='space-y-4'>
            <div className='grid grid-cols-2 gap-4'>
              {/* Wallet Name */}
              <div className='space-y-2'>
                <Label htmlFor='name'>Tên ví *</Label>
                <Input
                  id='name'
                  value={formData.name}
                  onChange={(e) => updateFormData('name', e.target.value)}
                  placeholder='Ví tiền mặt, Techcombank...'
                  className={errors.name ? 'border-red-500' : ''}
                />
                {errors.name && <p className='text-sm text-red-500'>{errors.name}</p>}
              </div>

              {/* Wallet Type */}
              <div className='space-y-2'>
                <Label htmlFor='type'>Loại ví *</Label>
                <Select value={formData.type} onValueChange={(value) => updateFormData('type', value as WalletType)}>
                  <SelectTrigger className={errors.type ? 'border-red-500' : ''}>
                    <SelectValue placeholder='Chọn loại ví' />
                  </SelectTrigger>
                  <SelectContent>
                    {WALLET_TYPES.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.type && <p className='text-sm text-red-500'>{errors.type}</p>}
              </div>
            </div>

            <div className='grid grid-cols-2 gap-4'>
              {/* Currency */}
              <div className='space-y-2'>
                <Label htmlFor='currency'>Tiền tệ *</Label>
                <Select value={formData.currency} onValueChange={(value) => updateFormData('currency', value)}>
                  <SelectTrigger className={errors.currency ? 'border-red-500' : ''}>
                    <SelectValue placeholder='Chọn tiền tệ' />
                  </SelectTrigger>
                  <SelectContent>
                    {CURRENCIES.map((currency) => (
                      <SelectItem key={currency.value} value={currency.value}>
                        {currency.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.currency && <p className='text-sm text-red-500'>{errors.currency}</p>}
              </div>

              {/* Initial Balance */}
              <div className='space-y-2'>
                <Label htmlFor='balance'>Số dư ban đầu</Label>
                <Input
                  id='balance'
                  type='number'
                  value={formData.balance}
                  onChange={(e) => updateFormData('balance', Number(e.target.value))}
                  placeholder='0'
                  className={errors.balance ? 'border-red-500' : ''}
                />
                {errors.balance && <p className='text-sm text-red-500'>{errors.balance}</p>}
              </div>
            </div>

            {/* Description */}
            <div className='space-y-2'>
              <Label htmlFor='description'>Mô tả (tùy chọn)</Label>
              <Textarea id='description' value={formData.description} onChange={(e) => updateFormData('description', e.target.value)} placeholder='Mô tả về ví này...' rows={3} />
            </div>
          </div>

          {/* Customization */}
          <div className='space-y-4'>
            <h3 className='text-lg font-semibold'>Tùy chỉnh giao diện</h3>

            {/* Color Selection */}
            <div className='space-y-2'>
              <Label>Màu sắc</Label>
              <div className='flex flex-wrap gap-3'>
                {WALLET_COLORS.map((color) => (
                  <button
                    key={color}
                    type='button'
                    onClick={() => updateFormData('color', color)}
                    className={`h-8 w-8 rounded-full border-2 transition-all ${formData.color === color ? 'border-gray-900 ring-2 ring-gray-300' : 'border-gray-200 hover:border-gray-400'}`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            {/* Icon Selection */}
            <div className='space-y-2'>
              <Label>Biểu tượng</Label>
              <div className='flex flex-wrap gap-2'>
                {DEFAULT_WALLET_ICONS.map((icon) => (
                  <button
                    key={icon}
                    type='button'
                    onClick={() => updateFormData('icon', icon)}
                    className={`rounded-md border px-3 py-2 text-sm transition-all ${formData.icon === icon ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-200 hover:border-gray-400'}`}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>

            {/* Preview */}
            <div className='space-y-2'>
              <Label>Xem trước</Label>
              <div className='flex items-center gap-3 rounded-lg border bg-gray-50 p-4'>
                <div className='flex h-10 w-10 items-center justify-center rounded-full font-semibold text-white' style={{ backgroundColor: formData.color }}>
                  {formData.name ? formData.name.charAt(0).toUpperCase() : 'V'}
                </div>
                <div>
                  <p className='font-medium'>{formData.name || 'Tên ví'}</p>
                  <div className='mt-1 flex gap-2'>
                    <Badge variant='secondary' className='text-xs'>
                      {WALLET_TYPES.find((t) => t.value === formData.type)?.label}
                    </Badge>
                    <Badge variant='outline' className='text-xs'>
                      {formData.currency}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button type='button' variant='outline' onClick={() => onOpenChange(false)}>
              Hủy
            </Button>
            <Button type='submit'>{isEdit ? 'Cập nhật' : 'Thêm ví'}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
