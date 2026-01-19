'use client'

import { useResumeStore } from '@/lib/store/resume-store-backend'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, X } from 'lucide-react'
import { useState, useEffect } from 'react'

export function SkillsForm() {
  const resume = useResumeStore((state) => state.currentResume)
  const updateSkills = useResumeStore((state) => state.updateSkills)
  
  const [newSkill, setNewSkill] = useState('')
  const [localSkills, setLocalSkills] = useState<string[]>([])

  // Update local state when resume changes
  useEffect(() => {
    if (resume?.skills) {
      setLocalSkills([...resume.skills])
    }
  }, [resume?.skills])

  if (!resume) return null

  const handleAddSkill = () => {
    if (newSkill.trim() && !localSkills.includes(newSkill.trim())) {
      const updatedSkills = [...localSkills, newSkill.trim()]
      
      // Update local state immediately
      setLocalSkills(updatedSkills)
      setNewSkill('')
      
      // Update backend (async)
      updateSkills(updatedSkills).catch(error => {
        console.error('❌ Failed to add skill:', error)
        // Revert local state on error
        setLocalSkills(localSkills)
        alert('Failed to add skill. Please try again.')
      })
    }
  }

  const handleRemoveSkill = (skillToRemove: string) => {
    const updatedSkills = localSkills.filter((s) => s !== skillToRemove)
    
    // Update local state immediately
    setLocalSkills(updatedSkills)
    
    // Update backend (async)
    updateSkills(updatedSkills).catch(error => {
      console.error('❌ Failed to remove skill:', error)
      // Revert local state on error
      setLocalSkills(localSkills)
      alert('Failed to remove skill. Please try again.')
    })
  }

  return (
    <Card className="p-6">
      <div className="space-y-6">
        <div>
          <Label htmlFor="new-skill">Add New Skill</Label>
          <div className="flex gap-2 mt-2">
            <Input
              id="new-skill"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  handleAddSkill()
                }
              }}
              placeholder="e.g., React, Python, Project Management"
            />
            <Button onClick={handleAddSkill} className="gap-2">
              <Plus className="w-4 h-4" />
              Add
            </Button>
          </div>
        </div>

        {localSkills.length > 0 && (
          <div>
            <Label className="mb-3 block">Your Skills ({localSkills.length})</Label>
            <div className="flex flex-wrap gap-2">
              {localSkills.map((skill) => (
                <Badge key={skill} variant="secondary" className="text-sm py-2 px-3 cursor-pointer hover:bg-destructive/20 group">
                  {skill}
                  <button
                    onClick={() => handleRemoveSkill(skill)}
                    className="ml-2 opacity-70 hover:opacity-100"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </div>
        )}

        <div className="p-4 bg-blue-50 rounded-lg text-sm text-blue-900">
          <p className="font-semibold mb-2">💡 Skills Tips:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Include both technical and soft skills</li>
            <li>List skills relevant to your target roles</li>
            <li>Aim for 8-15 skills for comprehensive coverage</li>
            <li>Order by importance or frequency of use</li>
          </ul>
        </div>
      </div>
    </Card>
  )
}
