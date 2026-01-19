import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { z } from 'zod'

const createResumeSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  template: z.string().default('professional'),
})

export async function GET() {
  try {
    const supabase = await createClient()
    
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: resumes, error } = await supabase
      .from('resumes')
      .select('*')
      .eq('user_id', user.id)
      .order('updated_at', { ascending: false })

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    // Transform database format to frontend format
    const transformedResumes = resumes.map(resume => ({
      id: resume.id,
      userId: resume.user_id,
      title: resume.title,
      template: resume.template,
      personalInfo: resume.personal_info || {},
      professionalSummary: resume.professional_summary || '',
      experience: resume.experience || [],
      education: resume.education || [],
      skills: resume.skills || [],
      projects: resume.projects || [],
      certifications: resume.certifications || [],
      sections: resume.sections || {},
      atsScore: resume.ats_score,
      isPublic: resume.is_public,
      createdAt: resume.created_at,
      updatedAt: resume.updated_at
    }))

    return NextResponse.json({ resumes: transformedResumes })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { title, template } = createResumeSchema.parse(body)

    const defaultPersonalInfo = {
      fullName: '',
      email: user.email || '',
      phone: '',
      location: '',
      linkedin: '',
      portfolio: ''
    }

    const defaultSections = {
      personalInfo: true,
      professionalSummary: true,
      experience: true,
      education: true,
      skills: true,
      projects: false,
      certifications: false
    }

    const { data: resume, error } = await supabase
      .from('resumes')
      .insert({
        user_id: user.id,
        title,
        template,
        personal_info: defaultPersonalInfo,
        professional_summary: '',
        experience: [],
        education: [],
        skills: [],
        projects: [],
        certifications: [],
        sections: defaultSections,
        ats_score: 0,
        is_public: false
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    // Transform database format to frontend format
    const transformedResume = {
      id: resume.id,
      userId: resume.user_id,
      title: resume.title,
      template: resume.template,
      personalInfo: resume.personal_info || {},
      professionalSummary: resume.professional_summary || '',
      experience: resume.experience || [],
      education: resume.education || [],
      skills: resume.skills || [],
      projects: resume.projects || [],
      certifications: resume.certifications || [],
      sections: resume.sections || {},
      atsScore: resume.ats_score,
      isPublic: resume.is_public,
      createdAt: resume.created_at,
      updatedAt: resume.updated_at
    }

    return NextResponse.json({ resume: transformedResume })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 })
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}