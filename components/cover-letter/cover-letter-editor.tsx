'use client'

import { useCoverLetterStore } from '@/lib/store/cover-letter-store'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useDebounce } from '@/hooks/use-debounce'

export function CoverLetterEditor() {
  const letter = useCoverLetterStore((state) => state.currentLetter)
  const updateLetter = useCoverLetterStore((state) => state.updateCoverLetter)

  // Debounced update function to reduce API calls
  const debouncedUpdateLetter = useDebounce((updates: any) => {
    updateLetter(updates)
  }, 400)

  if (!letter) return null

  return (
    <Tabs defaultValue="sender" className="w-full max-w-4xl">
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="sender">Your Info</TabsTrigger>
        <TabsTrigger value="recipient">Recipient</TabsTrigger>
        <TabsTrigger value="content">Content</TabsTrigger>
        <TabsTrigger value="skills">Skills</TabsTrigger>
      </TabsList>

      <TabsContent value="sender" className="space-y-4">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Your Information</h2>
          <Card className="p-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="your-name">Your Name</Label>
                <Input
                  id="your-name"
                  value={letter.yourName}
                  onChange={(e) => debouncedUpdateLetter({ yourName: e.target.value })}
                  placeholder="John Doe"
                />
              </div>
              <div>
                <Label htmlFor="your-email">Your Email</Label>
                <Input
                  id="your-email"
                  value={letter.yourEmail}
                  onChange={(e) => debouncedUpdateLetter({ yourEmail: e.target.value })}
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <Label htmlFor="your-phone">Your Phone</Label>
                <Input
                  id="your-phone"
                  value={letter.yourPhone}
                  onChange={(e) => debouncedUpdateLetter({ yourPhone: e.target.value })}
                  placeholder="(555) 123-4567"
                />
              </div>
              <div>
                <Label htmlFor="your-location">Your Location</Label>
                <Input
                  id="your-location"
                  value={letter.yourLocation}
                  onChange={(e) => debouncedUpdateLetter({ yourLocation: e.target.value })}
                  placeholder="San Francisco, CA"
                />
              </div>
            </div>
          </Card>
        </div>
      </TabsContent>

      <TabsContent value="recipient" className="space-y-4">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Recipient Information</h2>
          <Card className="p-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="company">Company Name</Label>
                <Input
                  id="company"
                  value={letter.companyName}
                  onChange={(e) => debouncedUpdateLetter({ companyName: e.target.value })}
                  placeholder="Acme Corporation"
                />
              </div>
              <div>
                <Label htmlFor="company-location">Company Location</Label>
                <Input
                  id="company-location"
                  value={letter.companyLocation}
                  onChange={(e) => debouncedUpdateLetter({ companyLocation: e.target.value })}
                  placeholder="New York, NY"
                />
              </div>
              <div>
                <Label htmlFor="recipient-name">Recipient Name</Label>
                <Input
                  id="recipient-name"
                  value={letter.recipientName}
                  onChange={(e) => debouncedUpdateLetter({ recipientName: e.target.value })}
                  placeholder="Jane Smith"
                />
              </div>
              <div>
                <Label htmlFor="recipient-title">Recipient Title</Label>
                <Input
                  id="recipient-title"
                  value={letter.recipientTitle}
                  onChange={(e) => debouncedUpdateLetter({ recipientTitle: e.target.value })}
                  placeholder="Hiring Manager"
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="job-title">Job Title</Label>
                <Input
                  id="job-title"
                  value={letter.jobTitle}
                  onChange={(e) => debouncedUpdateLetter({ jobTitle: e.target.value })}
                  placeholder="Senior Product Manager"
                />
              </div>
            </div>
          </Card>
        </div>
      </TabsContent>

      <TabsContent value="content" className="space-y-4">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Letter Content</h2>
          <Card className="p-6 space-y-4">
            <div>
              <Label htmlFor="opening">Opening Paragraph</Label>
              <Textarea
                id="opening"
                value={letter.openingParagraph}
                onChange={(e) => debouncedUpdateLetter({ openingParagraph: e.target.value })}
                placeholder="Express your interest in the position..."
                rows={4}
              />
            </div>

            <div>
              <Label htmlFor="body1">Body Paragraph 1 - Your Experience</Label>
              <Textarea
                id="body1"
                value={letter.bodyParagraph1}
                onChange={(e) => debouncedUpdateLetter({ bodyParagraph1: e.target.value })}
                placeholder="Highlight your relevant experience and skills..."
                rows={4}
              />
            </div>

            <div>
              <Label htmlFor="body2">Body Paragraph 2 - Your Value</Label>
              <Textarea
                id="body2"
                value={letter.bodyParagraph2}
                onChange={(e) => debouncedUpdateLetter({ bodyParagraph2: e.target.value })}
                placeholder="Explain why you're a great fit for this role..."
                rows={4}
              />
            </div>

            <div>
              <Label htmlFor="closing">Closing Paragraph</Label>
              <Textarea
                id="closing"
                value={letter.closingParagraph}
                onChange={(e) => debouncedUpdateLetter({ closingParagraph: e.target.value })}
                placeholder="Express enthusiasm and call to action..."
                rows={3}
              />
            </div>
          </Card>
        </div>
      </TabsContent>

      <TabsContent value="skills" className="space-y-4">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Key Skills to Highlight</h2>
          <Card className="p-6">
            <Label htmlFor="skills">Skills (comma-separated)</Label>
            <Textarea
              id="skills"
              value={letter.keySkills.join(', ')}
              onChange={(e) =>
                debouncedUpdateLetter({
                  keySkills: e.target.value.split(',').map((s) => s.trim()),
                })
              }
              placeholder="React, Project Management, Leadership, Communication"
              rows={4}
            />
            <p className="text-xs text-muted-foreground mt-2">
              These skills will be referenced in your letter to show alignment with the job.
            </p>
          </Card>
        </div>
      </TabsContent>
    </Tabs>
  )
}
