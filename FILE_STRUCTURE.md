# ResumeForge - File Structure Reference

Complete file organization and what each file contains.

## 📁 Root Level

```
/
├── app/                          # Next.js app router
├── components/                   # React components
├── lib/                          # Utilities, stores, data
├── public/                       # Static assets (icons, fonts)
├── node_modules/               # Dependencies
├── .git/                        # Git repository
├── .gitignore                   # Git ignore rules
├── next.config.mjs              # Next.js configuration
├── package.json                 # Dependencies & scripts
├── tsconfig.json                # TypeScript configuration
├── README.md                    # Main documentation (242 lines)
├── QUICKSTART.md                # User guide (326 lines)
├── IMPLEMENTATION_GUIDE.md      # Architecture guide (625 lines)
├── PROJECT_SUMMARY.md           # Project inventory (478 lines)
└── FILE_STRUCTURE.md            # This file
```

---

## 📂 `/app` - Next.js App Router

```
/app
├── layout.tsx                   # Root layout with metadata & analytics
├── page.tsx                     # Landing page (hero, features, CTA)
├── globals.css                  # Global styles & Tailwind theme
│
└── /dashboard                   # Dashboard section
    ├── layout.tsx               # Dashboard layout (sidebar + main)
    ├── page.tsx                 # Dashboard main page (resumes & letters list)
    │
    ├── /resume
    │   └── /[id]
    │       └── page.tsx         # Resume editor page (split view: editor + preview)
    │
    ├── /cover-letter
    │   └── /[id]
    │       └── page.tsx         # Cover letter editor page (split view)
    │
    └── /ats-tool
        └── page.tsx             # Standalone ATS keyword analyzer
```

### File Details

**`app/layout.tsx`** (45 lines)
- Root metadata (title, description, icons)
- Analytics integration
- Vercel Analytics

**`app/page.tsx`** (163 lines)
- Landing page with hero section
- Feature showcase (6 cards)
- How it works section (4 steps)
- CTA sections
- Footer

**`app/globals.css`** (126 lines)
- Tailwind CSS imports
- Design token definitions (colors, shadows)
- Custom variants for dark mode
- Base styles

**`app/dashboard/layout.tsx`** (14 lines)
- Flex layout: sidebar + main
- Client component wrapper

**`app/dashboard/page.tsx`** (94 lines)
- Resume list with empty state
- Cover letter list with empty state
- New resume/letter dialogs
- Dashboard header

**`app/dashboard/resume/[id]/page.tsx`** (70 lines)
- Dynamic resume editor page
- Header with back button & export
- 2-column layout: editor (left) + preview (right)
- Hooks for loading resume into state

**`app/dashboard/cover-letter/[id]/page.tsx`** (69 lines)
- Dynamic cover letter editor page
- Header with back button & export
- 2-column layout: editor (left) + preview (right)
- Similar to resume editor structure

**`app/dashboard/ats-tool/page.tsx`** (148 lines)
- Standalone ATS analyzer
- Job description paste area
- Keyword extraction results
- Technical & soft skills display
- Copy keywords button
- Back button to dashboard

---

## 🧩 `/components` - React Components

### **`/components/dashboard`** - Dashboard UI

**`sidebar.tsx`** (56 lines)
- Logo & brand
- Navigation items (Dashboard, Resumes, Letters, ATS)
- Settings button
- Lucide icons for each item

**`resume-card.tsx`** (97 lines)
- Resume card component
- Shows title, last modified date
- Experience & skills count
- ATS score progress bar
- Duplicate & delete dropdown menu
- Edit button with link

**`cover-letter-card.tsx`** (81 lines)
- Cover letter card component
- Shows title, last modified date
- Company & position info
- Duplicate & delete dropdown menu
- Edit button with link

**`new-resume-dialog.tsx`** (110 lines)
- 2-step dialog
- Step 1: Enter resume title
- Step 2: Choose template (6 options shown in grid)
- Creates resume & navigates to editor

**`new-cover-letter-dialog.tsx`** (105 lines)
- 2-step dialog
- Step 1: Enter letter title
- Step 2: Choose format (3 options)
- Creates letter & navigates to editor

---

### **`/components/resume`** - Resume Editor Components

**`resume-tabs.tsx`** (83 lines)
- 7 tabs: Personal, Summary, Experience, Education, Skills, ATS Score, JD Match
- Imports all form components
- Main editor interface

**`resume-preview.tsx`** (130 lines)
- Real-time resume preview
- Renders based on current template
- Shows all sections (header, summary, experience, education, skills, etc.)
- ATS score badge at bottom

**`template-selector.tsx`** (64 lines)
- Dropdown menu for template selection
- Groups by ATS vs Modern templates
- Shows selected template
- Triggers changeTemplate action

**`ats-score-section.tsx`** (113 lines)
- Displays main ATS score (0-100)
- Score breakdown by section (5 categories)
- Actionable suggestions list
- ATS best practices guide

**`jd-matcher-section.tsx`** (191 lines)
- Job description textarea
- Analyze button
- Skills match score percentage
- Matched technical skills (green badges)
- Missing technical skills (red badges)
- Matched soft skills (green badges)
- Missing soft skills (red badges)
- Recommendations based on missing keywords

---

### **`/components/resume/forms`** - Resume Form Components

**`personal-info-form.tsx`** (88 lines)
- Full name, email, phone, location
- LinkedIn URL, Portfolio URL
- 2-column grid layout
- Updates via handleChange

**`summary-form.tsx`** (46 lines)
- Professional summary textarea
- Word count display
- Tips for strong summary
- Placeholder text

**`experience-form.tsx`** (168 lines)
- Company, position, start/end dates
- Currently working checkbox
- Achievement bullets (add/remove)
- Add bullet button
- Delete experience button
- Dynamic bullet management

**`education-form.tsx`** (96 lines)
- School/university name
- Degree, field of study
- Graduation date, GPA (optional)
- Add/delete education
- Grid layout for multiple entries

**`skills-form.tsx`** (87 lines)
- Input field for new skill
- Add button
- Skills display as badges with remove (×) button
- Skills tips section
- Empty state handling

---

### **`/components/cover-letter`** - Cover Letter Editor

**`cover-letter-editor.tsx`** (202 lines)
- 4 tabs: Your Info, Recipient, Content, Skills
- Tab 1: Name, email, phone, location
- Tab 2: Company name, location, recipient name/title, job title
- Tab 3: 4 textarea paragraphs (opening, body1, body2, closing)
- Tab 4: Skills comma-separated input
- All fields update store via updateLetter

**`cover-letter-preview.tsx`** (88 lines)
- Displays formatted cover letter
- Renders based on selected format (block/indented/professional)
- Includes sender address, date, recipient address
- Dynamic salutation
- Formatted paragraphs
- Closing with signature area

---

## 📚 `/lib` - Utilities, Stores, Data

### **`/lib/store`** - Zustand State Management

**`resume-store.ts`** (384 lines)
- `ResumeData` interface (all resume fields)
- `ExperienceItem`, `EducationItem`, `ProjectItem` interfaces
- `ResumeStore` interface with all actions
- `useResumeStore` hook with create/update/delete/reorder logic
- Default resume factory function

**`cover-letter-store.ts`** (113 lines)
- `CoverLetterData` interface
- `CoverLetterStore` interface with all actions
- `useCoverLetterStore` hook
- Default cover letter factory function

---

### **`/lib/utils`** - Utility Functions

**`ats-calculator.ts`** (259 lines)
- `calculateATSScore(resume)` function
  - Returns: { score, breakdown, suggestions }
  - Calculates points for each section
  - Generates actionable suggestions
  - Returns 0-100 score

- `extractKeywordsFromJD(jobDescription)` function
  - Technical skills extraction
  - Soft skills extraction
  - Returns: { technical: [], soft: [] }

- Technical keywords pool (40+ keywords)
- Soft skills pool (20+ keywords)

**`utils.ts`** (auto-generated)
- `cn()` utility for conditional Tailwind classes
- Other helper utilities

---

### **`/lib/data`** - Data & Constants

**`resume-templates.ts`** (71 lines)
- `ResumeTemplate` interface
- `RESUME_TEMPLATES` array with 6 templates
  - Professional (ATS)
  - Classic (ATS)
  - Concise (ATS)
  - Detailed (ATS)
  - Modern Minimal (Modern)
  - Creative Professional (Modern)
- `COVER_LETTER_FORMATS` array with 3 formats
  - Block
  - Indented
  - Professional

---

## 🎨 `/components/ui` - shadcn/ui Components (Pre-existing)

Already provided by v0. Key ones used:

```
/components/ui
├── button.tsx               # Button component
├── card.tsx                 # Card container
├── input.tsx                # Text input
├── textarea.tsx             # Textarea
├── label.tsx                # Form label
├── checkbox.tsx             # Checkbox
├── badge.tsx                # Badge/tag
├── tabs.tsx                 # Tabs container
├── dialog.tsx               # Modal dialog
├── dropdown-menu.tsx        # Dropdown menu
├── table.tsx                # Table (for future)
├── progress.tsx             # Progress bar (for ATS score)
└── [other components...]
```

---

## 📊 File Count & Lines Summary

### Components by Category
```
Dashboard:        5 files (~330 lines)
Resume Forms:     5 files (~485 lines)
Resume UI:        4 files (~360 lines)
Cover Letter:     2 files (~290 lines)
Total:            16 component files (~1,465 lines)
```

### Logic & State
```
Stores:           2 files (~500 lines)
Utilities:        2 files (~330 lines)
Data:             1 file (~70 lines)
Total:            5 files (~900 lines)
```

### Pages
```
Pages:            5 files (~396 lines)
Layouts:          1 file (~45 lines)
Styles:           1 file (~126 lines)
Total:            7 files (~567 lines)
```

### Documentation
```
README.md:                242 lines
IMPLEMENTATION_GUIDE.md:  625 lines
QUICKSTART.md:            326 lines
PROJECT_SUMMARY.md:       478 lines
FILE_STRUCTURE.md:        ~250 lines
Total:                    ~1,900 lines
```

### Grand Total
```
React Components:    ~2,400 LOC
Logic & State:       ~900 LOC
Pages & Layouts:     ~567 LOC
Documentation:       ~1,900 LOC
--------------------
TOTAL:              ~5,767 LOC
```

---

## 🔍 Key File Relationships

### Resume Builder Flow
```
app/dashboard/resume/[id]/page.tsx
├── imports ResumeTabs
│   ├── imports PersonalInfoForm
│   ├── imports SummaryForm
│   ├── imports ExperienceForm
│   ├── imports EducationForm
│   ├── imports SkillsForm
│   ├── imports ATSScoreSection
│   │   └── uses ats-calculator.ts
│   └── imports JDMatcherSection
│       └── uses ats-calculator.ts (extractKeywordsFromJD)
├── imports ResumePreview
│   └── reads currentResume from resume-store.ts
└── imports TemplateSelector
    └── uses resume-templates.ts
```

### Cover Letter Flow
```
app/dashboard/cover-letter/[id]/page.tsx
├── imports CoverLetterEditor
│   └── updates currentLetter in cover-letter-store.ts
└── imports CoverLetterPreview
    └── reads currentLetter from cover-letter-store.ts
```

### Dashboard Flow
```
app/dashboard/page.tsx
├── imports Sidebar
├── imports ResumeCard (×N)
│   └── reads resumes from resume-store.ts
├── imports CoverLetterCard (×N)
│   └── reads coverLetters from cover-letter-store.ts
├── imports NewResumeDialog
│   └── uses resume-store.ts (createResume)
└── imports NewCoverLetterDialog
    └── uses cover-letter-store.ts (createCoverLetter)
```

---

## 🚀 File Loading Order (Typical)

1. **`app/layout.tsx`** - Root layout loads
2. **`globals.css`** - Styles applied
3. **`app/page.tsx`** - Landing page OR
4. **`app/dashboard/layout.tsx`** - Dashboard layout
5. **`app/dashboard/page.tsx`** - Dashboard content
6. **Form components** - On user navigation
7. **Store hooks** - Load Zustand state
8. **Utility functions** - Load on demand

---

## 📦 Import Patterns

### Stores
```typescript
import { useResumeStore } from '@/lib/store/resume-store'
import { useCoverLetterStore } from '@/lib/store/cover-letter-store'

const resume = useResumeStore((state) => state.currentResume)
const updatePersonalInfo = useResumeStore((state) => state.updatePersonalInfo)
```

### Components
```typescript
import { ResumeCard } from '@/components/dashboard/resume-card'
import { PersonalInfoForm } from '@/components/resume/forms/personal-info-form'
import { ResumePreview } from '@/components/resume/resume-preview'
```

### Utilities
```typescript
import { calculateATSScore, extractKeywordsFromJD } from '@/lib/utils/ats-calculator'
import { RESUME_TEMPLATES } from '@/lib/data/resume-templates'
```

### UI Components
```typescript
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
```

---

## 🎯 Finding What You Need

### To Edit Resume Form?
→ `/components/resume/forms/[name]-form.tsx`

### To Change ATS Scoring Rules?
→ `/lib/utils/ats-calculator.ts` - `calculateATSScore()` function

### To Add New Template?
→ `/lib/data/resume-templates.ts` + `/components/resume/resume-preview.tsx`

### To Modify State Actions?
→ `/lib/store/resume-store.ts` or `/lib/store/cover-letter-store.ts`

### To Change Styling?
→ `/app/globals.css` (theme) + component `className`s

### To Update Keywords?
→ `/lib/utils/ats-calculator.ts` - keyword pools

### To Add New Page?
→ Create in `/app/[route]/page.tsx`

### To Add New Component?
→ Create in `/components/[category]/[name].tsx`

---

## ✅ All Files Present

- ✅ `app/layout.tsx`
- ✅ `app/page.tsx`
- ✅ `app/globals.css`
- ✅ `app/dashboard/layout.tsx`
- ✅ `app/dashboard/page.tsx`
- ✅ `app/dashboard/resume/[id]/page.tsx`
- ✅ `app/dashboard/cover-letter/[id]/page.tsx`
- ✅ `app/dashboard/ats-tool/page.tsx`
- ✅ All component files (16 components)
- ✅ All store files (2 stores)
- ✅ All utility files (2 utilities)
- ✅ All data files (1 data file)
- ✅ All UI components (via shadcn)
- ✅ All documentation files (4 guides)

**Status: ✅ COMPLETE**

---

This file structure is clean, modular, and easy to navigate. Each file has a single responsibility and clear purpose.
