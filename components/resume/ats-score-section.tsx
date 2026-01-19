'use client'

import { useResumeStore } from '@/lib/store/resume-store-backend'
import { calculateATSScore } from '@/lib/utils/ats-calculator'
import { Card } from '@/components/ui/card'
import { useEffect, useState } from 'react'
import { BarChart3, CheckCircle, AlertCircle } from 'lucide-react'

export function ATSScoreSection() {
  const resume = useResumeStore((state) => state.currentResume)
  const updateAtsScore = useResumeStore((state) => state.updateAtsScore)
  const [scoreDetails, setScoreDetails] = useState<ReturnType<typeof calculateATSScore> | null>(null)

  useEffect(() => {
    if (resume && resume.personalInfo) {
      console.log('🧮 Calculating ATS score for resume:', resume.title)
      try {
        const details = calculateATSScore(resume)
        setScoreDetails(details)
        updateAtsScore(details.score)
      } catch (error) {
        console.error('❌ Error calculating ATS score:', error)
        // Set default score if calculation fails
        setScoreDetails({
          score: 0,
          breakdown: {
            personalInfo: { score: 0, items: ['Error calculating personal info score'] },
            summary: { score: 0, items: ['Error calculating summary score'] },
            experience: { score: 0, items: ['Error calculating experience score'] },
            education: { score: 0, items: ['Error calculating education score'] },
            skills: { score: 0, items: ['Error calculating skills score'] }
          },
          suggestions: ['Unable to calculate ATS score. Please ensure all resume sections are properly filled.']
        })
      }
    }
  }, [resume, updateAtsScore])

  if (!resume) {
    return (
      <div className="p-8 text-center">
        <p className="text-muted-foreground">Loading resume data...</p>
      </div>
    )
  }

  if (!scoreDetails) {
    return (
      <div className="p-8 text-center">
        <p className="text-muted-foreground">Calculating ATS score...</p>
      </div>
    )
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-50'
    if (score >= 60) return 'bg-yellow-50'
    return 'bg-red-50'
  }

  return (
    <div className="space-y-6">
      {/* Main Score */}
      <Card className={`p-8 text-center ${getScoreBgColor(scoreDetails.score)}`}>
        <div className="flex items-center justify-center gap-4 mb-4">
          <BarChart3 className={`w-12 h-12 ${getScoreColor(scoreDetails.score)}`} />
          <div className="text-5xl font-bold">{scoreDetails.score}</div>
          <div className="text-right">
            <p className="text-sm font-semibold">ATS Score</p>
            <p className="text-xs text-muted-foreground">out of 100</p>
          </div>
        </div>
        <p className="text-muted-foreground">
          {scoreDetails.score >= 80
            ? 'Excellent! Your resume is well-optimized for ATS systems.'
            : scoreDetails.score >= 60
              ? 'Good! Your resume has decent ATS compatibility. See suggestions below to improve.'
              : 'Your resume needs improvements. Follow the suggestions to boost your ATS score.'}
        </p>
      </Card>

      {/* Breakdown */}
      <div className="grid md:grid-cols-3 gap-4">
        {Object.entries(scoreDetails.breakdown).map(([key, value]) => (
          <Card key={key} className="p-4">
            <div className="flex justify-between items-start mb-3">
              <h4 className="font-semibold capitalize">{key.replace(/([A-Z])/g, ' $1')}</h4>
              <span className="text-sm font-bold text-primary">{value.score}</span>
            </div>
            <div className="space-y-1">
              {value.items.map((item, idx) => (
                <div key={idx} className="text-xs text-muted-foreground flex items-start gap-2">
                  <span className="mt-1">•</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      {/* Suggestions */}
      {scoreDetails.suggestions.length > 0 && (
        <Card className="p-6 bg-blue-50 border-blue-200">
          <div className="flex gap-3 mb-4">
            <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <h3 className="font-semibold text-blue-900">Suggestions to Improve Your ATS Score</h3>
          </div>
          <ul className="space-y-2">
            {scoreDetails.suggestions.map((suggestion, idx) => (
              <li key={idx} className="text-sm text-blue-900 flex items-start gap-3">
                <span className="text-blue-600 mt-1">→</span>
                <span>{suggestion}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {/* Tips */}
      <Card className="p-6 bg-green-50 border-green-200">
        <div className="flex gap-3 mb-4">
          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
          <h3 className="font-semibold text-green-900">ATS Best Practices</h3>
        </div>
        <ul className="space-y-2 text-sm text-green-900">
          <li>✓ Use standard fonts (Arial, Calibri, Times New Roman)</li>
          <li>✓ Keep single column layout - avoid tables and complex formatting</li>
          <li>✓ Use standard section headers (EXPERIENCE, EDUCATION, SKILLS)</li>
          <li>✓ Include relevant keywords from job descriptions</li>
          <li>✓ Use bullet points instead of paragraphs for readability</li>
          <li>✓ Save and submit as PDF to preserve formatting</li>
        </ul>
      </Card>
    </div>
  )
}
