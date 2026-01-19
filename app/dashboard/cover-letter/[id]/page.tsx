'use client'

import { useParams } from 'next/navigation'
import { useCoverLetterStore } from '@/lib/store/cover-letter-store'
import { useState, useEffect } from 'react'
import { CoverLetterEditor } from '@/components/cover-letter/cover-letter-editor'
import { CoverLetterPreview } from '@/components/cover-letter/cover-letter-preview'
import { Button } from '@/components/ui/button'
import { ChevronLeft, Download } from 'lucide-react'
import Link from 'next/link'

export default function CoverLetterEditorPage() {
  const params = useParams()
  const id = params.id as string
  const currentLetter = useCoverLetterStore((state) => state.currentLetter)
  const setCurrentLetter = useCoverLetterStore((state) => state.setCurrentCoverLetter)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setCurrentLetter(id)
  }, [id, setCurrentLetter])

  if (!mounted || !currentLetter) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading cover letter...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-background via-blue-50 to-purple-50 dark:from-background dark:via-blue-950 dark:to-purple-950">
      {/* Header */}
      <div className="border-b border-border/50 backdrop-blur-sm p-3 sm:p-4 flex flex-col sm:flex-row gap-3 sm:gap-0 justify-between items-start sm:items-center bg-background/80">
        <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
          <Link href="/dashboard">
            <Button variant="ghost" size="sm" className="gap-2 rounded-lg shrink-0">
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back</span>
            </Button>
          </Link>
          <div className="min-w-0 flex-1">
            <h1 className="text-lg sm:text-2xl font-bold truncate">{currentLetter.title}</h1>
            <p className="text-xs text-muted-foreground hidden sm:block">
              Last updated: {new Date(currentLetter.updatedAt).toLocaleString()}
            </p>
          </div>
        </div>
        <button className="gradient-btn inline-flex items-center gap-2 text-sm shrink-0">
          <Download className="w-4 h-4" />
          <span className="hidden sm:inline">Export PDF</span>
          <span className="sm:hidden">Export</span>
        </button>
      </div>

      {/* Main Content - Responsive Layout */}
      <div className="flex-1 overflow-hidden">
        {/* Desktop: Side by side */}
        <div className="hidden lg:flex gap-6 p-6 h-full">
          {/* Editor - Left Side */}
          <div className="flex-1 overflow-auto glass-card p-6 rounded-2xl">
            <div className="max-w-2xl">
              <div className="mb-6">
                <h2 className="text-lg font-bold mb-1">Write Your Cover Letter</h2>
                <p className="text-sm text-muted-foreground">Craft a compelling cover letter to complement your resume</p>
              </div>
              <CoverLetterEditor />
            </div>
          </div>

          {/* Preview - Right Side */}
          <div className="w-[420px] flex flex-col">
            <div className="flex-1 glass-card rounded-2xl overflow-hidden flex flex-col border border-border/50 shadow-2xl">
              <div className="bg-gradient-to-r from-secondary to-purple-600 text-white px-6 py-4">
                <h3 className="font-bold">Live Preview</h3>
                <p className="text-xs opacity-90">Updates as you type</p>
              </div>
              <div className="flex-1 overflow-auto bg-white dark:bg-card p-4">
                <CoverLetterPreview />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet: Stacked */}
        <div className="lg:hidden flex flex-col h-full">
          {/* Editor Section */}
          <div className="flex-1 overflow-auto p-3 sm:p-6">
            <div className="max-w-4xl mx-auto">
              <div className="mb-4 sm:mb-6">
                <h2 className="text-lg font-bold mb-1">Write Your Cover Letter</h2>
                <p className="text-sm text-muted-foreground">Craft a compelling cover letter to complement your resume</p>
              </div>
              <CoverLetterEditor />
            </div>
          </div>

          {/* Mobile Preview Section */}
          <div className="border-t bg-background/80">
            <div className="p-3 sm:p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-sm">Live Preview</h3>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                  className="text-xs"
                >
                  Back to Editor
                </Button>
              </div>
              <div className="glass-card rounded-xl overflow-hidden border border-border/50 max-h-96 overflow-y-auto">
                <div className="bg-white dark:bg-card p-3 sm:p-4">
                  <CoverLetterPreview />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
