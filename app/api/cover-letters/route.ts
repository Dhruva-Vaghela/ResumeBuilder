import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { z } from 'zod'

const createCoverLetterSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  format: z.enum(['block', 'indented', 'professional']).default('professional'),
})

export async function GET() {
  try {
    const supabase = await createClient()
    
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: coverLetters, error } = await supabase
      .from('cover_letters')
      .select('*')
      .eq('user_id', user.id)
      .order('updated_at', { ascending: false })

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ coverLetters })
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
    const { title, format } = createCoverLetterSchema.parse(body)

    const defaultSenderInfo = {
      fullName: '',
      email: user.email || '',
      phone: '',
      address: ''
    }

    const defaultRecipientInfo = {
      companyName: '',
      contactPerson: '',
      contactTitle: '',
      companyAddress: ''
    }

    const defaultContent = {
      opening: '',
      body1: '',
      body2: '',
      closing: '',
      keySkills: []
    }

    const { data: coverLetter, error } = await supabase
      .from('cover_letters')
      .insert({
        user_id: user.id,
        title,
        format,
        sender_info: defaultSenderInfo,
        recipient_info: defaultRecipientInfo,
        content: defaultContent
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ coverLetter })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 })
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}