'use client'

import { useResumeStore } from '@/lib/store/resume-store-backend'
import { Card } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { useState, useEffect } from 'react'

export function SummaryForm() {
  const resume = useResumeStore((state) => state.currentResume)
  const updateSummary = useResumeStore((state) => state.updateProfessionalSummary)

  // Local state for immediate UI updates
  const [localSummary, setLocalSummary] = useState('')

  // Update local state when resume changes
  useEffect(() => {
    if (resume?.professionalSummary !== undefined) {
      setLocalSummary(resume.professionalSummary || '')
    }
  }, [resume?.professionalSummary])

  if (!resume) return null

  const handleChange = (value: string) => {
    console.log('🔄 Updating professional summary:', value.length, 'characters')
    
    // Update local state immediately for responsive UI
    setLocalSummary(value)
    
    // Update backend (async)
    updateSummary(value).catch(error => {
      console.error('❌ Failed to update summary:', error)
      // Revert local state on error
      setLocalSummary(resume.professionalSummary || '')
      alert('Failed to update professional summary. Please try again.')
    })
  }

  const wordCount = localSummary.split(/\s+/).filter(Boolean).length

  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div>
          <div className="flex justify-between items-center mb-2">
            <Label htmlFor="summary">Professional Summary</Label>
            <span className="text-sm text-muted-foreground">{wordCount} words</span>
          </div>
          <Textarea
            id="summary"
            value={localSummary}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="Write a brief professional summary highlighting your key skills and achievements. Aim for 30-50 words."
            rows={6}
          />
        </div>

        <div className="p-4 bg-blue-50 rounded-lg text-sm text-blue-900">
          <p className="font-semibold mb-2">💡 Tips for a Strong Summary:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Focus on achievements and impact, not just responsibilities</li>
            <li>Include relevant keywords from your target job descriptions</li>
            <li>Keep it concise (30-50 words is ideal)</li>
            <li>Use action verbs to start sentences</li>
          </ul>
        </div>
      </div>
    </Card>
  )
}
