'use client'

import { useParams } from 'next/navigation'
import { useResumeStore } from '@/lib/store/resume-store-backend'
import { useState, useEffect } from 'react'
import { ResumeEditor } from '@/components/resume/resume-editor'
import { ResumePreview } from '@/components/resume/resume-preview'
import { ResumeTabs } from '@/components/resume/resume-tabs'
import { Button } from '@/components/ui/button'
import { ChevronLeft, Download, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { Alert, AlertDescription } from '@/components/ui/alert'

export default function ResumeEditorPage() {
  const params = useParams()
  const id = params.id as string
  
  const { 
    currentResume, 
    isLoading, 
    error, 
    fetchResume,
    setCurrentResume 
  } = useResumeStore()
  
  const [mounted, setMounted] = useState(false)
  const [fetchAttempted, setFetchAttempted] = useState(false)

  useEffect(() => {
    console.log('🔍 ResumeEditor useEffect triggered', { id, mounted, currentResume, isLoading, error })
    setMounted(true)
  }, [id, currentResume, isLoading, error])

  useEffect(() => {
    if (mounted && id && !fetchAttempted) {
      console.log('📡 Fetching resume with ID:', id)
      setFetchAttempted(true)
      
      // First try to set from existing resumes
      setCurrentResume(id)
      
      // Then fetch from API to ensure we have latest data
      fetchResume(id).then((resume) => {
        console.log('✅ Resume fetched:', resume)
      }).catch((err) => {
        console.error('❌ Failed to fetch resume:', err)
      })
    }
  }, [mounted, id, fetchAttempted, fetchResume, setCurrentResume])

  // Debug logging
  useEffect(() => {
    console.log('🔄 State update:', {
      mounted,
      id,
      currentResumeId: currentResume?.id,
      isLoading,
      error,
      hasCurrentResume: !!currentResume
    })
  }, [mounted, id, currentResume, isLoading, error])

  // Loading state
  if (!mounted) {
    console.log('⏳ Component not mounted yet')
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Initializing...</p>
        </div>
      </div>
    )
  }

  // Loading state while fetching
  if (isLoading) {
    console.log('⏳ Loading resume from API')
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading resume...</p>
          <p className="text-xs text-muted-foreground mt-2">Resume ID: {id}</p>
        </div>
      </div>
    )
  }

  // Error state
  if (error) {
    console.error('❌ Resume loading error:', error)
    return (
      <div className="w-full h-full flex items-center justify-center p-8">
        <div className="max-w-md w-full">
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <strong>Failed to load resume</strong>
              <br />
              {error}
              <br />
              <Button 
                variant="outline" 
                size="sm" 
                className="mt-2"
                onClick={() => {
                  setFetchAttempted(false)
                  fetchResume(id)
                }}
              >
                Try Again
              </Button>
            </AlertDescription>
          </Alert>
        </div>
      </div>
    )
  }

  // No resume found
  if (!currentResume) {
    console.log('❌ No current resume found')
    return (
      <div className="w-full h-full flex items-center justify-center p-8">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Resume Not Found</h2>
          <p className="text-muted-foreground mb-4">
            The resume with ID "{id}" could not be found.
          </p>
          <Link href="/dashboard">
            <Button>
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  // Wrong resume loaded
  if (currentResume.id !== id) {
    console.log('⚠️ Wrong resume loaded', { expected: id, actual: currentResume.id })
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading correct resume...</p>
        </div>
      </div>
    )
  }

  console.log('✅ Rendering resume editor for:', currentResume.title)

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-background via-blue-50 to-purple-50 dark:from-background dark:via-blue-950 dark:to-purple-950">
      {/* Header */}
      <div className="border-b border-border/50 backdrop-blur-sm p-4 flex justify-between items-center bg-background/80">
        <div className="flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" size="sm" className="gap-2 rounded-lg">
              <ChevronLeft className="w-4 h-4" />
              Back
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold">{currentResume.title}</h1>
            <p className="text-xs text-muted-foreground">
              Last updated: {new Date(currentResume.updatedAt).toLocaleString()}
            </p>
          </div>
        </div>
        <button className="gradient-btn inline-flex items-center gap-2">
          <Download className="w-4 h-4" />
          Export PDF
        </button>
      </div>

      {/* Main Content - Split Screen */}
      <div className="flex-1 overflow-hidden flex gap-6 p-6">
        {/* Editor - Left Side */}
        <div className="flex-1 overflow-auto glass-card p-6 rounded-2xl">
          <div className="max-w-2xl">
            <div className="mb-6">
              <h2 className="text-lg font-bold mb-1">Build Your Resume</h2>
              <p className="text-sm text-muted-foreground">Complete each section to improve your ATS score</p>
            </div>
            <ResumeTabs />
          </div>
        </div>

        {/* Preview - Right Side */}
        <div className="w-[420px] flex flex-col gap-4">
          {/* Live Preview Card */}
          <div className="flex-1 glass-card rounded-2xl overflow-hidden flex flex-col border border-border/50 shadow-2xl">
            <div className="bg-gradient-to-r from-primary to-secondary text-white px-6 py-4 flex items-center justify-between">
              <div>
                <h3 className="font-bold">Live Preview</h3>
                <p className="text-xs opacity-90">Updates as you type</p>
              </div>
              <div className="text-3xl font-bold">{currentResume.atsScore || 0}</div>
            </div>
            <div className="flex-1 overflow-auto bg-white dark:bg-card p-4">
              <ResumePreview resume={currentResume} />
            </div>
          </div>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="glass-card p-4 rounded-xl text-center">
              <div className="text-2xl font-bold text-primary">{currentResume.skills?.length || 0}</div>
              <p className="text-xs text-muted-foreground mt-1">Skills</p>
            </div>
            <div className="glass-card p-4 rounded-xl text-center">
              <div className="text-2xl font-bold text-secondary">{currentResume.experience?.length || 0}</div>
              <p className="text-xs text-muted-foreground mt-1">Jobs</p>
            </div>
            <div className="glass-card p-4 rounded-xl text-center">
              <div className="text-2xl font-bold text-accent">{currentResume.education?.length || 0}</div>
              <p className="text-xs text-muted-foreground mt-1">Education</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
