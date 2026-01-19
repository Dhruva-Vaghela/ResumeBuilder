'use client'

import { useResumeStore } from '@/lib/store/resume-store-backend'
import { extractKeywordsFromJD } from '@/lib/utils/ats-calculator'
import { Card } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { useState } from 'react'
import { CheckCircle2, AlertCircle } from 'lucide-react'

export function JDMatcherSection() {
  const resume = useResumeStore((state) => state.currentResume)
  const [jobDescription, setJobDescription] = useState('')
  const [analysis, setAnalysis] = useState<ReturnType<typeof extractKeywordsFromJD> | null>(null)

  if (!resume) return null

  const handleAnalyze = () => {
    if (jobDescription.trim()) {
      const result = extractKeywordsFromJD(jobDescription)
      setAnalysis(result)
    }
  }

  const allResumeText = `
    ${resume.personalInfo?.fullName || ''}
    ${resume.professionalSummary || ''}
    ${(resume.experience || []).map((e) => `${e.company} ${e.position} ${(e.bullets || []).join(' ')}`).join(' ')}
    ${(resume.education || []).map((e) => `${e.school} ${e.degree} ${e.field}`).join(' ')}
    ${(resume.skills || []).join(' ')}
  `.toLowerCase()

  const resumeLower = allResumeText.toLowerCase()

  const matchedTechnical = analysis?.technical.filter((skill) => resumeLower.includes(skill.toLowerCase())) || []
  const missingTechnical = analysis?.technical.filter((skill) => !resumeLower.includes(skill.toLowerCase())) || []
  const matchedSoft = analysis?.soft.filter((skill) => resumeLower.includes(skill.toLowerCase())) || []
  const missingSoft = analysis?.soft.filter((skill) => !resumeLower.includes(skill.toLowerCase())) || []

  const matchPercentage = analysis
    ? Math.round((matchedTechnical.length + matchedSoft.length) / (analysis.technical.length + analysis.soft.length) * 100) || 0
    : 0

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="space-y-4">
          <div>
            <Label htmlFor="jd">Paste Job Description</Label>
            <Textarea
              id="jd"
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the complete job description here. We'll extract key skills and keywords, then compare with your resume."
              rows={8}
            />
          </div>

          <button
            onClick={handleAnalyze}
            disabled={!jobDescription.trim()}
            className="px-6 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Analyze Job Description
          </button>
        </div>
      </Card>

      {analysis && (
        <>
          {/* Match Score */}
          <Card className={`p-6 ${matchPercentage >= 75 ? 'bg-green-50 border-green-200' : matchPercentage >= 50 ? 'bg-yellow-50 border-yellow-200' : 'bg-red-50 border-red-200'}`}>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-lg mb-2">Skills Match Score</h3>
                <p className="text-sm text-muted-foreground">
                  {matchPercentage >= 75
                    ? 'Excellent match! Your resume covers most required skills.'
                    : matchPercentage >= 50
                      ? 'Good match. Consider adding missing keywords to improve match.'
                      : 'Your resume needs more relevant keywords. Add missing skills below.'}
                </p>
              </div>
              <div className="text-5xl font-bold">{matchPercentage}%</div>
            </div>
          </Card>

          {/* Technical Skills */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                Matched Technical Skills ({matchedTechnical.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {matchedTechnical.length > 0 ? (
                  matchedTechnical.map((skill) => (
                    <Badge key={skill} variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      {skill}
                    </Badge>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">No technical skills matched</p>
                )}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-red-600" />
                Missing Technical Skills ({missingTechnical.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {missingTechnical.length > 0 ? (
                  missingTechnical.map((skill) => (
                    <Badge key={skill} variant="outline" className="bg-red-50 text-red-700 border-red-200">
                      {skill}
                    </Badge>
                  ))
                ) : (
                  <p className="text-sm text-green-600 font-semibold">✓ All technical skills covered!</p>
                )}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                Matched Soft Skills ({matchedSoft.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {matchedSoft.length > 0 ? (
                  matchedSoft.map((skill) => (
                    <Badge key={skill} variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      {skill}
                    </Badge>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">No soft skills matched</p>
                )}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-red-600" />
                Missing Soft Skills ({missingSoft.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {missingSoft.length > 0 ? (
                  missingSoft.map((skill) => (
                    <Badge key={skill} variant="outline" className="bg-red-50 text-red-700 border-red-200">
                      {skill}
                    </Badge>
                  ))
                ) : (
                  <p className="text-sm text-green-600 font-semibold">✓ All soft skills covered!</p>
                )}
              </div>
            </Card>
          </div>

          {/* Recommendations */}
          {missingTechnical.length > 0 || missingSoft.length > 0 ? (
            <Card className="p-6 bg-blue-50 border-blue-200">
              <h3 className="font-semibold mb-4 text-blue-900">Recommendations</h3>
              <ul className="space-y-2 text-sm text-blue-900">
                {missingTechnical.length > 0 && (
                  <li>
                    • Add missing technical skills to your Skills section:{' '}
                    <span className="font-semibold">{missingTechnical.slice(0, 3).join(', ')}</span>
                    {missingTechnical.length > 3 && ` and ${missingTechnical.length - 3} more`}
                  </li>
                )}
                {missingSoft.length > 0 && (
                  <li>
                    • Highlight soft skills in your professional summary or experience bullets:{' '}
                    <span className="font-semibold">{missingSoft.slice(0, 3).join(', ')}</span>
                    {missingSoft.length > 3 && ` and ${missingSoft.length - 3} more`}
                  </li>
                )}
              </ul>
            </Card>
          ) : null}
        </>
      )}
    </div>
  )
}
