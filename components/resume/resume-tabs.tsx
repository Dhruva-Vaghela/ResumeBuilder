'use client'

import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PersonalInfoForm } from './forms/personal-info-form'
import { SummaryForm } from './forms/summary-form'
import { ExperienceForm } from './forms/experience-form'
import { EducationForm } from './forms/education-form'
import { SkillsForm } from './forms/skills-form'
import { ATSScoreSection } from './ats-score-section'
import { JDMatcherSection } from './jd-matcher-section'
import { TemplateSelector } from './template-selector'

export function ResumeTabs() {
  const [activeTab, setActiveTab] = useState('personal')

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full max-w-4xl">
      <TabsList className="grid w-full grid-cols-7">
        <TabsTrigger value="personal">Personal</TabsTrigger>
        <TabsTrigger value="summary">Summary</TabsTrigger>
        <TabsTrigger value="experience">Experience</TabsTrigger>
        <TabsTrigger value="education">Education</TabsTrigger>
        <TabsTrigger value="skills">Skills</TabsTrigger>
        <TabsTrigger value="ats">ATS Score</TabsTrigger>
        <TabsTrigger value="matcher">JD Match</TabsTrigger>
      </TabsList>

      <TabsContent value="personal" className="space-y-4">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Personal Information</h2>
          <PersonalInfoForm />
        </div>
      </TabsContent>

      <TabsContent value="summary" className="space-y-4">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Professional Summary</h2>
          <SummaryForm />
        </div>
      </TabsContent>

      <TabsContent value="experience" className="space-y-4">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Work Experience</h2>
            <TemplateSelector />
          </div>
          <ExperienceForm />
        </div>
      </TabsContent>

      <TabsContent value="education" className="space-y-4">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Education</h2>
          <EducationForm />
        </div>
      </TabsContent>

      <TabsContent value="skills" className="space-y-4">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Skills</h2>
          <SkillsForm />
        </div>
      </TabsContent>

      <TabsContent value="ats" className="space-y-4">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">ATS Score & Analysis</h2>
          <ATSScoreSection />
        </div>
      </TabsContent>

      <TabsContent value="matcher" className="space-y-4">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Job Description Matcher</h2>
          <JDMatcherSection />
        </div>
      </TabsContent>
    </Tabs>
  )
}
