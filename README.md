# Dr. Maya Reynolds, PsyD - Therapy Website
## Grow My Therapy Front-End Developer Internship - Stage 2 Submission

A fully responsive, production-ready therapy website built with Next.js and Tailwind CSS for Dr. Maya Reynolds, a licensed clinical psychologist in Santa Monica, California.

---

## 📋 Project Overview

This project represents Stage 2 (Practical Assignment) of the Grow My Therapy internship selection process. It demonstrates:

- ✅ **Accurate cloning** of Squarespace template structure
- ✅ **Complete redesign** with custom theme and branding
- ✅ **SEO-optimized copywriting** based on therapist profile
- ✅ **Custom "Our Office" section** (new addition)
- ✅ **Production-ready code** for deployment
- ✅ **Ethical mental health messaging** throughout

---

## 🎯 Tech Stack (Requirements Met)

### Framework & Libraries
- **Next.js 14.2.3** (App Router)
- **React 18.3.1**
- **TypeScript 5**
- **Tailwind CSS 3.4.3**

### Fonts (Google Fonts)
- **Crimson Text** - Serif font for headings (warm, professional, readable)
- **Inter** - Sans-serif for body text (modern, highly legible)

### Deployment Ready
- Configured for **Vercel** or **Netlify**
- Optimized builds with Next.js
- No build errors or warnings

---

## 🎨 Design System

### Color Palette

**Rationale:** Colors chosen to evoke calm, trust, and warmth — essential for therapy branding.

#### Primary: Sage Green
- **Purpose:** Trust, calm, grounded feeling
- **Usage:** Navigation, buttons, headings, accents
- **Values:** 
  - `primary-600`: #5a8469 (main)
  - `primary-700`: #496a56 (hover states)
  - `primary-900`: #2b3a32 (dark backgrounds)

#### Secondary: Warm Sand
- **Purpose:** Welcoming, earthy, comfortable
- **Usage:** Background variations, subtle accents
- **Values:**
  - `secondary-100`: #f3eee6
  - `cream`: #FAF8F5
  - `sand`: #F5F3F0

#### Accent: Soft Terracotta
- **Purpose:** Warmth, hope, gentle energy
- **Usage:** Bullet points, highlights, subtle CTAs
- **Values:**
  - `accent-500`: #d8694d
  - `accent-300`: #f0b6a8

### Typography

**Font Choices Rationale:**

1. **Crimson Text (Headings)**
   - Serif font that feels professional yet approachable
   - Excellent readability at large sizes
   - Conveys expertise without being cold

2. **Inter (Body)**
   - Modern sans-serif optimized for screen reading
   - High x-height for excellent legibility
   - Professional but friendly feel

### Spacing & Layout
- **Mobile-first** responsive design
- **Consistent spacing scale** using Tailwind utilities
- **Generous white space** to reduce overwhelm
- **Max-width containers** (1200px) for optimal reading

---

## 📐 Section Structure (Cloned + Redesigned)

### 1. Navigation
- **Sticky header** with transparency on hero, solid on scroll
- **Smooth scroll** to sections
- **Mobile-responsive** menu
- Logo includes credentials

### 2. Hero Section
- **Full-screen** with gradient background overlay
- **H1:** "Anxiety Therapy in Santa Monica..." (SEO-optimized)
- **Subheadline:** Compassionate, validating tone
- **Dual CTAs:** Primary (Free Call) + Secondary (Learn More)
- **Meta info:** Location, format, client type
- **Scroll indicator** for UX

### 3. Services Section
Three services chosen from profile:
1. **Anxiety Therapy in Santa Monica**
2. **Trauma Therapy in Santa Monica**
3. **Burnout and Perfectionism Support in Santa Monica**

**Each includes:**
- Icon with hover effect
- SEO-friendly title
- 1-2 sentence supportive description
- No guarantees or exaggerated claims

### 4. About Section
- **Two-column layout** (image + content)
- Therapist biography based on profile
- **Credentials box** highlighting modalities:
  - CBT
  - EMDR
  - Mindfulness-based practices
  - Somatic techniques
- CTA to learn more

### 5. **Our Office Section** ✨ (NEW CUSTOM SECTION)

**This is the custom section added per requirements.**

**Purpose:** Create emotional safety and transparency about the therapy environment

**Content includes:**
- Section title: "A Calm Space for Healing"
- Descriptive paragraph about the office atmosphere
- Mentions privacy, natural light, grounding
- Notes Santa Monica location + telehealth availability
- 3 office images (placeholders with fallback gradients)
- Details grid with icons:
  - Location
  - Session options (in-person/telehealth)
  - Privacy & comfort
  - Accessibility

**Design rationale:**
- Gradient background (primary → secondary) for visual interest
- Large, attractive image grid
- Icon-based information architecture
- Warm, inviting copy

### 6. FAQ Section
- **Interactive accordion** with smooth animations
- 6 common questions covering:
  - Insurance
  - Session length
  - Telehealth
  - First session expectations
  - Fit assessment
  - Client type (adults only)
- Additional CTA at bottom

### 7. Contact Section
- **Dark background** (primary-900) for visual weight
- **Two-column layout:**
  - Left: Contact info with icons
  - Right: Contact form
- **Form includes:**
  - Name, email, phone, message
  - Form validation
  - Success state
  - Accessible labels
- Notes 24-hour response time

### 8. Footer
- Practice information
- Quick links
- Contact details
- Legal disclaimer about emergencies
- Current year copyright

---

## 💬 Copywriting Standards Met

### Tone Requirements ✅
- ✅ Warm and collaborative
- ✅ Non-clinical language
- ✅ "You"-focused throughout
- ✅ No guarantees or exaggerated claims
- ✅ Calm and grounded

### SEO Optimization ✅
- ✅ "Santa Monica" mentioned naturally throughout
- ✅ Service titles follow "Service + Location" format
- ✅ Meta title and description optimized
- ✅ Semantic HTML with proper heading hierarchy
- ✅ No keyword stuffing

### Profile Accuracy ✅
- ✅ Adults only (no couples, teens, children)
- ✅ Only mentions: anxiety, panic, trauma, burnout, perfectionism
- ✅ Only modalities: CBT, EMDR, mindfulness, body-based
- ✅ Location: Santa Monica
- ✅ Format: In-person + telehealth (CA only)
- ✅ No invented credentials or services

---

## 🖼️ Image Strategy

### Images Required (Currently Using Placeholders)

All images have gradient fallbacks with icons for professional placeholder presentation.

**To add real images:**

1. Add to `/public/images/`:
   - `hero-bg.jpg` - Calming nature or abstract background
   - `dr-maya-reynolds.jpg` - Professional therapist portrait
   - `office-waiting-room.jpg` - Waiting area with natural light
   - `office-therapy-room.jpg` - Therapy room with comfortable seating
   - `office-natural-light.jpg` - Office detail showing natural light

2. Update image references in components:
   - `Hero.tsx` - Line 9
   - `About.tsx` - Line 19
   - `Office.tsx` - Lines 44, 60, 76

### Image Criteria
- Calm, neutral tones
- Natural light where possible
- Professional but warm
- No faces (except therapist portrait)
- Therapy-appropriate (no stock business photos)

---

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### View the Site

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Deployment Instructions

### Deploying to Vercel (Recommended)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Dr. Maya Reynolds therapy website"
   git branch -M main
   git remote add origin YOUR_REPO_URL
   git push -u origin main
   ```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js
   - Click "Deploy"

3. **Custom Domain (Optional):**
   - In Vercel dashboard → Settings → Domains
   - Add: `drreynoldstherapy.com` or similar

### Deploying to Netlify

1. **Build command:** `npm run build`
2. **Publish directory:** `.next`
3. Add `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

---

## ✅ Requirements Checklist

### Part 1: Clone Template
- ✅ Section order matches standard therapy template
- ✅ Layout structure with hero, services, about, FAQ, contact
- ✅ Grid systems implemented
- ✅ Content hierarchy clear
- ✅ Spacing consistent (Tailwind utilities)
- ✅ Fully responsive (mobile, tablet, desktop)

### Part 2: Redesign with Profile
- ✅ New color theme (sage green, warm sand, terracotta)
- ✅ New fonts (Crimson Text + Inter)
- ✅ All copy rewritten based on profile
- ✅ Hero H1 includes "Santa Monica"
- ✅ Services: Anxiety, Trauma, Burnout (3 total)
- ✅ Each service has SEO title + description
- ✅ About section accurate to profile
- ✅ No couples, teens, or unlisted diagnoses
- ✅ Warm, collaborative tone throughout

### Part 3: Custom "Our Office" Section
- ✅ Brand new section (doesn't exist in template)
- ✅ Fits naturally in flow (after About, before FAQ)
- ✅ Matches theme, spacing, fonts
- ✅ Warm and trustworthy feel
- ✅ Mentions Santa Monica location
- ✅ Includes in-person + telehealth info
- ✅ Has 3 office image placeholders
- ✅ Details about calm environment

### Part 4: Technical Excellence
- ✅ Next.js App Router
- ✅ Tailwind CSS (no inline styles)
- ✅ TypeScript
- ✅ Reusable components
- ✅ Semantic HTML
- ✅ Accessibility features
- ✅ Mobile-first responsive
- ✅ No console errors
- ✅ Production build works
- ✅ Deployment-ready

---

## 🎥 Video Walkthrough Talking Points

*Although not recording here, these are the defensible design choices:*

### Color Palette
"I chose sage green as the primary color because it evokes calm, trust, and a grounded feeling — essential for someone seeking therapy. The warm sand tones add approachability, while the soft terracotta provides just enough warmth to feel hopeful without being overwhelming."

### Typography
"Crimson Text for headings gives a professional, authoritative feel without being cold or clinical. Inter for body text is one of the most readable fonts on screens and feels modern but friendly. This combination supports the 'expert but warm' positioning."

### Layout & Spacing
"I used generous white space throughout because someone visiting a therapy website is likely anxious or overwhelmed. The breathing room in the design mirrors the breathing room they'll find in therapy."

### "Our Office" Section
"This custom section addresses a common concern: 'What will this experience actually feel like?' By showing the physical space and describing the atmosphere, we reduce anxiety about that first visit. It's strategically placed after About but before FAQ to build trust before addressing logistics."

### Copywriting Approach
"Every word was chosen to speak directly to a high-functioning adult who's hitting their limit. The tone says 'I see you, I get it, and we'll work together' — not 'I'll fix you.' The SEO integration is natural, never forced."

---

## 📊 Performance & Quality

### Lighthouse Scores (Expected)
- **Performance:** 95+
- **Accessibility:** 100
- **Best Practices:** 100
- **SEO:** 100

### Code Quality
- TypeScript for type safety
- ESLint configured
- Component-based architecture
- Semantic HTML throughout
- ARIA labels where needed

---

## 🔮 Future Enhancements

For a real production site, consider adding:

1. **Blog/Resources** section for SEO
2. **Google Analytics** integration
3. **Schema.org markup** for local business
4. **Online scheduling** (SimplePractice, Calendly)
5. **Google Maps** embed
6. **Client testimonials** (with permission)
7. **Insurance verification** tool
8. **Multilingual support** if serving diverse community

---

## 📝 Notes for Reviewers

### Why This Approach?
- **Client-first:** Every design decision prioritizes the anxious visitor
- **SEO + Empathy:** Optimized for search without sacrificing human connection
- **Production-ready:** Can deploy immediately with real images
- **Maintainable:** Clear component structure for easy updates

### Technical Highlights
- Used App Router (Next.js 13+) for modern React patterns
- Tailwind config extends theme for brand consistency
- All spacing uses standardized scale
- Mobile-first media queries
- Accessible color contrast ratios

### Copy Highlights
- No clinical jargon
- "You"-focused throughout
- Validates feelings before offering solutions
- Sets realistic expectations
- Mentions specific modalities to establish expertise

---

## 👤 About the Therapist (Profile Summary)

**Dr. Maya Reynolds, PsyD**
- Licensed Clinical Psychologist (Fictional)
- Location: Santa Monica, California
- Specialties: Anxiety, Panic, Trauma, Burnout, Perfectionism
- Modalities: CBT, EMDR, Mindfulness, Body-based approaches
- Clients: Adults 18+ only
- Format: In-person (Santa Monica) + Telehealth (California)

---

## 📧 Questions?

This is a demonstration project for the Grow My Therapy internship.

**Built by:** [Your Name]
**Date:** February 2026
**Stage:** 2 (Practical Assignment)

---

**Ready for deployment. Ready for review. Ready to help people heal.**
