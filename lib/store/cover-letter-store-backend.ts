import { create } from 'zustand'
import { CoverLetter, SenderInfo, RecipientInfo, CoverLetterContent } from '@/lib/types/cover-letter'

interface CoverLetterStore {
  coverLetters: CoverLetter[]
  currentCoverLetterId: string | null
  currentCoverLetter: CoverLetter | null
  isLoading: boolean
  error: string | null
  
  // Cover letter operations
  fetchCoverLetters: () => Promise<void>
  createCoverLetter: (title: string, format?: 'block' | 'indented' | 'professional') => Promise<CoverLetter | null>
  fetchCoverLetter: (id: string) => Promise<CoverLetter | null>
  updateCoverLetter: (id: string, data: Partial<CoverLetter>) => Promise<CoverLetter | null>
  deleteCoverLetter: (id: string) => Promise<boolean>
  setCurrentCoverLetter: (id: string) => void
  
  // Content updates
  updateSenderInfo: (info: SenderInfo) => Promise<void>
  updateRecipientInfo: (info: RecipientInfo) => Promise<void>
  updateContent: (content: CoverLetterContent) => Promise<void>
  updateFormat: (format: 'block' | 'indented' | 'professional') => Promise<void>
  updateTitle: (title: string) => Promise<void>
}

export const useCoverLetterStore = create<CoverLetterStore>((set, get) => ({
  coverLetters: [],
  currentCoverLetterId: null,
  currentCoverLetter: null,
  isLoading: false,
  error: null,

  fetchCoverLetters: async () => {
    set({ isLoading: true, error: null })
    try {
      const response = await fetch('/api/cover-letters')
      
      if (!response.ok) {
        throw new Error('Failed to fetch cover letters')
      }
      
      const data = await response.json()
      set({ coverLetters: data.coverLetters, isLoading: false })
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false })
    }
  },

  createCoverLetter: async (title: string, format = 'professional') => {
    set({ isLoading: true, error: null })
    try {
      const response = await fetch('/api/cover-letters', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, format })
      })
      
      if (!response.ok) {
        throw new Error('Failed to create cover letter')
      }
      
      const data = await response.json()
      const newCoverLetter = data.coverLetter
      
      set((state) => ({
        coverLetters: [...state.coverLetters, newCoverLetter],
        currentCoverLetterId: newCoverLetter.id,
        currentCoverLetter: newCoverLetter,
        isLoading: false
      }))
      
      return newCoverLetter
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false })
      return null
    }
  },

  fetchCoverLetter: async (id: string) => {
    set({ isLoading: true, error: null })
    try {
      const response = await fetch(`/api/cover-letters/${id}`)
      
      if (!response.ok) {
        throw new Error('Failed to fetch cover letter')
      }
      
      const data = await response.json()
      const coverLetter = data.coverLetter
      
      set((state) => ({
        currentCoverLetterId: id,
        currentCoverLetter: coverLetter,
        coverLetters: state.coverLetters.map(cl => cl.id === id ? coverLetter : cl),
        isLoading: false
      }))
      
      return coverLetter
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false })
      return null
    }
  },

  updateCoverLetter: async (id: string, data: Partial<CoverLetter>) => {
    try {
      const response = await fetch(`/api/cover-letters/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      
      if (!response.ok) {
        throw new Error('Failed to update cover letter')
      }
      
      const result = await response.json()
      const updatedCoverLetter = result.coverLetter
      
      set((state) => ({
        currentCoverLetter: state.currentCoverLetterId === id ? updatedCoverLetter : state.currentCoverLetter,
        coverLetters: state.coverLetters.map(cl => cl.id === id ? updatedCoverLetter : cl)
      }))
      
      return updatedCoverLetter
    } catch (error) {
      set({ error: (error as Error).message })
      return null
    }
  },

  deleteCoverLetter: async (id: string) => {
    try {
      const response = await fetch(`/api/cover-letters/${id}`, {
        method: 'DELETE'
      })
      
      if (!response.ok) {
        throw new Error('Failed to delete cover letter')
      }
      
      set((state) => {
        const remaining = state.coverLetters.filter(cl => cl.id !== id)
        return {
          coverLetters: remaining,
          currentCoverLetterId: state.currentCoverLetterId === id ? null : state.currentCoverLetterId,
          currentCoverLetter: state.currentCoverLetterId === id ? null : state.currentCoverLetter
        }
      })
      
      return true
    } catch (error) {
      set({ error: (error as Error).message })
      return false
    }
  },

  setCurrentCoverLetter: (id: string) => {
    set((state) => ({
      currentCoverLetterId: id,
      currentCoverLetter: state.coverLetters.find(cl => cl.id === id) || null
    }))
  },

  updateSenderInfo: async (info: SenderInfo) => {
    const { currentCoverLetterId, updateCoverLetter } = get()
    if (!currentCoverLetterId) return
    
    await updateCoverLetter(currentCoverLetterId, { sender_info: info })
  },

  updateRecipientInfo: async (info: RecipientInfo) => {
    const { currentCoverLetterId, updateCoverLetter } = get()
    if (!currentCoverLetterId) return
    
    await updateCoverLetter(currentCoverLetterId, { recipient_info: info })
  },

  updateContent: async (content: CoverLetterContent) => {
    const { currentCoverLetterId, updateCoverLetter } = get()
    if (!currentCoverLetterId) return
    
    await updateCoverLetter(currentCoverLetterId, { content })
  },

  updateFormat: async (format: 'block' | 'indented' | 'professional') => {
    const { currentCoverLetterId, updateCoverLetter } = get()
    if (!currentCoverLetterId) return
    
    await updateCoverLetter(currentCoverLetterId, { format })
  },

  updateTitle: async (title: string) => {
    const { currentCoverLetterId, updateCoverLetter } = get()
    if (!currentCoverLetterId) return
    
    await updateCoverLetter(currentCoverLetterId, { title })
  }
}))