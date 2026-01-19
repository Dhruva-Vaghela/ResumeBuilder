import { create } from 'zustand'

export interface BulletPoint {
  id: string
  text: string
}

export interface ExperienceItem {
  id: string
  company: string
  position: string
  startDate: string
  endDate: string
  currentlyWorking: boolean
  description: string
  bullets: BulletPoint[]
}

export interface EducationItem {
  id: string
  school: string
  degree: string
  field: string
  graduationDate: string
  gpa?: string
}

export interface ProjectItem {
  id: string
  title: string
  description: string
  technologies: string
  link?: string
}

export interface ResumeData {
  id: string
  title: string
  templateId: string
  personalInfo: {
    fullName: string
    email: string
    phone: string
    location: string
    linkedIn?: string
    portfolio?: string
  }
  professionalSummary: string
  experience: ExperienceItem[]
  education: EducationItem[]
  skills: string[]
  projects: ProjectItem[]
  certifications: string[]
  sections: {
    experience: boolean
    education: boolean
    skills: boolean
    projects: boolean
    certifications: boolean
  }
  atsScore: number
  lastModified: string
}

interface ResumeStore {
  resumes: ResumeData[]
  currentResumeId: string | null
  currentResume: ResumeData | null
  
  // Resume operations
  createResume: (title: string, templateId: string) => void
  setCurrentResume: (id: string) => void
  deleteResume: (id: string) => void
  duplicateResume: (id: string) => void
  
  // Personal info
  updatePersonalInfo: (info: ResumeData['personalInfo']) => void
  
  // Content updates
  updateProfessionalSummary: (text: string) => void
  updateSkills: (skills: string[]) => void
  
  // Experience
  addExperience: (item: ExperienceItem) => void
  updateExperience: (id: string, item: ExperienceItem) => void
  deleteExperience: (id: string) => void
  reorderExperience: (items: ExperienceItem[]) => void
  
  // Education
  addEducation: (item: EducationItem) => void
  updateEducation: (id: string, item: EducationItem) => void
  deleteEducation: (id: string) => void
  
  // Projects
  addProject: (item: ProjectItem) => void
  updateProject: (id: string, item: ProjectItem) => void
  deleteProject: (id: string) => void
  
  // Template
  changeTemplate: (templateId: string) => void
  
  // Section visibility
  toggleSection: (sectionKey: keyof ResumeData['sections']) => void
  
  // ATS Score
  updateAtsScore: (score: number) => void
}

const defaultResume = (title: string, templateId: string = 'professional'): ResumeData => ({
  id: Math.random().toString(36).substr(2, 9),
  title,
  templateId,
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    location: '',
    linkedIn: '',
    portfolio: '',
  },
  professionalSummary: '',
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  sections: {
    experience: true,
    education: true,
    skills: true,
    projects: false,
    certifications: false,
  },
  atsScore: 0,
  lastModified: new Date().toISOString(),
})

export const useResumeStore = create<ResumeStore>((set) => ({
  resumes: [],
  currentResumeId: null,
  currentResume: null,

  createResume: (title: string, templateId: string) => {
    const newResume = defaultResume(title, templateId)
    set((state) => ({
      resumes: [...state.resumes, newResume],
      currentResumeId: newResume.id,
      currentResume: newResume,
    }))
  },

  setCurrentResume: (id: string) => {
    set((state) => ({
      currentResumeId: id,
      currentResume: state.resumes.find((r) => r.id === id) || null,
    }))
  },

  deleteResume: (id: string) => {
    set((state) => {
      const remaining = state.resumes.filter((r) => r.id !== id)
      return {
        resumes: remaining,
        currentResumeId: state.currentResumeId === id ? remaining[0]?.id || null : state.currentResumeId,
        currentResume: state.currentResumeId === id ? remaining[0] || null : state.currentResume,
      }
    })
  },

  duplicateResume: (id: string) => {
    set((state) => {
      const original = state.resumes.find((r) => r.id === id)
      if (!original) return state
      const copy = { ...original, id: Math.random().toString(36).substr(2, 9), title: `${original.title} (Copy)` }
      return {
        resumes: [...state.resumes, copy],
        currentResumeId: copy.id,
        currentResume: copy,
      }
    })
  },

  updatePersonalInfo: (info: ResumeData['personalInfo']) => {
    set((state) => {
      if (!state.currentResume) return state
      return {
        currentResume: { ...state.currentResume, personalInfo: info, lastModified: new Date().toISOString() },
        resumes: state.resumes.map((r) => (r.id === state.currentResumeId ? { ...r, personalInfo: info, lastModified: new Date().toISOString() } : r)),
      }
    })
  },

  updateProfessionalSummary: (text: string) => {
    set((state) => {
      if (!state.currentResume) return state
      return {
        currentResume: { ...state.currentResume, professionalSummary: text, lastModified: new Date().toISOString() },
        resumes: state.resumes.map((r) => (r.id === state.currentResumeId ? { ...r, professionalSummary: text, lastModified: new Date().toISOString() } : r)),
      }
    })
  },

  updateSkills: (skills: string[]) => {
    set((state) => {
      if (!state.currentResume) return state
      return {
        currentResume: { ...state.currentResume, skills, lastModified: new Date().toISOString() },
        resumes: state.resumes.map((r) => (r.id === state.currentResumeId ? { ...r, skills, lastModified: new Date().toISOString() } : r)),
      }
    })
  },

  addExperience: (item: ExperienceItem) => {
    set((state) => {
      if (!state.currentResume) return state
      const updated = { ...state.currentResume, experience: [...state.currentResume.experience, item], lastModified: new Date().toISOString() }
      return {
        currentResume: updated,
        resumes: state.resumes.map((r) => (r.id === state.currentResumeId ? updated : r)),
      }
    })
  },

  updateExperience: (id: string, item: ExperienceItem) => {
    set((state) => {
      if (!state.currentResume) return state
      const updated = {
        ...state.currentResume,
        experience: state.currentResume.experience.map((e) => (e.id === id ? item : e)),
        lastModified: new Date().toISOString(),
      }
      return {
        currentResume: updated,
        resumes: state.resumes.map((r) => (r.id === state.currentResumeId ? updated : r)),
      }
    })
  },

  deleteExperience: (id: string) => {
    set((state) => {
      if (!state.currentResume) return state
      const updated = {
        ...state.currentResume,
        experience: state.currentResume.experience.filter((e) => e.id !== id),
        lastModified: new Date().toISOString(),
      }
      return {
        currentResume: updated,
        resumes: state.resumes.map((r) => (r.id === state.currentResumeId ? updated : r)),
      }
    })
  },

  reorderExperience: (items: ExperienceItem[]) => {
    set((state) => {
      if (!state.currentResume) return state
      const updated = { ...state.currentResume, experience: items, lastModified: new Date().toISOString() }
      return {
        currentResume: updated,
        resumes: state.resumes.map((r) => (r.id === state.currentResumeId ? updated : r)),
      }
    })
  },

  addEducation: (item: EducationItem) => {
    set((state) => {
      if (!state.currentResume) return state
      const updated = { ...state.currentResume, education: [...state.currentResume.education, item], lastModified: new Date().toISOString() }
      return {
        currentResume: updated,
        resumes: state.resumes.map((r) => (r.id === state.currentResumeId ? updated : r)),
      }
    })
  },

  updateEducation: (id: string, item: EducationItem) => {
    set((state) => {
      if (!state.currentResume) return state
      const updated = {
        ...state.currentResume,
        education: state.currentResume.education.map((e) => (e.id === id ? item : e)),
        lastModified: new Date().toISOString(),
      }
      return {
        currentResume: updated,
        resumes: state.resumes.map((r) => (r.id === state.currentResumeId ? updated : r)),
      }
    })
  },

  deleteEducation: (id: string) => {
    set((state) => {
      if (!state.currentResume) return state
      const updated = {
        ...state.currentResume,
        education: state.currentResume.education.filter((e) => e.id !== id),
        lastModified: new Date().toISOString(),
      }
      return {
        currentResume: updated,
        resumes: state.resumes.map((r) => (r.id === state.currentResumeId ? updated : r)),
      }
    })
  },

  addProject: (item: ProjectItem) => {
    set((state) => {
      if (!state.currentResume) return state
      const updated = { ...state.currentResume, projects: [...state.currentResume.projects, item], lastModified: new Date().toISOString() }
      return {
        currentResume: updated,
        resumes: state.resumes.map((r) => (r.id === state.currentResumeId ? updated : r)),
      }
    })
  },

  updateProject: (id: string, item: ProjectItem) => {
    set((state) => {
      if (!state.currentResume) return state
      const updated = {
        ...state.currentResume,
        projects: state.currentResume.projects.map((p) => (p.id === id ? item : p)),
        lastModified: new Date().toISOString(),
      }
      return {
        currentResume: updated,
        resumes: state.resumes.map((r) => (r.id === state.currentResumeId ? updated : r)),
      }
    })
  },

  deleteProject: (id: string) => {
    set((state) => {
      if (!state.currentResume) return state
      const updated = {
        ...state.currentResume,
        projects: state.currentResume.projects.filter((p) => p.id !== id),
        lastModified: new Date().toISOString(),
      }
      return {
        currentResume: updated,
        resumes: state.resumes.map((r) => (r.id === state.currentResumeId ? updated : r)),
      }
    })
  },

  changeTemplate: (templateId: string) => {
    set((state) => {
      if (!state.currentResume) return state
      const updated = { ...state.currentResume, templateId, lastModified: new Date().toISOString() }
      return {
        currentResume: updated,
        resumes: state.resumes.map((r) => (r.id === state.currentResumeId ? updated : r)),
      }
    })
  },

  toggleSection: (sectionKey: keyof ResumeData['sections']) => {
    set((state) => {
      if (!state.currentResume) return state
      const updated = {
        ...state.currentResume,
        sections: { ...state.currentResume.sections, [sectionKey]: !state.currentResume.sections[sectionKey] },
        lastModified: new Date().toISOString(),
      }
      return {
        currentResume: updated,
        resumes: state.resumes.map((r) => (r.id === state.currentResumeId ? updated : r)),
      }
    })
  },

  updateAtsScore: (score: number) => {
    set((state) => {
      if (!state.currentResume) return state
      const updated = { ...state.currentResume, atsScore: score, lastModified: new Date().toISOString() }
      return {
        currentResume: updated,
        resumes: state.resumes.map((r) => (r.id === state.currentResumeId ? updated : r)),
      }
    })
  },
}))
