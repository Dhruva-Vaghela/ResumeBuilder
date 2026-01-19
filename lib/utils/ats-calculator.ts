import { Resume } from '@/lib/types/resume'

interface ATSScoreDetails {
  score: number
  breakdown: {
    personalInfo: { score: number; items: string[] }
    summary: { score: number; items: string[] }
    experience: { score: number; items: string[] }
    education: { score: number; items: string[] }
    skills: { score: number; items: string[] }
  }
  suggestions: string[]
}

export function calculateATSScore(resume: Resume): ATSScoreDetails {
  let totalScore = 0
  const breakdown = {
    personalInfo: { score: 0, items: [] as string[] },
    summary: { score: 0, items: [] as string[] },
    experience: { score: 0, items: [] as string[] },
    education: { score: 0, items: [] as string[] },
    skills: { score: 0, items: [] as string[] },
  }
  const suggestions: string[] = []

  // Personal Info (max 15 points)
  let personalScore = 0
  const personalItems: string[] = []

  const personalInfo = resume.personalInfo || {}

  if (personalInfo.fullName?.trim()) {
    personalScore += 3
    personalItems.push('✓ Full name provided')
  } else {
    suggestions.push('Add your full name')
  }

  if (personalInfo.email?.trim()) {
    personalScore += 3
    personalItems.push('✓ Email provided')
  } else {
    suggestions.push('Add your email address')
  }

  if (personalInfo.phone?.trim()) {
    personalScore += 3
    personalItems.push('✓ Phone number provided')
  }

  if (personalInfo.location?.trim()) {
    personalScore += 3
    personalItems.push('✓ Location provided')
  }

  if (personalInfo.linkedin?.trim()) {
    personalScore += 2
    personalItems.push('✓ LinkedIn profile linked')
  }

  if (personalInfo.portfolio?.trim()) {
    personalScore += 1
    personalItems.push('✓ Portfolio link added')
  }

  breakdown.personalInfo = { score: Math.min(personalScore, 15), items: personalItems }
  totalScore += breakdown.personalInfo.score

  // Professional Summary (max 10 points)
  let summaryScore = 0
  const summaryItems: string[] = []

  const professionalSummary = resume.professionalSummary || ''

  if (professionalSummary.trim().length > 0) {
    summaryScore += 5
    summaryItems.push('✓ Professional summary included')

    if (professionalSummary.trim().split(' ').length >= 30) {
      summaryScore += 5
      summaryItems.push('✓ Good summary length (30+ words)')
    } else if (professionalSummary.trim().split(' ').length >= 10) {
      summaryScore += 3
      summaryItems.push('⚠ Summary could be longer (aim for 30+ words)')
      suggestions.push('Expand your professional summary to be more comprehensive')
    }
  } else {
    suggestions.push('Add a professional summary to highlight your key strengths')
  }

  breakdown.summary = { score: Math.min(summaryScore, 10), items: summaryItems }
  totalScore += breakdown.summary.score

  // Experience (max 25 points)
  let experienceScore = 0
  const experienceItems: string[] = []

  const experience = resume.experience || []

  if (experience.length > 0) {
    experienceScore += 10
    experienceItems.push(`✓ ${experience.length} work experience(s) added`)

    let goodBullets = 0
    experience.forEach((exp) => {
      if (exp.bullets && exp.bullets.length > 0) {
        goodBullets += exp.bullets.length
      }
    })

    if (goodBullets >= 9) {
      experienceScore += 15
      experienceItems.push('✓ Strong bullet point coverage')
    } else if (goodBullets >= 5) {
      experienceScore += 10
      experienceItems.push('⚠ Add more achievement bullets (aim for 3+ per role)')
      suggestions.push('Add more bullet points to your experience section with measurable achievements')
    } else if (goodBullets > 0) {
      experienceScore += 5
      suggestions.push('Add action-oriented bullet points with quantifiable results to your experience')
    }
  } else {
    suggestions.push('Add your work experience to improve ATS compatibility')
  }

  breakdown.experience = { score: Math.min(experienceScore, 25), items: experienceItems }
  totalScore += breakdown.experience.score

  // Education (max 20 points)
  let educationScore = 0
  const educationItems: string[] = []

  const education = resume.education || []

  if (education.length > 0) {
    educationScore += 15
    educationItems.push(`✓ ${education.length} education(s) listed`)

    if (education.some((edu) => edu.gpa && parseFloat(edu.gpa) > 0)) {
      educationScore += 5
      educationItems.push('✓ GPA information included')
    }
  } else {
    suggestions.push('Add your educational background')
  }

  breakdown.education = { score: Math.min(educationScore, 20), items: educationItems }
  totalScore += breakdown.education.score

  // Skills (max 30 points)
  let skillsScore = 0
  const skillsItems: string[] = []

  const skills = resume.skills || []

  if (skills.length > 0) {
    skillsScore += 15
    skillsItems.push(`✓ ${skills.length} skills added`)

    if (skills.length >= 10) {
      skillsScore += 10
      skillsItems.push('✓ Comprehensive skill set (10+)')
    } else if (skills.length >= 5) {
      skillsScore += 5
      skillsItems.push('⚠ Consider adding more technical skills')
    }

    // Check for technical skill keywords
    const technicalKeywords = ['python', 'javascript', 'java', 'c++', 'react', 'node', 'sql', 'aws', 'docker', 'git', 'html', 'css']
    const hasTechnical = skills.some((skill) => technicalKeywords.some((kw) => skill.toLowerCase().includes(kw)))

    if (hasTechnical) {
      skillsScore += 5
      skillsItems.push('✓ Technical skills included')
    }
  } else {
    suggestions.push('Add your technical and professional skills')
  }

  breakdown.skills = { score: Math.min(skillsScore, 30), items: skillsItems }
  totalScore += breakdown.skills.score

  // Formatting & structure bonus
  const sections = resume.sections || {}
  const totalSections = Object.values(sections).filter(Boolean).length
  if (totalSections >= 4) {
    totalScore += 5
  }

  const finalScore = Math.min(totalScore, 100)

  return {
    score: finalScore,
    breakdown,
    suggestions,
  }
}

export function extractKeywordsFromJD(jobDescription: string): { technical: string[]; soft: string[] } {
  const commonTechnicalSkills = [
    'javascript',
    'python',
    'java',
    'c++',
    'react',
    'nodejs',
    'sql',
    'mongodb',
    'postgresql',
    'aws',
    'azure',
    'docker',
    'kubernetes',
    'git',
    'github',
    'gitlab',
    'typescript',
    'html',
    'css',
    'angular',
    'vue',
    'express',
    'django',
    'flask',
    'rest',
    'graphql',
    'api',
    'microservices',
    'ci/cd',
    'devops',
    'linux',
    'agile',
    'scrum',
    'jira',
    'figma',
    'ui/ux',
    'webpack',
    'npm',
    'yarn',
    'testing',
    'jest',
    'selenium',
  ]

  const commonSoftSkills = [
    'communication',
    'teamwork',
    'leadership',
    'problem-solving',
    'critical thinking',
    'time management',
    'organization',
    'attention to detail',
    'collaboration',
    'adaptability',
    'creativity',
    'analytical',
    'strategic',
    'project management',
    'client management',
    'presentation',
    'negotiation',
    'decision making',
  ]

  const jdLower = jobDescription.toLowerCase()
  const technical = commonTechnicalSkills.filter((skill) => jdLower.includes(skill.toLowerCase()))
  const soft = commonSoftSkills.filter((skill) => jdLower.includes(skill.toLowerCase()))

  return { technical, soft }
}
