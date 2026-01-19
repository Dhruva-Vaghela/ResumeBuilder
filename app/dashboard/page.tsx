'use client'

import { useState, useEffect } from 'react'
import { useResumeStore } from '@/lib/store/resume-store-backend'
import { useCoverLetterStore } from '@/lib/store/cover-letter-store-backend'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ResumeCard } from '@/components/dashboard/resume-card'
import { CoverLetterCard } from '@/components/dashboard/cover-letter-card'
import { NewResumeDialog } from '@/components/dashboard/new-resume-dialog'
import { NewCoverLetterDialog } from '@/components/dashboard/new-cover-letter-dialog'
import { FileText, BookOpen, Plus, Sparkles, Zap } from 'lucide-react'

export default function DashboardPage() {
  const [showNewResume, setShowNewResume] = useState(false)
  const [showNewLetter, setShowNewLetter] = useState(false)
  
  const { 
    resumes, 
    isLoading: resumesLoading, 
    fetchResumes 
  } = useResumeStore()
  
  const { 
    coverLetters, 
    isLoading: lettersLoading, 
    fetchCoverLetters 
  } = useCoverLetterStore()

  useEffect(() => {
    fetchResumes()
    fetchCoverLetters()
  }, [fetchResumes, fetchCoverLetters])

  const isLoading = resumesLoading || lettersLoading

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-blue-50 to-purple-50 dark:from-background dark:via-blue-950 dark:to-purple-950">
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl">
          {/* Header */}
          <div className="mb-8 sm:mb-12">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2 gradient-text">Your Documents</h1>
                <p className="text-sm sm:text-base lg:text-lg text-muted-foreground">Create, edit, and optimize your resumes and cover letters</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <button 
                  onClick={() => setShowNewResume(true)}
                  className="gradient-btn inline-flex items-center justify-center gap-2 text-sm sm:text-base"
                  disabled={isLoading}
                >
                  <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="sm:inline">New Resume</span>
                </button>
                <button 
                  onClick={() => setShowNewLetter(true)}
                  className="gradient-btn inline-flex items-center justify-center gap-2 text-sm sm:text-base"
                  style={{ background: 'linear-gradient(90deg, #7C3AED, #EC4899)' }}
                  disabled={isLoading}
                >
                  <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="sm:inline">New Letter</span>
                </button>
              </div>
            </div>
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
            </div>
          )}

          {/* Resume Section */}
          {!isLoading && (
            <div id="resumes" className="mb-12 sm:mb-16">
              <div className="flex items-center gap-3 mb-6 sm:mb-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-primary to-blue-600 p-2 text-white">
                  <FileText className="w-full h-full" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold">Resumes</h2>
              </div>

              {resumes.length === 0 ? (
                <Card className="glass-card p-8 sm:p-12 lg:p-16 text-center border border-border/50">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-blue-600/20 flex items-center justify-center mx-auto mb-4 sm:mb-6">
                    <FileText className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2">No resumes yet</h3>
                  <p className="text-muted-foreground mb-6 sm:mb-8 text-base sm:text-lg max-w-md mx-auto">Create your first resume to get started building your ATS-optimized profile</p>
                  <button 
                    onClick={() => setShowNewResume(true)}
                    className="gradient-btn inline-flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
                    Create Your First Resume
                  </button>
                </Card>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {resumes.map((resume) => (
                    <ResumeCard key={resume.id} resume={resume} />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Cover Letter Section */}
          {!isLoading && (
            <div id="letters">
              <div className="flex items-center gap-3 mb-6 sm:mb-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-secondary to-purple-600 p-2 text-white">
                  <BookOpen className="w-full h-full" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold">Cover Letters</h2>
              </div>

              {coverLetters.length === 0 ? (
                <Card className="glass-card p-8 sm:p-12 lg:p-16 text-center border border-border/50">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-secondary/20 to-purple-600/20 flex items-center justify-center mx-auto mb-4 sm:mb-6">
                    <BookOpen className="w-8 h-8 sm:w-10 sm:h-10 text-secondary" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2">No cover letters yet</h3>
                  <p className="text-muted-foreground mb-6 sm:mb-8 text-base sm:text-lg max-w-md mx-auto">Create your first cover letter to complement your resume for job applications</p>
                  <Button onClick={() => setShowNewLetter(true)} className="gap-2">
                    <Plus className="w-4 h-4" />
                    New Letter
                  </Button>
                </Card>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {coverLetters.map((letter) => (
                    <CoverLetterCard key={letter.id} letter={letter} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Dialogs */}
      <NewResumeDialog open={showNewResume} onOpenChange={setShowNewResume} />
      <NewCoverLetterDialog open={showNewLetter} onOpenChange={setShowNewLetter} />
    </div>
  )
}
