import { NextResponse } from 'next/server'
import { z } from 'zod'
import { calculateATSScore } from '@/lib/utils/ats-calculator'

const atsScoreSchema = z.object({
  personalInfo: z.object({
    fullName: z.string(),
    email: z.string(),
    phone: z.string(),
    location: z.string(),
    linkedin: z.string(),
    portfolio: z.string()
  }).optional(),
  professionalSummary: z.string().optional(),
  experience: z.array(z.object({
    id: z.string(),
    company: z.string(),
    position: z.string(),
    location: z.string(),
    startDate: z.string(),
    endDate: z.string(),
    current: z.boolean(),
    bullets: z.array(z.string())
  })).optional(),
  education: z.array(z.object({
    id: z.string(),
    school: z.string(),
    degree: z.string(),
    field: z.string(),
    location: z.string(),
    startDate: z.string(),
    endDate: z.string(),
    gpa: z.string().optional()
  })).optional(),
  skills: z.array(z.string()).optional(),
  sections: z.object({
    personalInfo: z.boolean(),
    professionalSummary: z.boolean(),
    experience: z.boolean(),
    education: z.boolean(),
    skills: z.boolean(),
    projects: z.boolean(),
    certifications: z.boolean()
  }).optional()
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const resumeData = atsScoreSchema.parse(body)
    
    const atsScore = calculateATSScore(resumeData as any) // Cast to Resume type
    
    return NextResponse.json({ atsScore })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 })
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}