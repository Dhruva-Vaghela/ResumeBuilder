'use client'

import { useState } from 'react'
import { extractKeywordsFromJD } from '@/lib/utils/ats-calculator'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { ChevronLeft, BarChart3 } from 'lucide-react'
import Link from 'next/link'

export default function ATSToolPage() {
  const [jobDescription, setJobDescription] = useState('')
  const [analysis, setAnalysis] = useState<ReturnType<typeof extractKeywordsFromJD> | null>(null)

  const handleAnalyze = () => {
    if (jobDescription.trim()) {
      const result = extractKeywordsFromJD(jobDescription)
      setAnalysis(result)
    }
  }

  return (
    <div className="p-8">
      <div className="max-w-4xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/dashboard">
            <Button variant="ghost" size="sm" className="gap-2">
              <ChevronLeft className="w-4 h-4" />
              Back
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <BarChart3 className="w-8 h-8 text-primary" />
              ATS Analyzer
            </h1>
            <p className="text-muted-foreground">Extract keywords from job descriptions</p>
          </div>
        </div>

        {/* Main Content */}
        <Card className="p-8">
          <div className="space-y-6">
            <div>
              <Label htmlFor="jd" className="text-base font-semibold">
                Paste Job Description
              </Label>
              <p className="text-sm text-muted-foreground mb-2">
                Copy the complete job description from the job posting and paste it below. We'll extract technical and soft skills that you should include in your resume.
              </p>
              <Textarea
                id="jd"
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the job description here..."
                rows={10}
              />
            </div>

            <Button onClick={handleAnalyze} disabled={!jobDescription.trim()} size="lg" className="w-full">
              Analyze Job Description
            </Button>
          </div>
        </Card>

        {/* Results */}
        {analysis && (
          <div className="mt-8 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Technical Skills */}
              <Card className="p-6">
                <h3 className="font-semibold text-lg mb-4">Technical Skills Found</h3>
                {analysis.technical.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {analysis.technical.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-sm">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-sm">No technical skills detected</p>
                )}
              </Card>

              {/* Soft Skills */}
              <Card className="p-6">
                <h3 className="font-semibold text-lg mb-4">Soft Skills Found</h3>
                {analysis.soft.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {analysis.soft.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-sm">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-sm">No soft skills detected</p>
                )}
              </Card>
            </div>

            {/* Tips */}
            <Card className="p-6 bg-blue-50 border-blue-200">
              <h3 className="font-semibold text-lg mb-3 text-blue-900">How to Use These Keywords</h3>
              <ul className="space-y-2 text-sm text-blue-900">
                <li>
                  ✓ <span className="font-semibold">Add to Skills Section:</span> Include the technical skills in your resume's Skills section
                </li>
                <li>
                  ✓ <span className="font-semibold">Highlight in Experience:</span> Use soft skills when describing your responsibilities and achievements
                </li>
                <li>
                  ✓ <span className="font-semibold">Include in Summary:</span> Mention key skills in your professional summary
                </li>
                <li>
                  ✓ <span className="font-semibold">Match Terminology:</span> Use the same keywords and phrases as the job description
                </li>
                <li>
                  ✓ <span className="font-semibold">ATS Optimization:</span> Including these keywords helps ATS systems match your resume to the job
                </li>
              </ul>
            </Card>

            {/* Export */}
            <div className="flex gap-4">
              <Button variant="outline" onClick={() => setJobDescription('')}>
                Analyze Another Job
              </Button>
              <Button
                onClick={() => {
                  const text = `Technical Skills:\n${analysis.technical.join(', ')}\n\nSoft Skills:\n${analysis.soft.join(', ')}`
                  navigator.clipboard.writeText(text)
                }}
              >
                Copy Keywords
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
