import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ username: string }> }
) {
  try {
    const { username } = await params
    const supabase = await createClient()

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('username', username)
      .eq('is_public', true)
      .single()

    if (profileError || !profile) {
      return NextResponse.json({ error: 'Profile not found or not public' }, { status: 404 })
    }

    const { data: resumes, error: resumesError } = await supabase
      .from('resumes')
      .select('id, title, template, ats_score, created_at, updated_at')
      .eq('user_id', profile.id)
      .eq('is_public', true)
      .order('updated_at', { ascending: false })

    if (resumesError) {
      return NextResponse.json({ error: 'Error fetching resumes' }, { status: 500 })
    }

    const publicProfile = {
      full_name: profile.full_name,
      username: profile.username,
      avatar_url: profile.avatar_url,
      resumes: resumes || []
    }

    return NextResponse.json({ profile: publicProfile })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}