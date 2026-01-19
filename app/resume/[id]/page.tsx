import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Download, Star, User } from 'lucide-react'
import { ResumePreview } from '@/components/resume/resume-preview'

interface PublicResumeData {
  id: string
  title: string
  template: string
  personal_info: any
  professional_summary: string
  experience: any[]
  education: any[]
  skills: string[]
  projects: any[]
  certifications: any[]
  sections: any
  ats_score: number | null
  created_at: string
  updated_at: string
  owner: {
    full_name: string
    username: string
  }
}

async function getPublicResume(id: string): Promise<PublicResumeData | null> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_APP_URL}/api/public/resume/${id}`,
      { cache: 'no-store' }
    )
    
    if (!response.ok) {
      return null
    }
    
    const data = await response.json()
    return data.resume
  } catch (error) {
    return null
  }
}

export default async function PublicResumePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const resume = await getPublicResume(id)

  if (!resume) {
    notFound()
  }

  const getScoreColor = (score: number | null) => {
    if (!score) return 'bg-gray-100 text-gray-600'
    if (score >= 80) return 'bg-green-100 text-green-700'
    if (score >= 60) return 'bg-yellow-100 text-yellow-700'
    return 'bg-red-100 text-red-700'
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" asChild>
                <Link href={`/u/${resume.owner.username}`}>
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Profile
                </Link>
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {resume.title}
                </h1>
                <div className="flex items-center space-x-4 mt-1">
                  <div className="flex items-center text-sm text-gray-600">
                    <User className="w-4 h-4 mr-1" />
                    {resume.owner.full_name}
                  </div>
                  <span className="text-sm text-gray-600">
                    Updated {formatDate(resume.updated_at)}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              {resume.ats_score && (
                <Badge 
                  variant="secondary" 
                  className={getScoreColor(resume.ats_score)}
                >
                  <Star className="w-3 h-3 mr-1" />
                  ATS Score: {resume.ats_score}/100
                </Badge>
              )}
              <Button>
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
            </div>
          </div>
        </div>

        {/* Resume Preview */}
        <div className="bg-white rounded-lg shadow-sm border">
          <ResumePreview
            resume={{
              personalInfo: resume.personal_info,
              professionalSummary: resume.professional_summary,
              experience: resume.experience,
              education: resume.education,
              skills: resume.skills,
              projects: resume.projects,
              certifications: resume.certifications,
              sections: resume.sections,
              template: resume.template
            }}
          />
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600">
            Created with{' '}
            <Link href="/" className="text-blue-600 hover:text-blue-500">
              ResumeForge
            </Link>
            {' '}• Build your own professional resume for free
          </p>
        </div>
      </div>
    </div>
  )
}