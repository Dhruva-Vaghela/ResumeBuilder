import { create } from 'zustand'
import { createClient } from '@/lib/supabase/client'
import { Resume, PersonalInfo, Experience, Education, Project, Certification, ResumeSections } from '@/lib/types/resume'

interface ResumeStore {
  resumes: Resume[]
  currentResumeId: string | null
  currentResume: Resume | null
  isLoading: boolean
  error: string | null
  
  // Resume operations
  fetchResumes: () => Promise<void>
  createResume: (title: string, template?: string) => Promise<Resume | null>
  fetchResume: (id: string) => Promise<Resume | null>
  updateResume: (id: string, data: Partial<Resume>) => Promise<Resume | null>
  deleteResume: (id: string) => Promise<boolean>
  duplicateResume: (id: string) => Promise<Resume | null>
  setCurrentResume: (id: string) => void
  
  // Personal info
  updatePersonalInfo: (info: PersonalInfo) => Promise<void>
  
  // Content updates
  updateProfessionalSummary: (text: string) => Promise<void>
  updateSkills: (skills: string[]) => Promise<void>
  
  // Experience
  updateExperience: (experience: Experience[]) => Promise<void>
  
  // Education
  updateEducation: (education: Education[]) => Promise<void>
  
  // Projects
  updateProjects: (projects: Project[]) => Promise<void>
  
  // Certifications
  updateCertifications: (certifications: Certification[]) => Promise<void>
  
  // Template
  changeTemplate: (template: string) => Promise<void>
  
  // Section visibility
  updateSections: (sections: ResumeSections) => Promise<void>
  
  // ATS Score
  updateAtsScore: (score: number) => Promise<void>
  
  // Public sharing
  togglePublic: (isPublic: boolean) => Promise<void>
}

export const useResumeStore = create<ResumeStore>((set, get) => ({
  resumes: [],
  currentResumeId: null,
  currentResume: null,
  isLoading: false,
  error: null,

  fetchResumes: async () => {
    set({ isLoading: true, error: null })
    try {
      const supabase = createClient()
      const response = await fetch('/api/resumes')
      
      if (!response.ok) {
        throw new Error('Failed to fetch resumes')
      }
      
      const data = await response.json()
      set({ resumes: data.resumes, isLoading: false })
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false })
    }
  },

  createResume: async (title: string, template = 'professional') => {
    set({ isLoading: true, error: null })
    try {
      const response = await fetch('/api/resumes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, template })
      })
      
      if (!response.ok) {
        throw new Error('Failed to create resume')
      }
      
      const data = await response.json()
      const newResume = data.resume
      
      set((state) => ({
        resumes: [...state.resumes, newResume],
        currentResumeId: newResume.id,
        currentResume: newResume,
        isLoading: false
      }))
      
      return newResume
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false })
      return null
    }
  },

  fetchResume: async (id: string) => {
    console.log('📡 fetchResume called with ID:', id)
    set({ isLoading: true, error: null })
    try {
      const response = await fetch(`/api/resumes/${id}`)
      
      console.log('📡 API response status:', response.status)
      
      if (!response.ok) {
        const errorText = await response.text()
        console.error('❌ API error response:', errorText)
        throw new Error(`Failed to fetch resume: ${response.status} ${errorText}`)
      }
      
      const data = await response.json()
      const resume = data.resume
      
      console.log('✅ Resume fetched successfully:', resume?.title)
      
      set((state) => ({
        currentResumeId: id,
        currentResume: resume,
        resumes: state.resumes.map(r => r.id === id ? resume : r),
        isLoading: false
      }))
      
      return resume
    } catch (error) {
      console.error('❌ fetchResume error:', error)
      set({ error: (error as Error).message, isLoading: false })
      return null
    }
  },

  updateResume: async (id: string, data: Partial<Resume>) => {
    console.log('🔄 updateResume called with ID:', id, 'data:', data)
    try {
      const response = await fetch(`/api/resumes/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      
      console.log('📡 Update response status:', response.status)
      
      if (!response.ok) {
        const errorText = await response.text()
        console.error('❌ Update error response:', errorText)
        throw new Error(`Failed to update resume: ${response.status} ${errorText}`)
      }
      
      const result = await response.json()
      const updatedResume = result.resume
      
      console.log('✅ Resume updated successfully:', updatedResume?.title)
      
      set((state) => ({
        currentResume: state.currentResumeId === id ? updatedResume : state.currentResume,
        resumes: state.resumes.map(r => r.id === id ? updatedResume : r),
        error: null // Clear any previous errors
      }))
      
      return updatedResume
    } catch (error) {
      console.error('❌ updateResume error:', error)
      const errorMessage = (error as Error).message
      set({ error: errorMessage })
      throw new Error(errorMessage)
    }
  },

  deleteResume: async (id: string) => {
    console.log('🗑️ Deleting resume:', id)
    try {
      const response = await fetch(`/api/resumes/${id}`, {
        method: 'DELETE'
      })
      
      console.log('🗑️ Delete response status:', response.status)
      
      if (!response.ok) {
        const errorText = await response.text()
        console.error('❌ Delete error response:', errorText)
        throw new Error(`Failed to delete resume: ${response.status}`)
      }
      
      console.log('✅ Resume deleted successfully')
      
      set((state) => {
        const remaining = state.resumes.filter(r => r.id !== id)
        return {
          resumes: remaining,
          currentResumeId: state.currentResumeId === id ? null : state.currentResumeId,
          currentResume: state.currentResumeId === id ? null : state.currentResume
        }
      })
      
      return true
    } catch (error) {
      console.error('❌ Delete resume error:', error)
      set({ error: (error as Error).message })
      return false
    }
  },

  duplicateResume: async (id: string) => {
    set({ isLoading: true, error: null })
    try {
      const response = await fetch(`/api/resumes/${id}/duplicate`, {
        method: 'POST'
      })
      
      if (!response.ok) {
        throw new Error('Failed to duplicate resume')
      }
      
      const data = await response.json()
      const duplicatedResume = data.resume
      
      set((state) => ({
        resumes: [...state.resumes, duplicatedResume],
        currentResumeId: duplicatedResume.id,
        currentResume: duplicatedResume,
        isLoading: false
      }))
      
      return duplicatedResume
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false })
      return null
    }
  },

  setCurrentResume: (id: string) => {
    console.log('🔄 setCurrentResume called with ID:', id)
    const state = get()
    const existingResume = state.resumes.find(r => r.id === id)
    
    if (existingResume) {
      console.log('✅ Found existing resume in store:', existingResume.title)
      set({
        currentResumeId: id,
        currentResume: existingResume
      })
    } else {
      console.log('⚠️ Resume not found in store, will need to fetch from API')
      set({
        currentResumeId: id,
        currentResume: null
      })
    }
  },

  updatePersonalInfo: async (info: PersonalInfo) => {
    console.log('📝 updatePersonalInfo called with:', info)
    const { currentResumeId, updateResume } = get()
    
    if (!currentResumeId) {
      console.error('❌ No current resume ID')
      throw new Error('No resume selected')
    }
    
    console.log('🔄 Updating resume', currentResumeId, 'with personal_info:', info)
    
    try {
      await updateResume(currentResumeId, { personal_info: info })
      console.log('✅ Personal info updated successfully')
    } catch (error) {
      console.error('❌ Failed to update personal info:', error)
      throw error
    }
  },

  updateProfessionalSummary: async (text: string) => {
    const { currentResumeId, updateResume } = get()
    if (!currentResumeId) return
    
    await updateResume(currentResumeId, { professional_summary: text })
  },

  updateSkills: async (skills: string[]) => {
    const { currentResumeId, updateResume } = get()
    if (!currentResumeId) return
    
    await updateResume(currentResumeId, { skills })
  },

  updateExperience: async (experience: Experience[]) => {
    const { currentResumeId, updateResume } = get()
    if (!currentResumeId) return
    
    await updateResume(currentResumeId, { experience })
  },

  updateEducation: async (education: Education[]) => {
    const { currentResumeId, updateResume } = get()
    if (!currentResumeId) return
    
    await updateResume(currentResumeId, { education })
  },

  updateProjects: async (projects: Project[]) => {
    const { currentResumeId, updateResume } = get()
    if (!currentResumeId) return
    
    await updateResume(currentResumeId, { projects })
  },

  updateCertifications: async (certifications: Certification[]) => {
    const { currentResumeId, updateResume } = get()
    if (!currentResumeId) return
    
    await updateResume(currentResumeId, { certifications })
  },

  changeTemplate: async (template: string) => {
    const { currentResumeId, updateResume } = get()
    if (!currentResumeId) return
    
    await updateResume(currentResumeId, { template })
  },

  updateSections: async (sections: ResumeSections) => {
    const { currentResumeId, updateResume } = get()
    if (!currentResumeId) return
    
    await updateResume(currentResumeId, { sections })
  },

  updateAtsScore: async (score: number) => {
    const { currentResumeId, updateResume } = get()
    if (!currentResumeId) return
    
    await updateResume(currentResumeId, { ats_score: score })
  },

  togglePublic: async (isPublic: boolean) => {
    const { currentResumeId, updateResume } = get()
    if (!currentResumeId) return
    
    await updateResume(currentResumeId, { is_public: isPublic })
  }
}))