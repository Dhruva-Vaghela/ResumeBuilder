import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const supabase = await createClient()

    const { data: resume, error } = await supabase
      .from('resumes')
      .select(`
        *,
        profiles!inner(
          full_name,
          username,
          is_public
        )
      `)
      .eq('id', id)
      .eq('is_public', true)
      .single()

    if (error || !resume) {
      return NextResponse.json({ error: 'Resume not found or not public' }, { status: 404 })
    }

    // Remove sensitive information
    const publicResume = {
      id: resume.id,
      title: resume.title,
      template: resume.template,
      personal_info: resume.personal_info,
      professional_summary: resume.professional_summary,
      experience: resume.experience,
      education: resume.education,
      skills: resume.skills,
      projects: resume.projects,
      certifications: resume.certifications,
      sections: resume.sections,
      ats_score: resume.ats_score,
      created_at: resume.created_at,
      updated_at: resume.updated_at,
      owner: {
        full_name: resume.profiles.full_name,
        username: resume.profiles.username
      }
    }

    return NextResponse.json({ resume: publicResume })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}