'use client'

import { useState } from 'react'
import { useCoverLetterStore } from '@/lib/store/cover-letter-store-backend'
import { useRouter } from 'next/navigation'
import { COVER_LETTER_FORMATS } from '@/lib/data/resume-templates'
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

interface NewCoverLetterDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function NewCoverLetterDialog({ open, onOpenChange }: NewCoverLetterDialogProps) {
  const [step, setStep] = useState<'name' | 'format'>('name')
  const [title, setTitle] = useState('')
  const [selectedFormat, setSelectedFormat] = useState<'block' | 'indented' | 'professional'>('professional')
  const [isCreating, setIsCreating] = useState(false)
  const { createCoverLetter } = useCoverLetterStore()
  const router = useRouter()

  const handleCreate = async () => {
    if (title.trim()) {
      setIsCreating(true)
      try {
        const newLetter = await createCoverLetter(title, selectedFormat)
        if (newLetter) {
          router.push(`/dashboard/cover-letter/${newLetter.id}`)
          onOpenChange(false)
          setStep('name')
          setTitle('')
          setSelectedFormat('professional')
          toast.success('Cover letter created successfully!')
        }
      } catch (error) {
        toast.error('Failed to create cover letter')
      } finally {
        setIsCreating(false)
      }
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Create New Cover Letter</DialogTitle>
          <DialogDescription>
            {step === 'name' ? 'Name your cover letter' : 'Choose a format'}
          </DialogDescription>
        </DialogHeader>

        {step === 'name' ? (
          <div className="space-y-4">
            <div>
              <Label htmlFor="letter-title">Cover Letter Title</Label>
              <Input
                id="letter-title"
                placeholder="e.g., Google Product Manager Application"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && title.trim()) {
                    setStep('format')
                  }
                }}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button onClick={() => setStep('format')} disabled={!title.trim()}>
                Continue
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-3">
              {COVER_LETTER_FORMATS.map((format) => (
                <Card
                  key={format.id}
                  className={`p-4 cursor-pointer transition-all ${
                    selectedFormat === format.id ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => setSelectedFormat(format.id as 'block' | 'indented' | 'professional')}
                >
                  <h3 className="font-semibold">{format.name}</h3>
                  <p className="text-sm text-muted-foreground">{format.description}</p>
                </Card>
              ))}
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setStep('name')}>
                Back
              </Button>
              <Button onClick={handleCreate} disabled={isCreating}>
                {isCreating ? 'Creating...' : 'Create Cover Letter'}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
