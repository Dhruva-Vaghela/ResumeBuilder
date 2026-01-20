'use client'

import { useState } from 'react'
import { useResumeStore } from '@/lib/store/resume-store-backend'
import { Experience } from '@/lib/types/resume'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Plus, Trash2 } from 'lucide-react'
import { useDebounce } from '@/hooks/use-debounce'
import { MonthYearPicker } from '@/components/ui/date-picker'

export function ExperienceForm() {
  const resume = useResumeStore((state) => state.currentResume)
  const updateExperience = useResumeStore((state) => state.updateExperience)

  if (!resume) return null

  const experiences = resume.experience || []

  // Debounced function to update backend
  const debouncedUpdateExperience = useDebounce((updatedExperiences: Experience[]) => {
    updateExperience(updatedExperiences)
  }, 400)

  const handleAddExperience = () => {
    const newExp: Experience = {
      id: Math.random().toString(36).substr(2, 9),
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      bullets: [],
    }
    updateExperience([...experiences, newExp])
  }

  const handleUpdateExperience = (id: string, updates: Partial<Experience>) => {
    const updatedExperiences = experiences.map(exp => 
      exp.id === id ? { ...exp, ...updates } : exp
    )
    debouncedUpdateExperience(updatedExperiences)
  }

  const handleDeleteExperience = (id: string) => {
    const filteredExperiences = experiences.filter(exp => exp.id !== id)
    updateExperience(filteredExperiences)
  }

  const handleAddBullet = (expId: string) => {
    const exp = experiences.find(e => e.id === expId)
    if (exp) {
      const updatedBullets = [...(exp.bullets || []), '']
      handleUpdateExperience(expId, { bullets: updatedBullets })
    }
  }

  const handleUpdateBullet = (expId: string, bulletIndex: number, text: string) => {
    const exp = experiences.find(e => e.id === expId)
    if (exp) {
      const updatedBullets = [...(exp.bullets || [])]
      updatedBullets[bulletIndex] = text
      handleUpdateExperience(expId, { bullets: updatedBullets })
    }
  }

  const handleRemoveBullet = (expId: string, bulletIndex: number) => {
    const exp = experiences.find(e => e.id === expId)
    if (exp) {
      const updatedBullets = (exp.bullets || []).filter((_, index) => index !== bulletIndex)
      handleUpdateExperience(expId, { bullets: updatedBullets })
    }
  }

  return (
    <div className="space-y-4">
      {experiences.map((exp) => (
        <Card key={exp.id} className="p-6">
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <Label>Company *</Label>
              <Input
                value={exp.company}
                onChange={(e) => handleUpdateExperience(exp.id, { company: e.target.value })}
                placeholder="Company Name"
              />
            </div>
            <div>
              <Label>Position *</Label>
              <Input
                value={exp.position}
                onChange={(e) => handleUpdateExperience(exp.id, { position: e.target.value })}
                placeholder="Job Title"
              />
            </div>
            <div>
              <Label>Location</Label>
              <Input
                value={exp.location || ''}
                onChange={(e) => handleUpdateExperience(exp.id, { location: e.target.value })}
                placeholder="City, State"
              />
            </div>
            <div className="flex items-center gap-2">
              <Checkbox
                id={`current-${exp.id}`}
                checked={exp.current}
                onCheckedChange={(checked) =>
                  handleUpdateExperience(exp.id, { current: Boolean(checked) })
                }
              />
              <Label htmlFor={`current-${exp.id}`}>I currently work here</Label>
            </div>
            <div>
              <Label>Start Date</Label>
              <MonthYearPicker
                value={exp.startDate}
                onChange={(value) => handleUpdateExperience(exp.id, { startDate: value })}
                placeholder="Select start date"
              />
            </div>
            <div>
              <Label>End Date</Label>
              <MonthYearPicker
                value={exp.endDate}
                onChange={(value) => handleUpdateExperience(exp.id, { endDate: value })}
                placeholder={exp.current ? 'Present' : 'Select end date'}
                disabled={exp.current}
              />
            </div>
          </div>

          {/* Bullets */}
          <div className="space-y-2 mb-4">
            <Label>Achievement Bullets</Label>
            {(exp.bullets || []).map((bullet, index) => (
              <div key={index} className="flex gap-2">
                <Textarea
                  value={bullet}
                  onChange={(e) => handleUpdateBullet(exp.id, index, e.target.value)}
                  placeholder="• Start with action verb and include quantifiable results (e.g., 'Increased sales by 25%')"
                  rows={2}
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleRemoveBullet(exp.id, index)}
                  className="mt-2"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
            <Button variant="outline" size="sm" onClick={() => handleAddBullet(exp.id)} className="gap-2">
              <Plus className="w-4 h-4" />
              Add Bullet Point
            </Button>
          </div>

          <Button
            variant="destructive"
            size="sm"
            onClick={() => handleDeleteExperience(exp.id)}
            className="gap-2"
          >
            <Trash2 className="w-4 h-4" />
            Delete Experience
          </Button>
        </Card>
      ))}

      <Button onClick={handleAddExperience} className="gap-2 w-full">
        <Plus className="w-4 h-4" />
        Add Work Experience
      </Button>

      {experiences.length === 0 && (
        <Card className="p-8 text-center">
          <p className="text-muted-foreground mb-4">No work experience added yet</p>
          <Button onClick={handleAddExperience} className="gap-2">
            <Plus className="w-4 h-4" />
            Add Your First Experience
          </Button>
        </Card>
      )}
    </div>
  )
}
