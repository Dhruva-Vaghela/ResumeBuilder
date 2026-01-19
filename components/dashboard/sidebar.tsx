'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FileText, BookOpen, BarChart3, Settings, Home, User, LogOut, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useAuth } from '@/lib/contexts/auth-context'
import { useState } from 'react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet'

const navItems = [
  { icon: Home, label: 'Dashboard', href: '/dashboard' },
  { icon: FileText, label: 'Resumes', href: '/dashboard#resumes' },
  { icon: BookOpen, label: 'Cover Letters', href: '/dashboard#letters' },
  { icon: BarChart3, label: 'ATS Score', href: '/dashboard/ats-tool' },
]

export function Sidebar() {
  const pathname = usePathname()
  const { user, signOut } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const getInitials = (email: string) => {
    return email
      .split('@')[0]
      .split('.')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const handleSignOut = async () => {
    await signOut()
  }

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false) // Close mobile menu on navigation
    if (href.includes('#')) {
      const [path, hash] = href.split('#')
      if (pathname === path) {
        // If we're already on the page, just scroll to the section
        const element = document.getElementById(hash)
        if (element) {
          element.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
          })
        }
      }
      // If we're not on the page, the Link will navigate and the browser will handle the hash
    }
  }

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className="p-4 sm:p-6 border-b border-border">
        <Link href="/" className="flex items-center gap-2 font-bold text-base sm:text-lg">
          <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
          <span>ResumeForge</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 sm:p-4 space-y-1 sm:space-y-2">
        {navItems.map((item) => (
          <Link 
            key={item.href} 
            href={item.href}
            onClick={() => handleNavClick(item.href)}
          >
            <Button
              variant={pathname === item.href ? 'default' : 'ghost'}
              className={cn('w-full justify-start gap-2 sm:gap-3 text-sm sm:text-base h-10 sm:h-auto')}
            >
              <item.icon className="w-4 h-4 sm:w-5 sm:h-5" />
              {item.label}
            </Button>
          </Link>
        ))}
      </nav>

      {/* User Menu */}
      <div className="p-3 sm:p-4 border-t border-border">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="w-full justify-start gap-2 sm:gap-3 h-auto p-2 sm:p-3">
              <Avatar className="w-6 h-6 sm:w-8 sm:h-8">
                <AvatarImage src={user?.user_metadata?.avatar_url} alt={user?.email} />
                <AvatarFallback className="text-xs">
                  {user?.email ? getInitials(user.email) : 'U'}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col items-start text-xs sm:text-sm min-w-0 flex-1">
                <span className="font-medium truncate max-w-[100px] sm:max-w-[120px]">
                  {user?.user_metadata?.full_name || user?.email?.split('@')[0]}
                </span>
                <span className="text-muted-foreground text-xs truncate max-w-[100px] sm:max-w-[120px]">
                  {user?.email}
                </span>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem asChild>
              <Link href="/dashboard/profile" className="flex items-center">
                <User className="w-4 h-4 mr-2" />
                Profile Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/dashboard/settings" className="flex items-center">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleSignOut} className="text-red-600">
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex w-64 bg-card border-r border-border flex-col">
        <SidebarContent />
      </div>

      {/* Mobile Header with Menu Button */}
      <div className="lg:hidden flex items-center justify-between p-4 bg-card border-b border-border">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <FileText className="w-6 h-6 text-primary" />
          <span>ResumeForge</span>
        </Link>
        
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="sm">
              <Menu className="w-5 h-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0">
            <div className="flex flex-col h-full">
              <SidebarContent />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  )
}
