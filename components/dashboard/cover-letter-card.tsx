'use client'

import { CoverLetter } from '@/lib/types/cover-letter'
import { useCoverLetterStore } from '@/lib/store/cover-letter-store-backend'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { BookOpen, Copy, Trash2 } from 'lucide-react'
import Link from 'next/link'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface CoverLetterCardProps {
  letter: CoverLetter
}

export function CoverLetterCard({ letter }: CoverLetterCardProps) {
  const duplicateLetter = useCoverLetterStore((state) => state.duplicateCoverLetter)
  const deleteLetter = useCoverLetterStore((state) => state.deleteCoverLetter)

  const handleDuplicate = () => {
    duplicateLetter(letter.id)
  }

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this cover letter?')) {
      try {
        const success = await deleteLetter(letter.id)
        if (!success) {
          alert('Failed to delete cover letter. Please try again.')
        }
      } catch (error) {
        console.error('Delete error:', error)
        alert('An error occurred while deleting the cover letter.')
      }
    }
  }

  const lastModified = new Date(letter.updatedAt).toLocaleDateString()

  return (
    <Card className="glass-card p-4 sm:p-6 border border-border/50 group overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
      <div className="flex items-start justify-between mb-3 sm:mb-4">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
          <div className="p-1.5 sm:p-2 bg-secondary/10 rounded-lg shrink-0">
            <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-secondary" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-base sm:text-lg line-clamp-1">{letter.title}</h3>
            <p className="text-xs sm:text-sm text-muted-foreground">Modified {lastModified}</p>
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="shrink-0">
              ⋮
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={handleDuplicate} className="gap-2">
              <Copy className="w-4 h-4" />
              Duplicate
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleDelete} className="gap-2 text-destructive">
              <Trash2 className="w-4 h-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Cover Letter Info */}
      <div className="mb-3 sm:mb-4 space-y-1 text-xs sm:text-sm">
        <p className="text-muted-foreground">Company: {letter.recipientInfo?.companyName || 'Not specified'}</p>
        <p className="text-muted-foreground">Contact: {letter.recipientInfo?.contactPerson || 'Not specified'}</p>
        <p className="text-muted-foreground capitalize">Format: {letter.format}</p>
      </div>

      {/* Actions */}
      <Link href={`/dashboard/cover-letter/${letter.id}`} className="block w-full">
        <Button className="w-full text-sm sm:text-base">Edit Letter</Button>
      </Link>
    </Card>
  )
}
