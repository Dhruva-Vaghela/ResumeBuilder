'use client'

import { Resume } from '@/lib/types/resume'
import { useResumeStore } from '@/lib/store/resume-store-backend'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FileText, Copy, Trash2 } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface ResumeCardProps {
  resume: Resume
}

export function ResumeCard({ resume }: ResumeCardProps) {
  const duplicateResume = useResumeStore((state) => state.duplicateResume)
  const deleteResume = useResumeStore((state) => state.deleteResume)
  const [copied, setCopied] = useState(false)

  const handleDuplicate = () => {
    duplicateResume(resume.id)
  }

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this resume?')) {
      try {
        const success = await deleteResume(resume.id)
        if (!success) {
          alert('Failed to delete resume. Please try again.')
        }
      } catch (error) {
        console.error('Delete error:', error)
        alert('An error occurred while deleting the resume.')
      }
    }
  }

  const lastModified = new Date(resume.updatedAt).toLocaleDateString()

  return (
    <Card className="glass-card p-4 sm:p-6 border border-border/50 group overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
      <div className="flex items-start justify-between mb-3 sm:mb-4">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
          <div className="p-1.5 sm:p-2 bg-primary/10 rounded-lg shrink-0">
            <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-base sm:text-lg line-clamp-1">{resume.title}</h3>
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

      {/* Resume Info */}
      <div className="mb-3 sm:mb-4 space-y-1 text-xs sm:text-sm">
        <p className="text-muted-foreground">
          {resume.experience?.length || 0} experience{(resume.experience?.length || 0) !== 1 ? 's' : ''}
        </p>
        <p className="text-muted-foreground">
          {resume.skills?.length || 0} skill{(resume.skills?.length || 0) !== 1 ? 's' : ''}
        </p>
        {resume.atsScore && resume.atsScore > 0 && (
          <div className="flex items-center gap-2">
            <div className="w-full bg-secondary rounded-full h-1.5 sm:h-2">
              <div
                className="bg-primary h-1.5 sm:h-2 rounded-full transition-all"
                style={{ width: `${resume.atsScore}%` }}
              />
            </div>
            <span className="text-xs font-semibold text-primary whitespace-nowrap">{resume.atsScore}</span>
          </div>
        )}
      </div>

      {/* Actions */}
      <Link href={`/dashboard/resume/${resume.id}`} className="block w-full">
        <Button className="w-full text-sm sm:text-base">Edit Resume</Button>
      </Link>
    </Card>
  )
}
