'use client'

import { Sidebar } from '@/components/dashboard/sidebar'
import { useAuth } from '@/lib/contexts/auth-context'
import { ReactNode } from 'react'
import { redirect } from 'next/navigation'

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    )
  }

  if (!user) {
    redirect('/login')
  }

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  )
}
