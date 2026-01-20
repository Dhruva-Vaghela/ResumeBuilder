export interface PersonalInfo {
  fullName: string
  email: string
  phone: string
  location: string
  linkedin: string
  portfolio: string
}

export interface Experience {
  id: string
  company: string
  position: string
  location: string
  startDate: string
  endDate: string
  current: boolean
  bullets: string[]
}

export interface Education {
  id: string
  school: string
  degree: string
  field: string
  location: string
  startDate: string
  endDate: string
  gpa?: string
  customDegree?: string
}

export interface Project {
  id: string
  name: string
  description: string
  technologies: string[]
  link?: string
  github?: string
}

export interface Certification {
  id: string
  name: string
  issuer: string
  date: string
  expiryDate?: string
  link?: string
}

export interface ResumeSections {
  personalInfo: boolean
  professionalSummary: boolean
  experience: boolean
  education: boolean
  skills: boolean
  projects: boolean
  certifications: boolean
}

export interface Resume {
  id: string
  userId: string
  title: string
  template: string
  personalInfo: PersonalInfo
  professionalSummary: string
  experience: Experience[]
  education: Education[]
  skills: string[]
  projects: Project[]
  certifications: Certification[]
  sections: ResumeSections
  atsScore: number | null
  isPublic: boolean
  createdAt: string
  updatedAt: string
}

export interface ATSScore {
  total: number
  breakdown: {
    personalInfo: number
    professionalSummary: number
    experience: number
    education: number
    skills: number
  }
  suggestions: string[]
}