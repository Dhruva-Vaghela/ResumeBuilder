import { create } from 'zustand'

export interface CoverLetterData {
  id: string
  title: string
  format: 'block' | 'indented' | 'professional'
  yourName: string
  yourEmail: string
  yourPhone: string
  yourLocation: string
  companyName: string
  companyLocation: string
  recipientName: string
  recipientTitle: string
  jobTitle: string
  openingParagraph: string
  bodyParagraph1: string
  bodyParagraph2: string
  closingParagraph: string
  keySkills: string[]
  lastModified: string
}

interface CoverLetterStore {
  coverLetters: CoverLetterData[]
  currentId: string | null
  currentLetter: CoverLetterData | null

  createCoverLetter: (title: string, format: CoverLetterData['format']) => void
  setCurrentCoverLetter: (id: string) => void
  deleteCoverLetter: (id: string) => void
  duplicateCoverLetter: (id: string) => void
  updateCoverLetter: (data: Partial<CoverLetterData>) => void
}

const defaultCoverLetter = (title: string, format: CoverLetterData['format'] = 'professional'): CoverLetterData => ({
  id: Math.random().toString(36).substr(2, 9),
  title,
  format,
  yourName: '',
  yourEmail: '',
  yourPhone: '',
  yourLocation: '',
  companyName: '',
  companyLocation: '',
  recipientName: '',
  recipientTitle: '',
  jobTitle: '',
  openingParagraph: '',
  bodyParagraph1: '',
  bodyParagraph2: '',
  closingParagraph: '',
  keySkills: [],
  lastModified: new Date().toISOString(),
})

export const useCoverLetterStore = create<CoverLetterStore>((set) => ({
  coverLetters: [],
  currentId: null,
  currentLetter: null,

  createCoverLetter: (title: string, format: CoverLetterData['format']) => {
    const newLetter = defaultCoverLetter(title, format)
    set((state) => ({
      coverLetters: [...state.coverLetters, newLetter],
      currentId: newLetter.id,
      currentLetter: newLetter,
    }))
  },

  setCurrentCoverLetter: (id: string) => {
    set((state) => ({
      currentId: id,
      currentLetter: state.coverLetters.find((cl) => cl.id === id) || null,
    }))
  },

  deleteCoverLetter: (id: string) => {
    set((state) => {
      const remaining = state.coverLetters.filter((cl) => cl.id !== id)
      return {
        coverLetters: remaining,
        currentId: state.currentId === id ? remaining[0]?.id || null : state.currentId,
        currentLetter: state.currentId === id ? remaining[0] || null : state.currentLetter,
      }
    })
  },

  duplicateCoverLetter: (id: string) => {
    set((state) => {
      const original = state.coverLetters.find((cl) => cl.id === id)
      if (!original) return state
      const copy = { ...original, id: Math.random().toString(36).substr(2, 9), title: `${original.title} (Copy)` }
      return {
        coverLetters: [...state.coverLetters, copy],
        currentId: copy.id,
        currentLetter: copy,
      }
    })
  },

  updateCoverLetter: (data: Partial<CoverLetterData>) => {
    set((state) => {
      if (!state.currentLetter) return state
      const updated = { ...state.currentLetter, ...data, lastModified: new Date().toISOString() }
      return {
        currentLetter: updated,
        coverLetters: state.coverLetters.map((cl) => (cl.id === state.currentId ? updated : cl)),
      }
    })
  },
}))
