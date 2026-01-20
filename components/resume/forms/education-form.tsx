'use client'

import { useResumeStore } from '@/lib/store/resume-store-backend'
import { Education } from '@/lib/types/resume'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Plus, Trash2 } from 'lucide-react'
import { useDebounce } from '@/hooks/use-debounce'
import { MonthYearPicker } from '@/components/ui/date-picker'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { DEGREE_OPTIONS } from '@/lib/constants/education'

export function EducationForm() {
  const resume = useResumeStore((state) => state.currentResume)
  const updateEducation = useResumeStore((state) => state.updateEducation)

  if (!resume) return null

  const education = resume.education || []

  // Debounced function to update backend
  const debouncedUpdateEducation = useDebounce((updatedEducation: Education[]) => {
    updateEducation(updatedEducation)
  }, 400)

  const handleAddEducation = () => {
    const newEdu: Education = {
      id: Math.random().toString(36).substr(2, 9),
      school: '',
      degree: '',
      field: '',
      location: '',
      startDate: '',
      endDate: '',
      gpa: '',
    }
    updateEducation([...education, newEdu])
  }

  const handleUpdateEducation = (id: string, updates: Partial<Education>) => {
    const updatedEducation = education.map(edu => 
      edu.id === id ? { ...edu, ...updates } : edu
    )
    debouncedUpdateEducation(updatedEducation)
  }

  const handleDeleteEducation = (id: string) => {
    const filteredEducation = education.filter(edu => edu.id !== id)
    updateEducation(filteredEducation)
  }

  return (
    <div className="space-y-4">
      {education.map((edu) => (
        <Card key={edu.id} className="p-6">
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <Label>School/University *</Label>
              <Input
                value={edu.school}
                onChange={(e) => handleUpdateEducation(edu.id, { school: e.target.value })}
                placeholder="University Name"
              />
            </div>
            <div>
              <Label>Degree *</Label>
              <Select
                value={edu.degree}
                onValueChange={(value) => handleUpdateEducation(edu.id, { degree: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select degree type" />
                </SelectTrigger>
                <SelectContent>
                  {DEGREE_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {edu.degree === 'other' && (
                <Input
                  className="mt-2"
                  value={edu.customDegree || ''}
                  onChange={(e) => handleUpdateEducation(edu.id, { customDegree: e.target.value })}
                  placeholder="Enter custom degree name"
                />
              )}
            </div>
            <div>
              <Label>Field of Study *</Label>
              <Input
                value={edu.field}
                onChange={(e) => handleUpdateEducation(edu.id, { field: e.target.value })}
                placeholder="e.g., Computer Science"
              />
            </div>
            <div>
              <Label>Location</Label>
              <Input
                value={edu.location || ''}
                onChange={(e) => handleUpdateEducation(edu.id, { location: e.target.value })}
                placeholder="City, State"
              />
            </div>
            <div>
              <Label>Start Date</Label>
              <MonthYearPicker
                value={edu.startDate}
                onChange={(value) => handleUpdateEducation(edu.id, { startDate: value })}
                placeholder="Select start date"
              />
            </div>
            <div>
              <Label>End Date</Label>
              <MonthYearPicker
                value={edu.endDate}
                onChange={(value) => handleUpdateEducation(edu.id, { endDate: value })}
                placeholder="Select end date"
              />
            </div>
            <div>
              <Label>GPA (Optional)</Label>
              <Input
                value={edu.gpa || ''}
                onChange={(e) => handleUpdateEducation(edu.id, { gpa: e.target.value })}
                placeholder="e.g., 3.8/4.0"
              />
            </div>
          </div>

          <Button
            variant="destructive"
            size="sm"
            onClick={() => handleDeleteEducation(edu.id)}
            className="gap-2"
          >
            <Trash2 className="w-4 h-4" />
            Delete Education
          </Button>
        </Card>
      ))}

      <Button onClick={handleAddEducation} className="gap-2 w-full">
        <Plus className="w-4 h-4" />
        Add Education
      </Button>

      {education.length === 0 && (
        <Card className="p-8 text-center">
          <p className="text-muted-foreground mb-4">No education added yet</p>
          <Button onClick={handleAddEducation} className="gap-2">
            <Plus className="w-4 h-4" />
            Add Your First Education
          </Button>
        </Card>
      )}
    </div>
  )
}
