'use client'

import { useResumeStore } from '@/lib/store/resume-store-backend'
import { Resume } from '@/lib/types/resume'

interface ResumePreviewProps {
  resume?: Resume
}

export function ResumePreview({ resume: propResume }: ResumePreviewProps) {
  const storeResume = useResumeStore((state) => state.currentResume)
  const resume = propResume || storeResume

  if (!resume) {
    return (
      <div className="p-8 text-center text-gray-500">
        <p>No resume data to preview</p>
      </div>
    )
  }

  return (
    <div className="p-8 font-serif text-sm leading-relaxed bg-white">
      {/* Header */}
      <div className="text-center mb-6 border-b pb-4">
        <h1 className="text-2xl font-bold">{resume.personalInfo?.fullName || 'Your Name'}</h1>
        <div className="text-xs space-y-0.5 mt-1">
          {resume.personalInfo?.email && <p>{resume.personalInfo.email}</p>}
          {resume.personalInfo?.phone && <p>{resume.personalInfo.phone}</p>}
          {resume.personalInfo?.location && <p>{resume.personalInfo.location}</p>}
          <div className="flex justify-center gap-2 text-xs">
            {resume.personalInfo?.linkedin && <span>{resume.personalInfo.linkedin}</span>}
            {resume.personalInfo?.portfolio && <span>•</span>}
            {resume.personalInfo?.portfolio && <span>{resume.personalInfo.portfolio}</span>}
          </div>
        </div>
      </div>

      {/* Professional Summary */}
      {resume.sections?.professionalSummary && resume.professionalSummary && (
        <div className="mb-4">
          <h2 className="text-sm font-bold uppercase border-b mb-2">Professional Summary</h2>
          <p className="text-xs leading-relaxed">{resume.professionalSummary}</p>
        </div>
      )}

      {/* Experience */}
      {resume.sections?.experience && resume.experience && resume.experience.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold uppercase border-b mb-2">Work Experience</h2>
          <div className="space-y-3">
            {resume.experience.map((exp) => (
              <div key={exp.id} className="text-xs">
                <div className="font-semibold">{exp.position}</div>
                <div className="flex justify-between text-xs">
                  <span>{exp.company}</span>
                  <span>
                    {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                {exp.bullets && exp.bullets.length > 0 && (
                  <ul className="mt-1 ml-4 space-y-0.5">
                    {exp.bullets.map((bullet, idx) => (
                      <li key={idx} className="list-disc text-xs">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {resume.sections?.education && resume.education && resume.education.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold uppercase border-b mb-2">Education</h2>
          <div className="space-y-2">
            {resume.education.map((edu) => (
              <div key={edu.id} className="text-xs">
                <div className="font-semibold">{edu.degree} in {edu.field}</div>
                <div className="flex justify-between">
                  <span>{edu.school}</span>
                  <span>{edu.endDate}</span>
                </div>
                {edu.gpa && <div className="text-xs">GPA: {edu.gpa}</div>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {resume.sections?.skills && resume.skills && resume.skills.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold uppercase border-b mb-2">Skills</h2>
          <p className="text-xs">{resume.skills.join(' • ')}</p>
        </div>
      )}

      {/* Projects */}
      {resume.sections?.projects && resume.projects && resume.projects.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold uppercase border-b mb-2">Projects</h2>
          <div className="space-y-2">
            {resume.projects.map((proj) => (
              <div key={proj.id} className="text-xs">
                <div className="font-semibold">{proj.name}</div>
                <p>{proj.description}</p>
                {proj.technologies && proj.technologies.length > 0 && (
                  <p className="text-xs">Technologies: {proj.technologies.join(', ')}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {resume.sections?.certifications && resume.certifications && resume.certifications.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold uppercase border-b mb-2">Certifications</h2>
          <ul className="text-xs space-y-1">
            {resume.certifications.map((cert) => (
              <li key={cert.id} className="list-disc list-inside">
                {cert.name} - {cert.issuer}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* ATS Score Badge */}
      {resume.atsScore && resume.atsScore > 0 && (
        <div className="mt-6 pt-4 border-t text-center">
          <div className="text-xs font-semibold">ATS Score: {resume.atsScore}/100</div>
        </div>
      )}
    </div>
  )
}
