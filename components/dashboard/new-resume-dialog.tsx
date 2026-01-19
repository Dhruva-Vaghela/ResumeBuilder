'use client'

import { useState } from 'react'
import { useResumeStore } from '@/lib/store/resume-store-backend'
import { useRouter } from 'next/navigation'
import { RESUME_TEMPLATES } from '@/lib/data/resume-templates'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { toast } from 'sonner'

interface NewResumeDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function NewResumeDialog({ open, onOpenChange }: NewResumeDialogProps) {
  const [step, setStep] = useState<'name' | 'template'>('name')
  const [resumeTitle, setResumeTitle] = useState('')
  const [selectedTemplate, setSelectedTemplate] = useState('professional')
  const [isCreating, setIsCreating] = useState(false)
  const { createResume } = useResumeStore()
  const router = useRouter()

  const handleCreate = async () => {
    if (resumeTitle.trim()) {
      setIsCreating(true)
      try {
        const newResume = await createResume(resumeTitle, selectedTemplate)
        if (newResume) {
          router.push(`/dashboard/resume/${newResume.id}`)
          onOpenChange(false)
          setStep('name')
          setResumeTitle('')
          setSelectedTemplate('professional')
          toast.success('Resume created successfully!')
        }
      } catch (error) {
        toast.error('Failed to create resume')
      } finally {
        setIsCreating(false)
      }
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Create New Resume</DialogTitle>
          <DialogDescription>
            {step === 'name' ? 'Name your resume' : 'Choose a template'}
          </DialogDescription>
        </DialogHeader>

        {step === 'name' ? (
          <div className="space-y-4">
            <div>
              <Label htmlFor="resume-title">Resume Title</Label>
              <Input
                id="resume-title"
                placeholder="e.g., Senior Developer Resume"
                value={resumeTitle}
                onChange={(e) => setResumeTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && resumeTitle.trim()) {
                    setStep('template')
                  }
                }}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button onClick={() => setStep('template')} disabled={!resumeTitle.trim()}>
                Continue
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {RESUME_TEMPLATES.map((template) => (
                <Card
                  key={template.id}
                  className={`p-4 cursor-pointer transition-all ${
                    selectedTemplate === template.id ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => setSelectedTemplate(template.id)}
                >
                  <h3 className="font-semibold">{template.name}</h3>
                  <p className="text-sm text-muted-foreground">{template.description}</p>
                  <p className="text-xs mt-2">
                    <span className="inline-block px-2 py-1 rounded bg-secondary text-secondary-foreground">
                      {template.category.toUpperCase()}
                    </span>
                  </p>
                </Card>
              ))}
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setStep('name')}>
                Back
              </Button>
              <Button onClick={handleCreate} disabled={isCreating}>
                {isCreating ? 'Creating...' : 'Create Resume'}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
