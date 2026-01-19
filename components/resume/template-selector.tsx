'use client'

import { useResumeStore } from '@/lib/store/resume-store-backend'
import { RESUME_TEMPLATES } from '@/lib/data/resume-templates'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { Layout } from 'lucide-react'

export function TemplateSelector() {
  const resume = useResumeStore((state) => state.currentResume)
  const changeTemplate = useResumeStore((state) => state.changeTemplate)

  if (!resume) return null

  const currentTemplate = RESUME_TEMPLATES.find((t) => t.id === resume.template)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="gap-2 bg-transparent">
          <Layout className="w-4 h-4" />
          {currentTemplate?.name || 'Change Template'}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>ATS Templates</DropdownMenuLabel>
        {RESUME_TEMPLATES.filter((t) => t.category === 'ats').map((template) => (
          <DropdownMenuItem
            key={template.id}
            onClick={() => changeTemplate(template.id)}
            className={resume.template === template.id ? 'bg-secondary' : ''}
          >
            <div>
              <div className="font-semibold">{template.name}</div>
              <div className="text-xs text-muted-foreground">{template.description}</div>
            </div>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Modern Templates</DropdownMenuLabel>
        {RESUME_TEMPLATES.filter((t) => t.category === 'modern').map((template) => (
          <DropdownMenuItem
            key={template.id}
            onClick={() => changeTemplate(template.id)}
            className={resume.template === template.id ? 'bg-secondary' : ''}
          >
            <div>
              <div className="font-semibold">{template.name}</div>
              <div className="text-xs text-muted-foreground">{template.description}</div>
            </div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
