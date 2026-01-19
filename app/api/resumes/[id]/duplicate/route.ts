import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(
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

    // Get the original resume
    const { data: originalResume, error: fetchError } = await supabase
      .from('resumes')
      .select('*')
      .eq('id', id)
      .eq('user_id', user.id)
      .single()

    if (fetchError) {
      return NextResponse.json({ error: 'Resume not found' }, { status: 404 })
    }

    // Create duplicate
    const { data: duplicatedResume, error: duplicateError } = await supabase
      .from('resumes')
      .insert({
        user_id: user.id,
        title: `${originalResume.title} (Copy)`,
        template: originalResume.template,
        personal_info: originalResume.personal_info,
        professional_summary: originalResume.professional_summary,
        experience: originalResume.experience,
        education: originalResume.education,
        skills: originalResume.skills,
        projects: originalResume.projects,
        certifications: originalResume.certifications,
        sections: originalResume.sections,
        ats_score: originalResume.ats_score,
        is_public: false // Always make copies private
      })
      .select()
      .single()

    if (duplicateError) {
      return NextResponse.json({ error: duplicateError.message }, { status: 500 })
    }

    return NextResponse.json({ resume: duplicatedResume })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}