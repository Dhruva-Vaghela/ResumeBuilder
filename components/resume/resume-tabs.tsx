'use client'

import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PersonalInfoForm } from './forms/personal-info-form'
import { SummaryForm } from './forms/summary-form'
import { ExperienceForm } from './forms/experience-form'
import { EducationForm } from './forms/education-form'
import { SkillsForm } from './forms/skills-form'
import { CertificationForm } from './forms/certification-form'
import { ATSScoreSection } from './ats-score-section'
import { JDMatcherSection } from './jd-matcher-section'
import { TemplateSelector } from './template-selector'

export function ResumeTabs() {
  const [activeTab, setActiveTab] = useState('personal')

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full max-w-4xl">
      <TabsList className="grid w-full grid-cols-4 sm:grid-cols-8 gap-1 h-auto p-1">
        <TabsTrigger value="personal" className="text-xs sm:text-sm px-2 sm:px-3 py-2">
          <span className="sm:hidden">Info</span>
          <span className="hidden sm:inline">Personal</span>
        </TabsTrigger>
        <TabsTrigger value="summary" className="text-xs sm:text-sm px-2 sm:px-3 py-2">Summary</TabsTrigger>
        <TabsTrigger value="experience" className="text-xs sm:text-sm px-2 sm:px-3 py-2">
          <span className="sm:hidden">Work</span>
          <span className="hidden sm:inline">Experience</span>
        </TabsTrigger>
        <TabsTrigger value="education" className="text-xs sm:text-sm px-2 sm:px-3 py-2">
          <span className="sm:hidden">Edu</span>
          <span className="hidden sm:inline">Education</span>
        </TabsTrigger>
        <TabsTrigger value="skills" className="text-xs sm:text-sm px-2 sm:px-3 py-2">Skills</TabsTrigger>
        <TabsTrigger value="certifications" className="text-xs sm:text-sm px-2 sm:px-3 py-2">
          <span className="sm:hidden">Cert</span>
          <span className="hidden sm:inline">Certifications</span>
        </TabsTrigger>
        <TabsTrigger value="ats" className="text-xs sm:text-sm px-2 sm:px-3 py-2 sm:col-span-1 col-span-2">
          <span className="sm:hidden">ATS</span>
          <span className="hidden sm:inline">ATS Score</span>
        </TabsTrigger>
        <TabsTrigger value="matcher" className="text-xs sm:text-sm px-2 sm:px-3 py-2 sm:col-span-1 col-span-2">
          <span className="sm:hidden">Match</span>
          <span className="hidden sm:inline">JD Match</span>
        </TabsTrigger>
      </TabsList>

      <TabsContent value="personal" className="space-y-4">
        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold">Personal Information</h2>
          <PersonalInfoForm />
        </div>
      </TabsContent>

      <TabsContent value="summary" className="space-y-4">
        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold">Professional Summary</h2>
          <SummaryForm />
        </div>
      </TabsContent>

      <TabsContent value="experience" className="space-y-4">
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
            <h2 className="text-xl sm:text-2xl font-bold">Work Experience</h2>
            <TemplateSelector />
          </div>
          <ExperienceForm />
        </div>
      </TabsContent>

      <TabsContent value="education" className="space-y-4">
        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold">Education</h2>
          <EducationForm />
        </div>
      </TabsContent>

      <TabsContent value="skills" className="space-y-4">
        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold">Skills</h2>
          <SkillsForm />
        </div>
      </TabsContent>

      <TabsContent value="certifications" className="space-y-4">
        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold">Certifications</h2>
          <CertificationForm />
        </div>
      </TabsContent>

      <TabsContent value="ats" className="space-y-4">
        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold">ATS Score & Analysis</h2>
          <ATSScoreSection />
        </div>
      </TabsContent>

      <TabsContent value="matcher" className="space-y-4">
        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold">Job Description Matcher</h2>
          <JDMatcherSection />
        </div>
      </TabsContent>
    </Tabs>
  )
}
