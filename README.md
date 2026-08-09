<div align="center">

# 🇮🇳 SANKALP Group — Career & Skill Platform
### *An Initiative by SANKALP Training and Entrepreneurship Projects Pvt. Ltd. (STEP Pvt. Ltd.)*
***"Give Wings to Dreams"***

[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TanStack Router](https://img.shields.io/badge/TanStack_Router-1.0-FF4154?style=for-the-badge&logo=reactrouter&logoColor=white)](https://tanstack.com/router)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-FF0055?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

</div>

---

## 📌 Overview

**SANKALP Group** is a comprehensive tech career, upskilling, and Centre of Excellence (CoE) platform for India's ambitious workforce. It combines:
1. **AI Mock Interviews & Scorecards** — Standardized rubric evaluation (Communication, Domain, Problem-Solving) for applicants.
2. **Government & University Accredited Programs** — Specialized IT, NSQF Vocational Degrees (D.Voc., B.Voc., M.Voc.), 100% placement-oriented Banking tracks, and NAPS/NATS Apprenticeship schemes.
3. **Employer Applicant Dashboard** — Pre-ranked shortlist screening for hiring teams to evaluate candidates skill-first.

---

## 🛠️ Tech Stack

| Layer | Technology | Description |
|---|---|---|
| **Framework** | React 18 + Vite | Lightning-fast HMR and production bundle optimization |
| **Routing** | TanStack Router | File-based type-safe client-side and SSR routing |
| **Styling** | Tailwind CSS v4 | Utility-first CSS with `@theme inline` design system tokens |
| **Animations** | Framer Motion | Smooth 60fps micro-animations, layout transitions & parallax |
| **UI Components** | Radix UI primitives + Lucide Icons | Accessible headless primitives & crisp iconography |
| **Notifications** | Sonner | Toasts for user actions |
| **Build & Typecheck** | TypeScript + Vite Nitro | Full static type safety and Cloudflare/Vite SSR packaging |

---

## 📁 Complete Project File Structure

Here is the exact repository tree with explanations for every file:

```
skillspark-hub/
├── public/
│   ├── sankalp-logo.png            # Official SANKALP Corporate Tree Logo
│   └── favicon.ico                 # App favicon
│
├── src/
│   ├── components/
│   │   ├── site/                   # High-level Website & Page Sections
│   │   │   ├── Nav.tsx             # Sticky Glassmorphism Header with Dropdown & Theme Toggle
│   │   │   ├── Footer.tsx          # Multi-column Footer with Office Locations & Contact Info
│   │   │   ├── SankalpProposalSection.tsx  # Interactive CoE PDF Proposal & Program Tabs
│   │   │   ├── ActivityTicker.tsx  # Live Placement Ticker Bar
│   │   │   ├── CommandPalette.tsx  # Cmd+K Quick Search Modal
│   │   │   ├── MagneticButton.tsx  # Magnetic Cursor Reaction Button Wrapper
│   │   │   ├── ResumeScoreWidget.tsx # AI Resume Score Evaluator Widget
│   │   │   ├── ScrollReveal.tsx    # Intersection Observer Scroll Animation Wrapper
│   │   │   ├── StatusBadge.tsx     # Status Color Pill Badge
│   │   │   ├── Testimonials.tsx    # Student Success Carousel & Reviews
│   │   │   └── TiltCard.tsx        # 3D Tilt & Mouse Light Gradient Card Wrapper
│   │   │
│   │   └── ui/                     # Reusable Atomic UI Primitives
│   │       ├── button.tsx, card.tsx, dialog.tsx, dropdown-menu.tsx, etc.
│   │
│   ├── lib/
│   │   └── mock-data.ts            # Central Data Source (Internships, Courses, Universities, Partners)
│   │
│   ├── routes/                     # TanStack Router File-Based Pages
│   │   ├── __root.tsx              # Root Layout, Head Metadata, Dark Mode Script & Toast Provider
│   │   ├── index.tsx               # Homepage / Main Landing Page
│   │   ├── courses.tsx             # Certification Catalog & Course Filter Page
│   │   ├── internships.tsx         # Internship Search & Filtering Page
│   │   ├── internships.$id.tsx     # Detailed Internship View Page
│   │   ├── interview.tsx           # Interactive AI Mock Screening Engine Page
│   │   ├── practice.tsx            # Free AI Practice Interview Selection Page
│   │   ├── dashboard.tsx           # Student Application Tracker & Scorecard Dashboard
│   │   ├── employer.tsx            # Recruiter Applicant Dashboard & Analytics Page
│   │   ├── post-job.tsx            # 3-Step Employer Job Posting Wizard
│   │   ├── pricing.tsx             # Employer Subscription Pricing Plans Page
│   │   ├── profile.tsx             # Student Resume Builder & Skill Portfolio Page
│   │   ├── login.tsx               # User Login Page
│   │   ├── signup.tsx              # Student / Employer Signup & Onboarding Flow
│   │   └── forgot-password.tsx     # Password Reset Flow Page
│   │
│   ├── routeTree.gen.ts            # Auto-generated TanStack Route Tree
│   ├── router.tsx                  # TanStack Router Instance Setup
│   └── styles.css                  # Global Tailwind v4 Theme Tokens & CSS Utilities
│
├── package.json                    # Project Dependencies & Scripts
├── tsconfig.json                   # TypeScript Compiler Configuration
└── vite.config.ts                  # Vite Build & Plugin Configuration
```

---

## 👩‍💻 Guide for Collaborators & Contributors

If you or a team member want to make changes, follow these guidelines:

### 1. Local Development Setup
```bash
# Clone the repository
git clone https://github.com/Jhas876622/SkillStack-Hub.git
cd SkillStack-Hub

# Install dependencies
npm install

# Start local development server (runs on http://localhost:8080 or http://localhost:3000)
npm run dev
```

### 2. How to Add or Update Content

* **To add/edit Internships or Courses**:
  Edit [`src/lib/mock-data.ts`](file:///c:/Users/Satyam%20Jha/Downloads/InternHub/skillspark-hub/src/lib/mock-data.ts). Add your item to the `internships` or `courses` array.

* **To modify Layout, Spacing, or Container Widths**:
  All major section containers use the standard wide-screen fluid class:
  ```tsx
  <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-10">
  ```

* **To add a New Page / Route**:
  Create a new file in `src/routes/<pagename>.tsx` using TanStack Router format:
  ```tsx
  import { createFileRoute } from "@tanstack/react-router";

  export const Route = createFileRoute("/pagename")({
    component: PageComponent,
  });

  function PageComponent() {
    return <div>New Page Content</div>;
  }
  ```

### 3. Verification & Build Commands

Before committing changes, always run:
```bash
# 1. Type check
npx tsc --noEmit

# 2. Production build check
npm run build
```

### 4. Git Push Workflow
```bash
git add .
git commit -m "feat: your feature description"
git pull --rebase origin main
git push origin main
```

---

## 📞 Contact & Support

* **Organization**: SANKALP Training and Entrepreneurship Projects Pvt. Ltd.
* **Lead Contact**: Sankalp
* **Email**: [skillprojects.bharat@gmail.com](mailto:skillprojects.bharat@gmail.com)
* **Phone**: +91 821 916 0633 | +91 981 713 2972
* **Offices**: KALA AMB • Gurugram • Jamshedpur • Bengaluru • Pune
