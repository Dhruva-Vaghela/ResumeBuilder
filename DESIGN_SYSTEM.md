# ResumeForge - Vibrant AI Professional Design System

## Theme Overview
**Inspired by:** Notion + Canva + Modern AI Apps (Jasper, Copy.ai)
**Style:** Vibrant AI Professional with Glassmorphism & Gradient Identity

---

## Color Palette

### Light Mode
- **Primary:** Electric Blue `#2563EB`
- **Secondary:** Purple `#7C3AED`
- **Accent:** Neon Mint `#22C55E`
- **Highlight:** Amber `#F59E0B`
- **Background:** AI-Clean White-Blue `#F8FAFF`
- **Card:** Pure White `#FFFFFF`
- **Text:** Deep Navy `#0B1220`

### Dark Mode
- **Primary:** Sky Blue `#3B82F6`
- **Secondary:** Lavender `#A78BFA`
- **Accent:** Light Green `#4ADE80`
- **Highlight:** Amber `#FBBF24`
- **Background:** Deep Navy `#0B1220`
- **Card:** Navy Card `#1A2A3F`
- **Text:** Light Blue-White `#F1F5FF`

---

## Gradient Identities

### Primary Gradient (Blue → Purple)
```css
linear-gradient(90deg, #2563EB, #7C3AED)
```
**Used for:** Primary buttons, hero text, main CTAs

### Secondary Gradient (Purple → Pink)
```css
linear-gradient(90deg, #7C3AED, #EC4899)
```
**Used for:** Secondary actions, accent elements

---

## Design Components

### 1. Gradient Buttons
- **Style:** Gradient background with shadow glow
- **Hover:** Lift up 2px + enhanced glow
- **Border Radius:** 14px (0.875rem)
- **Shadow:** `0 4px 15px rgba(37, 99, 235, 0.4)`
- **Hover Shadow:** `0 8px 25px rgba(37, 99, 235, 0.6)`

```jsx
<button className="gradient-btn">
  Get Started
</button>
```

### 2. Glassmorphism Cards
- **Background:** `rgba(255, 255, 255, 0.08)` with `backdrop-filter: blur(10px)`
- **Border:** `1px solid rgba(255, 255, 255, 0.2)`
- **Border Radius:** 18px
- **Hover:** Lift 4px + increased opacity + edge glow

```jsx
<div className="glass-card p-6">
  Content
</div>
```

### 3. Gradient Text
- **Style:** Blue → Purple gradient with text clipping
- **Use Case:** Headings, key messaging

```jsx
<h1 className="gradient-text">
  Your Perfect Resume
</h1>
```

### 4. AI Loading Animation
- **Style:** Three dots with staggered fade
- **Duration:** 2s ease-in-out
- **Message:** "Analyzing your resume..."

```jsx
<div className="ai-loading">...</div>
```

---

## Micro-Interactions

### Button Hover Effects
- Scale: `translateY(-2px)`
- Glow: Enhanced shadow
- Duration: 300ms
- Easing: ease

### Card Hover Effects
- Scale: `translateY(-4px)`
- Background: Increased opacity
- Border: Enhanced visibility
- Duration: 300ms

### Glassmorphism Hover
- Background opacity: 8% → 12%
- Border color: rgba(255,255,255,0.2) → rgba(255,255,255,0.4)

---

## Typography

### Font Stack
- **Font Family:** Geist (sans-serif)
- **Fallback:** System fonts

### Sizing
- **Hero Title:** 64-84px (semi-bold/bold)
- **Section Title:** 40-48px (bold)
- **Card Title:** 20px (bold)
- **Body:** 16px (normal)
- **Small:** 14px (normal)

### Line Height
- **Headlines:** 1.2
- **Body:** 1.6 (leading-relaxed)

---

## Layout Patterns

### Hero Section
- **Structure:** Left (content) + Right (animated preview)
- **Padding:** 96px (py-24)
- **Max Width:** 1280px (max-w-7xl)
- **Gap:** 48px

### Split Screen (Resume Editor)
- **Left:** Editor in glass-card (flex-1)
- **Right:** Live preview (420px width)
- **Gap:** 24px
- **Background:** Gradient overlay with blur effects

### Feature Grid
- **Columns:** 3 (desktop), 1 (mobile)
- **Gap:** 24px
- **Card Height:** Auto
- **Icon Size:** 56px

---

## Shadows & Depth

### Glow Effects
- **Button Glow:** `box-shadow: 0 0 20px rgba(37, 99, 235, 0.5)`
- **Hover Glow:** `box-shadow: 0 0 30px rgba(37, 99, 235, 0.8)`

### Card Shadows
- **Default:** Subtle shadow from glass-card
- **Hover:** Lifted with enhanced shadow
- **Preview Card:** `shadow-2xl`

### Blur Backgrounds
- **Glassmorphism:** `backdrop-filter: blur(10px)`
- **Section Overlay:** `blur-3xl` (large radial)

---

## Animation Timing

| Animation | Duration | Easing | Used For |
|-----------|----------|--------|----------|
| Hover | 300ms | ease | Button/Card interactions |
| Loading | 2000ms | ease-in-out | AI spinner |
| Gradient | 3000ms | ease-infinite | Background shifts |
| Glow | 300ms | ease | Button glow |

---

## Responsive Breakpoints

| Size | Width | Usage |
|------|-------|-------|
| Mobile | 320px | Phone |
| Tablet | 768px | iPad (md:) |
| Desktop | 1024px+ | Desktop (lg:) |
| Wide | 1280px+ | Wide screens |

### Hero Section Responsive
- **Mobile:** Stacked (left/right → top/bottom)
- **Tablet:** Grid 2 cols
- **Desktop:** Grid 2 cols with preview

---

## Special Effects

### Gradient Animated Background
```css
.gradient-animate {
  background-size: 200% 200%;
  animation: gradient-shift 3s ease infinite;
}
```

### Border Gradient Hover
- Reveals gradient border on hover
- Opacity: 0 → 0.1
- Smooth transition

### Floating Elements
- Absolute positioned blur circles
- Positioned at top-left & bottom-right
- Creates depth layers

---

## Pages Redesigned

### 1. Landing Page (`/`)
- ✅ Vibrant hero with animated resume preview
- ✅ Gradient buttons with glow
- ✅ Feature cards with gradient icon backgrounds
- ✅ Steps section with connecting gradient line
- ✅ Glassmorphic footer with company links

### 2. Dashboard (`/dashboard`)
- ✅ Gradient hero header
- ✅ Gradient buttons for New Resume/Letter
- ✅ Glass cards for resume/letter collections
- ✅ Empty states with gradient icons
- ✅ Card grid with hover effects

### 3. Resume Editor (`/dashboard/resume/[id]`)
- ✅ Split-screen layout
- ✅ Left: Glass-card editor with gradient header
- ✅ Right: Live preview in glass-card with gradient bar
- ✅ Quick stats with glass-card backgrounds
- ✅ Gradient buttons for export

---

## CSS Classes Available

### Custom Classes
- `.gradient-btn` - Gradient button styling
- `.glass-card` - Glassmorphism card
- `.gradient-text` - Gradient text effect
- `.ai-loading` - AI sparkle animation
- `.gradient-animate` - Animated gradient
- `.border-gradient` - Border gradient on hover
- `.btn-glow` - Button glow effect

### Tailwind Utilities
- `gradient-to-r` - Gradient direction
- `backdrop-blur-md` - Blur effect
- `shadow-2xl` - Large shadow
- `hover:shadow-xl` - Hover shadow
- `hover:-translate-y-0.5` - Lift on hover

---

## Implementation Checklist

- ✅ Color tokens updated in globals.css
- ✅ Custom CSS classes added
- ✅ Landing page redesigned
- ✅ Dashboard redesigned
- ✅ Resume editor redesigned
- ✅ Button component with gradient variant
- ✅ AI spinner component created
- ✅ Card components updated
- ✅ Hover effects implemented
- ✅ Dark mode colors configured
- ✅ Animations and transitions added

---

## Next Steps (Optional Enhancements)

- Add page transitions/animations
- Implement scroll-triggered animations
- Add toast notification styling
- Create loading skeleton screens
- Add confetti on resume completion
- Implement undo/redo animations

---

**Theme Status:** Complete & Ready for Deployment ✨
