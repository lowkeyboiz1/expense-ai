'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { CalendarIcon, Plus } from 'lucide-react'
import { format } from 'date-fns'
import { vi } from 'date-fns/locale'
import { CATEGORY_CONFIGS, Transaction, TransactionCategory } from '@/types/transaction'

interface TransactionFormProps {
  onSubmit: (transaction: Omit<Transaction, 'id'>) => void
  initialData?: Transaction
  trigger?: React.ReactNode
}

export function TransactionForm({ onSubmit, initialData, trigger }: TransactionFormProps) {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    type: initialData?.type || ('expense' as 'income' | 'expense'),
    category: initialData?.category || ('' as TransactionCategory),
    amount: initialData?.amount || 0,
    note: initialData?.note || '',
    date: initialData?.date ? new Date(initialData.date) : new Date()
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.category) {
      newErrors.category = 'Vui lòng chọn danh mục'
    }

    if (formData.amount <= 0) {
      newErrors.amount = 'Số tiền phải lớn hơn 0'
    }

    if (!formData.note.trim()) {
      newErrors.note = 'Vui lòng nhập ghi chú'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    const transaction: Omit<Transaction, 'id'> = {
      type: formData.type,
      category: formData.category,
      amount: formData.amount,
      note: formData.note,
      date: formData.date.toISOString().split('T')[0] // Convert to YYYY-MM-DD format
    }

    onSubmit(transaction)
    setOpen(false)

    // Reset form
    setFormData({
      type: 'expense',
      category: '' as TransactionCategory,
      amount: 0,
      note: '',
      date: new Date()
    })
    setErrors({})
  }

  const formatCurrency = (value: string) => {
    const numericValue = value.replace(/[^\d]/g, '')
    return numericValue ? new Intl.NumberFormat('vi-VN').format(parseInt(numericValue)) : ''
  }

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/[^\d]/g, '')
    const numericValue = rawValue ? parseInt(rawValue) : 0
    setFormData((prev) => ({ ...prev, amount: numericValue }))
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button className='flex items-center space-x-2'>
            <Plus className='h-4 w-4' />
            <span>Thêm giao dịch</span>
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className='sm:max-w-[500px]'>
        <DialogHeader>
          <DialogTitle>{initialData ? 'Chỉnh sửa giao dịch' : 'Thêm giao dịch mới'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className='space-y-6'>
          {/* Transaction Type */}
          <div className='space-y-2'>
            <Label>Loại giao dịch</Label>
            <Select value={formData.type} onValueChange={(value: 'income' | 'expense') => setFormData((prev) => ({ ...prev, type: value }))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='income'>💰 Thu nhập</SelectItem>
                <SelectItem value='expense'>💸 Chi tiêu</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Category */}
          <div className='space-y-2'>
            <Label>Danh mục</Label>
            <Select value={formData.category} onValueChange={(value: TransactionCategory) => setFormData((prev) => ({ ...prev, category: value }))}>
              <SelectTrigger>
                <SelectValue placeholder='Chọn danh mục' />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(CATEGORY_CONFIGS).map(([key, config]) => (
                  <SelectItem key={key} value={key}>
                    <div className='flex items-center space-x-2'>
                      <span>{config.icon}</span>
                      <span>{config.name}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.category && <p className='text-sm text-red-600'>{errors.category}</p>}
          </div>

          {/* Amount */}
          <div className='space-y-2'>
            <Label>Số tiền (VNĐ)</Label>
            <Input type='text' value={formData.amount ? formatCurrency(formData.amount.toString()) : ''} onChange={handleAmountChange} placeholder='Nhập số tiền' className='text-right' />
            {errors.amount && <p className='text-sm text-red-600'>{errors.amount}</p>}
          </div>

          {/* Note */}
          <div className='space-y-2'>
            <Label>Ghi chú</Label>
            <Textarea value={formData.note} onChange={(e) => setFormData((prev) => ({ ...prev, note: e.target.value }))} placeholder='Nhập ghi chú cho giao dịch...' rows={3} />
            {errors.note && <p className='text-sm text-red-600'>{errors.note}</p>}
          </div>

          {/* Date */}
          <div className='space-y-2'>
            <Label>Ngày</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant='outline' className='w-full justify-start text-left font-normal'>
                  <CalendarIcon className='mr-2 h-4 w-4' />
                  {formData.date ? format(formData.date, 'dd/MM/yyyy', { locale: vi }) : <span>Chọn ngày</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className='w-auto p-0' align='start'>
                <Calendar mode='single' selected={formData.date} onSelect={(date) => date && setFormData((prev) => ({ ...prev, date }))} initialFocus locale={vi} />
              </PopoverContent>
            </Popover>
          </div>

          {/* Actions */}
          <div className='flex justify-end space-x-3 pt-4'>
            <Button type='button' variant='outline' onClick={() => setOpen(false)}>
              Hủy
            </Button>
            <Button type='submit'>{initialData ? 'Cập nhật' : 'Thêm giao dịch'}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
