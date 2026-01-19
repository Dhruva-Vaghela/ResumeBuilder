'use client'

import { useCoverLetterStore } from '@/lib/store/cover-letter-store'

export function CoverLetterPreview() {
  const letter = useCoverLetterStore((state) => state.currentLetter)

  if (!letter) return null

  const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })

  const renderContent = () => {
    if (letter.format === 'block') {
      return (
        <div className="space-y-4 text-justify">
          <p>{letter.openingParagraph}</p>
          <p>{letter.bodyParagraph1}</p>
          <p>{letter.bodyParagraph2}</p>
          <p>{letter.closingParagraph}</p>
        </div>
      )
    } else if (letter.format === 'indented') {
      return (
        <div className="space-y-4 text-justify">
          <p className="indent-8">{letter.openingParagraph}</p>
          <p className="indent-8">{letter.bodyParagraph1}</p>
          <p className="indent-8">{letter.bodyParagraph2}</p>
          <p className="indent-8">{letter.closingParagraph}</p>
        </div>
      )
    } else {
      return (
        <div className="space-y-5 text-justify">
          <p>{letter.openingParagraph}</p>
          <p>{letter.bodyParagraph1}</p>
          <p>{letter.bodyParagraph2}</p>
          <p>{letter.closingParagraph}</p>
        </div>
      )
    }
  }

  return (
    <div className="p-8 font-serif text-sm leading-relaxed bg-white">
      {/* Sender Address */}
      <div className="mb-6 text-xs">
        <p>{letter.yourName}</p>
        <p>{letter.yourLocation}</p>
        <p>{letter.yourEmail}</p>
        <p>{letter.yourPhone}</p>
      </div>

      {/* Date */}
      <div className="mb-6 text-xs">{today}</div>

      {/* Recipient Address */}
      <div className="mb-6 text-xs">
        <p>{letter.recipientName}</p>
        <p>{letter.recipientTitle}</p>
        <p>{letter.companyName}</p>
        <p>{letter.companyLocation}</p>
      </div>

      {/* Salutation */}
      <div className="mb-4 text-xs">
        <p>
          Dear{' '}
          {letter.recipientName
            ? `${letter.recipientName},`
            : letter.recipientTitle
              ? `${letter.recipientTitle},`
              : 'Hiring Manager,'}
        </p>
      </div>

      {/* Body */}
      {renderContent()}

      {/* Closing */}
      <div className="mt-6 text-xs">
        <p>Sincerely,</p>
        <div className="h-12" />
        <p>{letter.yourName}</p>
      </div>
    </div>
  )
}
