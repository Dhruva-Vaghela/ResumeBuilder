'use client'

import * as React from 'react'
import { CalendarIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface MonthYearPickerProps {
  value?: string // Format: "YYYY-MM"
  onChange: (value: string) => void
  placeholder?: string
  disabled?: boolean
  className?: string
}

export function MonthYearPicker({
  value,
  onChange,
  placeholder = 'Select month/year',
  disabled = false,
  className
}: MonthYearPickerProps) {
  const [month, setMonth] = React.useState('')
  const [year, setYear] = React.useState('')

  // Parse existing value
  React.useEffect(() => {
    if (value) {
      const [yearPart, monthPart] = value.split('-')
      setYear(yearPart || '')
      setMonth(monthPart || '')
    }
  }, [value])

  // Update parent when month or year changes
  React.useEffect(() => {
    if (month && year) {
      onChange(`${year}-${month}`)
    }
  }, [month, year, onChange])

  const months = [
    { value: '01', label: 'January' },
    { value: '02', label: 'February' },
    { value: '03', label: 'March' },
    { value: '04', label: 'April' },
    { value: '05', label: 'May' },
    { value: '06', label: 'June' },
    { value: '07', label: 'July' },
    { value: '08', label: 'August' },
    { value: '09', label: 'September' },
    { value: '10', label: 'October' },
    { value: '11', label: 'November' },
    { value: '12', label: 'December' },
  ]

  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: 50 }, (_, i) => currentYear - i + 10)

  return (
    <div className={cn('flex gap-2', className)}>
      <Select value={month} onValueChange={setMonth} disabled={disabled}>
        <SelectTrigger className="flex-1">
          <SelectValue placeholder="Month" />
        </SelectTrigger>
        <SelectContent>
          {months.map((m) => (
            <SelectItem key={m.value} value={m.value}>
              {m.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      
      <Select value={year} onValueChange={setYear} disabled={disabled}>
        <SelectTrigger className="flex-1">
          <SelectValue placeholder="Year" />
        </SelectTrigger>
        <SelectContent>
          {years.map((y) => (
            <SelectItem key={y} value={y.toString()}>
              {y}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}