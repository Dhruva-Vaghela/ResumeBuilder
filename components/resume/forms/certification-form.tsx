'use client'

import { useResumeStore } from '@/lib/store/resume-store-backend'
import { Certification } from '@/lib/types/resume'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Plus, Trash2, ExternalLink, Info } from 'lucide-react'
import { useDebounce } from '@/hooks/use-debounce'
import { MonthYearPicker } from '@/components/ui/date-picker'
import { COMMON_CERTIFICATION_ISSUERS } from '@/lib/constants/certifications'

export function CertificationForm() {
  const resume = useResumeStore((state) => state.currentResume)
  const updateCertifications = useResumeStore((state) => state.updateCertifications)

  if (!resume) return null

  const certifications = resume.certifications || []

  // Debounced function to update backend
  const debouncedUpdateCertifications = useDebounce((updatedCertifications: Certification[]) => {
    updateCertifications(updatedCertifications)
  }, 400)

  const handleAddCertification = () => {
    const newCert: Certification = {
      id: Math.random().toString(36).substr(2, 9),
      name: '',
      issuer: '',
      date: '',
      expiryDate: '',
      link: '',
    }
    updateCertifications([...certifications, newCert])
  }

  const handleUpdateCertification = (id: string, updates: Partial<Certification>) => {
    const updatedCertifications = certifications.map(cert => 
      cert.id === id ? { ...cert, ...updates } : cert
    )
    debouncedUpdateCertifications(updatedCertifications)
  }

  const handleDeleteCertification = (id: string) => {
    const filteredCertifications = certifications.filter(cert => cert.id !== id)
    updateCertifications(filteredCertifications)
  }

  return (
    <div className="space-y-4">
      {certifications.map((cert) => (
        <Card key={cert.id} className="p-6">
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <Label>Certification Name *</Label>
              <Input
                value={cert.name}
                onChange={(e) => handleUpdateCertification(cert.id, { name: e.target.value })}
                placeholder="e.g., AWS Certified Solutions Architect"
              />
            </div>
            <div>
              <Label>Issuing Organization *</Label>
              <Input
                value={cert.issuer}
                onChange={(e) => handleUpdateCertification(cert.id, { issuer: e.target.value })}
                placeholder="e.g., Amazon Web Services"
                list={`issuers-${cert.id}`}
              />
              <datalist id={`issuers-${cert.id}`}>
                {COMMON_CERTIFICATION_ISSUERS.map((issuer) => (
                  <option key={issuer} value={issuer} />
                ))}
              </datalist>
            </div>
            <div>
              <Label>Issue Date</Label>
              <MonthYearPicker
                value={cert.date}
                onChange={(value) => handleUpdateCertification(cert.id, { date: value })}
                placeholder="Select issue date"
              />
            </div>
            <div>
              <Label>Expiry Date (Optional)</Label>
              <MonthYearPicker
                value={cert.expiryDate || ''}
                onChange={(value) => handleUpdateCertification(cert.id, { expiryDate: value })}
                placeholder="Select expiry date"
              />
            </div>
            <div className="md:col-span-2">
              <Label>Credential URL (Optional)</Label>
              <div className="flex gap-2">
                <Input
                  value={cert.link || ''}
                  onChange={(e) => handleUpdateCertification(cert.id, { link: e.target.value })}
                  placeholder="https://credential-url.com"
                />
                {cert.link && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.open(cert.link, '_blank')}
                    className="shrink-0"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>

          <Button
            variant="destructive"
            size="sm"
            onClick={() => handleDeleteCertification(cert.id)}
            className="gap-2"
          >
            <Trash2 className="w-4 h-4" />
            Delete Certification
          </Button>
        </Card>
      ))}

      <Button onClick={handleAddCertification} className="gap-2 w-full">
        <Plus className="w-4 h-4" />
        Add Certification
      </Button>

      {certifications.length === 0 && (
        <Card className="p-8 text-center">
          <p className="text-muted-foreground mb-4">No certifications added yet</p>
          <Button onClick={handleAddCertification} className="gap-2">
            <Plus className="w-4 h-4" />
            Add Your First Certification
          </Button>
        </Card>
      )}

      <div className="p-4 bg-blue-50 rounded-lg text-sm text-blue-900">
        <div className="flex items-start gap-2">
          <Info className="w-4 h-4 mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold mb-2">💡 Tips for Certifications:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Include relevant industry certifications that match your target role</li>
              <li>Add the credential URL if available for verification</li>
              <li>List certifications in reverse chronological order (most recent first)</li>
              <li>Include both technical and professional certifications</li>
              <li>Add expiry dates for certifications that expire to show they're current</li>
              <li>Popular categories: Cloud (AWS, Azure), Security (CISSP), Project Management (PMP)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}