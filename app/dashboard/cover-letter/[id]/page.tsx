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
    <div className="flex flex-col h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border p-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" size="sm" className="gap-2">
              <ChevronLeft className="w-4 h-4" />
              Back
            </Button>
          </Link>
          <h1 className="text-2xl font-bold">{currentLetter.title}</h1>
        </div>
        <Button className="gap-2">
          <Download className="w-4 h-4" />
          Export PDF
        </Button>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden flex gap-6 p-6">
        {/* Editor - Left Side */}
        <div className="flex-1 overflow-auto">
          <CoverLetterEditor />
        </div>

        {/* Preview - Right Side */}
        <div className="w-96 bg-white rounded-lg border border-border overflow-auto shadow-sm">
          <CoverLetterPreview />
        </div>
      </div>
    </div>
  )
}
