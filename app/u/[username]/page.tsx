import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { FileText, Download, Star } from 'lucide-react'

interface ProfileData {
  full_name: string
  username: string
  avatar_url: string | null
  resumes: Array<{
    id: string
    title: string
    template: string
    ats_score: number | null
    created_at: string
    updated_at: string
  }>
}

async function getPublicProfile(username: string): Promise<ProfileData | null> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_APP_URL}/api/public/profile/${username}`,
      { cache: 'no-store' }
    )
    
    if (!response.ok) {
      return null
    }
    
    const data = await response.json()
    return data.profile
  } catch (error) {
    return null
  }
}

export default async function PublicProfilePage({
  params,
}: {
  params: Promise<{ username: string }>
}) {
  const { username } = await params
  const profile = await getPublicProfile(username)

  if (!profile) {
    notFound()
  }

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getScoreColor = (score: number | null) => {
    if (!score) return 'bg-gray-100 text-gray-600'
    if (score >= 80) return 'bg-green-100 text-green-700'
    if (score >= 60) return 'bg-yellow-100 text-yellow-700'
    return 'bg-red-100 text-red-700'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
          <div className="flex items-center space-x-4">
            <Avatar className="w-16 h-16">
              <AvatarImage src={profile.avatar_url || ''} alt={profile.full_name} />
              <AvatarFallback className="text-lg">
                {getInitials(profile.full_name)}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {profile.full_name}
              </h1>
              <p className="text-gray-600">@{profile.username}</p>
              <div className="flex items-center mt-2">
                <FileText className="w-4 h-4 text-gray-400 mr-1" />
                <span className="text-sm text-gray-600">
                  {profile.resumes.length} public resume{profile.resumes.length !== 1 ? 's' : ''}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Resumes */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">Public Resumes</h2>
          
          {profile.resumes.length === 0 ? (
            <Card>
              <CardContent className="text-center py-8">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No public resumes available</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {profile.resumes.map((resume) => (
                <Card key={resume.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{resume.title}</CardTitle>
                        <CardDescription>
                          Template: {resume.template}
                        </CardDescription>
                      </div>
                      {resume.ats_score && (
                        <Badge 
                          variant="secondary" 
                          className={getScoreColor(resume.ats_score)}
                        >
                          <Star className="w-3 h-3 mr-1" />
                          {resume.ats_score}/100
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-600">
                        <p>Created: {formatDate(resume.created_at)}</p>
                        <p>Updated: {formatDate(resume.updated_at)}</p>
                      </div>
                      <Button asChild size="sm">
                        <Link href={`/resume/${resume.id}`}>
                          <Download className="w-4 h-4 mr-2" />
                          View
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600">
            Powered by{' '}
            <Link href="/" className="text-blue-600 hover:text-blue-500">
              ResumeForge
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}