export interface ResumeTemplate {
  id: string
  name: string
  description: string
  category: 'ats' | 'modern'
  preview: string
}

export const RESUME_TEMPLATES: ResumeTemplate[] = [
  {
    id: 'professional',
    name: 'Professional',
    description: 'Clean, ATS-optimized single-column format perfect for corporate roles',
    category: 'ats',
    preview: 'Classic professional layout with clear sections',
  },
  {
    id: 'classic',
    name: 'Classic',
    description: 'Traditional resume format with emphasis on work experience',
    category: 'ats',
    preview: 'Traditional format with bold section headers',
  },
  {
    id: 'concise',
    name: 'Concise',
    description: 'Space-efficient layout ideal for early-career professionals',
    category: 'ats',
    preview: 'Compact design with minimal spacing',
  },
  {
    id: 'detailed',
    name: 'Detailed',
    description: 'Comprehensive layout for showcasing extensive experience',
    category: 'ats',
    preview: 'Detailed format with comprehensive bullet points',
  },
  {
    id: 'modern',
    name: 'Modern Minimal',
    description: 'Contemporary design with subtle styling, still ATS-safe',
    category: 'modern',
    preview: 'Modern minimal style with elegant typography',
  },
  {
    id: 'creative',
    name: 'Creative Professional',
    description: 'Balanced design for creative roles, maintains ATS compatibility',
    category: 'modern',
    preview: 'Creative yet professional layout',
  },
]

export const COVER_LETTER_FORMATS = [
  {
    id: 'block',
    name: 'Block Format',
    description: 'All text aligned to the left with no indentation',
  },
  {
    id: 'indented',
    name: 'Indented Format',
    description: 'First line of paragraphs indented',
  },
  {
    id: 'professional',
    name: 'Professional Format',
    description: 'Modern professional format with spaced paragraphs',
  },
]
