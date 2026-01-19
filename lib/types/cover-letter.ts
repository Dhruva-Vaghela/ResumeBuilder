export interface SenderInfo {
  fullName: string
  email: string
  phone: string
  address: string
}

export interface RecipientInfo {
  companyName: string
  contactPerson: string
  contactTitle: string
  companyAddress: string
}

export interface CoverLetterContent {
  opening: string
  body1: string
  body2: string
  closing: string
  keySkills: string[]
}

export interface CoverLetter {
  id: string
  userId: string
  title: string
  format: 'block' | 'indented' | 'professional'
  senderInfo: SenderInfo
  recipientInfo: RecipientInfo
  content: CoverLetterContent
  createdAt: string
  updatedAt: string
}