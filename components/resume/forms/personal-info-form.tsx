'use client'

import { useResumeStore } from '@/lib/store/resume-store-backend'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useState, useEffect } from 'react'

export function PersonalInfoForm() {
  const resume = useResumeStore((state) => state.currentResume)
  const updatePersonalInfo = useResumeStore((state) => state.updatePersonalInfo)

  // Local state for immediate UI updates
  const [localPersonalInfo, setLocalPersonalInfo] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    portfolio: ''
  })

  // Update local state when resume changes
  useEffect(() => {
    if (resume?.personalInfo) {
      setLocalPersonalInfo({
        fullName: resume.personalInfo.fullName || '',
        email: resume.personalInfo.email || '',
        phone: resume.personalInfo.phone || '',
        location: resume.personalInfo.location || '',
        linkedin: resume.personalInfo.linkedin || '',
        portfolio: resume.personalInfo.portfolio || ''
      })
    }
  }, [resume?.personalInfo])

  if (!resume) return null

  const handleChange = (field: string, value: string) => {
    console.log('🔄 Updating personal info field:', field, 'with value:', value)
    console.log('📋 Current resume before update:', resume?.title, resume?.id)
    console.log('📋 Current personal info before update:', resume?.personalInfo)
    
    // Update local state immediately for responsive UI
    setLocalPersonalInfo(prev => ({
      ...prev,
      [field]: value
    }))
    
    // Get current personal info or create default structure
    const currentPersonalInfo = resume.personalInfo || {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      portfolio: ''
    }
    
    const updatedPersonalInfo = {
      ...currentPersonalInfo,
      [field]: value,
    }
    
    console.log('📝 Sending updated personal info to backend:', updatedPersonalInfo)
    
    // Update backend (async)
    updatePersonalInfo(updatedPersonalInfo)
      .then(() => {
        console.log('✅ Personal info update successful')
      })
      .catch(error => {
        console.error('❌ Failed to update personal info:', error)
        // Revert local state on error
        setLocalPersonalInfo(prev => ({
          ...prev,
          [field]: currentPersonalInfo[field as keyof typeof currentPersonalInfo] || ''
        }))
        alert('Failed to update personal information. Please try again.')
      })
  }

  return (
    <Card className="p-4 sm:p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        <div className="sm:col-span-2">
          <Label htmlFor="fullName">Full Name *</Label>
          <Input
            id="fullName"
            value={localPersonalInfo.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            placeholder="John Doe"
          />
        </div>

        <div>
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            value={localPersonalInfo.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="john@example.com"
          />
        </div>

        <div>
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            value={localPersonalInfo.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="(555) 123-4567"
          />
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor="location">Location</Label>
          <Input
            id="location"
            value={localPersonalInfo.location}
            onChange={(e) => handleChange('location', e.target.value)}
            placeholder="San Francisco, CA"
          />
        </div>

        <div>
          <Label htmlFor="linkedin">LinkedIn URL</Label>
          <Input
            id="linkedin"
            value={localPersonalInfo.linkedin}
            onChange={(e) => handleChange('linkedin', e.target.value)}
            placeholder="linkedin.com/in/johndoe"
          />
        </div>

        <div>
          <Label htmlFor="portfolio">Portfolio URL</Label>
          <Input
            id="portfolio"
            value={localPersonalInfo.portfolio}
            onChange={(e) => handleChange('portfolio', e.target.value)}
            placeholder="johndoe.com"
          />
        </div>
      </div>
    </Card>
  )
}
