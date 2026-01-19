import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { z } from 'zod'

const updateResumeSchema = z.object({
  title: z.string().optional(),
  template: z.string().optional(),
  personal_info: z.object({
    fullName: z.string().optional(),
    email: z.string().optional(),
    phone: z.string().optional(),
    location: z.string().optional(),
    linkedin: z.string().optional(),
    portfolio: z.string().optional()
  }).optional(),
  professional_summary: z.string().optional(),
  experience: z.array(z.any()).optional(),
  education: z.array(z.any()).optional(),
  skills: z.array(z.string()).optional(),
  projects: z.array(z.any()).optional(),
  certifications: z.array(z.any()).optional(),
  sections: z.object({
    personalInfo: z.boolean(),
    professionalSummary: z.boolean(),
    experience: z.boolean(),
    education: z.boolean(),
    skills: z.boolean(),
    projects: z.boolean(),
    certifications: z.boolean()
  }).optional(),
  ats_score: z.number().optional(),
  is_public: z.boolean().optional()
})

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const supabase = await createClient()
    
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: resume, error } = await supabase
      .from('resumes')
      .select('*')
      .eq('id', id)
      .eq('user_id', user.id)
      .single()

    if (error) {
      return NextResponse.json({ error: 'Resume not found' }, { status: 404 })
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
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const supabase = await createClient()
    
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    
    // Get current resume to merge with updates
    const { data: currentResume, error: fetchError } = await supabase
      .from('resumes')
      .select('*')
      .eq('id', id)
      .eq('user_id', user.id)
      .single()

    if (fetchError) {
      return NextResponse.json({ error: 'Resume not found' }, { status: 404 })
    }

    // Merge personal_info if provided
    let updateData = { ...body }
    if (body.personal_info) {
      updateData.personal_info = {
        ...(currentResume.personal_info || {}),
        ...body.personal_info
      }
    }

    // Validate the merged data
    const validatedData = updateResumeSchema.parse(updateData)

    const { data: resume, error } = await supabase
      .from('resumes')
      .update({
        ...validatedData,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .eq('user_id', user.id)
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

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const supabase = await createClient()
    
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { error } = await supabase
      .from('resumes')
      .delete()
      .eq('id', id)
      .eq('user_id', user.id)

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}