<div align="center">

<img src="https://img.shields.io/badge/SkillSparkHub-1.0.0-3B5BDB?style=for-the-badge&logoColor=white" alt="version"/>

# ⚡ SkillSparkHub

### AI-Powered Internship & Job Platform for India's Next-Gen Workforce

**Prove your skills. Skip the resume queue.**

Practice unlimited AI mock interviews for free, enroll in certified upskilling courses, and apply to elite internships with an advisory scorecard that recruiters trust.

[![Next.js](https://img.shields.io/badge/Next.js-14-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-10-FF0055?style=flat-square&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.110-009688?style=flat-square&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?style=flat-square&logo=postgresql&logoColor=white)](https://www.postgresql.org/)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square)](CONTRIBUTING.md)
[![Stars](https://img.shields.io/github/stars/Jhas876622/skillsparkhub?style=flat-square&color=3B5BDB)](https://github.com/Jhas876622/skillsparkhub/stargazers)

<br/>

![SkillSparkHub Hero](https://via.placeholder.com/900x480/0f0f23/3B5BDB?text=SkillSparkHub+—+Landing+Page+Preview)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [AI Interview System](#-ai-interview-system)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Pages & Routes](#-pages--routes)
- [Design System](#-design-system)
- [SDG Impact](#-sdg-impact)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Overview

**SkillSparkHub** is a full-stack B2B/B2C SaaS platform that bridges the gap between India's student talent pool and top companies — with a built-in **AI Interview Engine** that replaces the unfair, connection-dependent first round of hiring.

> *"Every applicant gets the same AI-first round — no connections needed. Skill wins over pedigree."*

### The Problem We Solve

| Pain Point | Who Feels It | SkillSparkHub's Answer |
|---|---|---|
| Students apply blind — no feedback on interview readiness | Students / Freshers | Free unlimited AI mock interviews with rubric-based scorecards |
| Recruiters spend weeks manually screening hundreds of applicants | HR / Recruiters | AI-automated first round with sortable score table |
| Hiring favors connections over skills | Both | Standardized AI interview — same questions, same rubric, every candidate |
| Resume alone doesn't show communication or problem-solving | Students | AI scorecard (Communication · Domain · Problem-Solving) attached to every application |

---

## ✨ Key Features

### 👨‍🎓 For Students
- 🔍 **Smart Search** — Filter internships by location, stipend, domain, duration, and AI-screen tag
- 📄 **Resume Builder** — 3 templates (Minimal / Modern / Professional), drag-and-drop section reorder, PDF export
- 📊 **Application Tracker** — Visual 4-stage pipeline (Applied → Shortlisted → Interview → Selected) with real-time status
- 🤖 **AI Practice Interviews** — Free, unlimited mock interviews for any role/domain — results private to you
- 🏅 **Skill Certifications** — Enroll in short courses, earn shareable certificates
- 🔔 **Smart Notifications** — New matches, deadline alerts, status changes
- ⭐ **Gamification** — Practice streaks, profile completion ring, readiness score badge

### 🏢 For Employers
- 📝 **3-Step Job Posting** — Basic details → Role details → Screening settings
- 🤖 **AI Screening Toggle** — Require an AI interview as the first round for any listing
- 📋 **Applicant Dashboard** — Sortable table by AI score, skills, education, status
- 🔎 **Applicant Detail Panel** — Full transcript + scorecard + Shortlist/Reject with mandatory note
- 📦 **Bulk Actions** — Shortlist/reject multiple candidates, CSV export
- 📈 **Analytics** — Applications over time, AI-screen pass rate, avg. time-to-shortlist
- 💳 **Flexible Plans** — Free (2 listings) · Pro (unlimited + AI credits) · Enterprise (custom)

### 🛡️ Platform
- 🌙 **Dark / Light Mode** — Full support across all pages, smooth cross-fade toggle
- 📱 **Fully Responsive** — Mobile-first design from 375px to 1920px
- ⌨️ **Command Palette** — `Cmd/Ctrl + K` quick-search from any dashboard
- 🔐 **Auth** — JWT + Google/LinkedIn OAuth, student vs employer onboarding flows

---

## 🤖 AI Interview System

The AI Interview Engine is SkillSparkHub's core differentiator — a fully text-based, LLM-powered interview system with two modes:

```
┌─────────────────────────────────────────────────────────────────┐
│                    AI INTERVIEW ENGINE                          │
├──────────────────────┬──────────────────────────────────────────┤
│   PRACTICE MODE      │         SCREENING MODE                   │
│   (Student-side)     │         (Employer-side)                  │
├──────────────────────┼──────────────────────────────────────────┤
│ • Free & unlimited   │ • Tied to a specific application         │
│ • Any role/domain    │ • Results visible to recruiter           │
│ • Results private    │ • Tab-switch detection                   │
│ • No employer access │ • AI-answer plagiarism check             │
│ • Instant feedback   │ • One attempt per application            │
└──────────────────────┴──────────────────────────────────────────┘
```

### How It Works

```
1. Role/domain selection
        │
        ▼
2. LLM generates 8 role-specific + resume-aware questions
        │
        ▼
3. Candidate answers — timed per question (text input)
        │
        ▼
4. LLM evaluates each answer against a rubric
        │
        ▼
5. Scorecard generated:
   ┌─────────────────────────────────────────────────────┐
   │  Communication: 84    Domain: 76    Problem-Solving: 81  │
   │  ─────────────────────────────────────────────────  │
   │  ✓ Strength note per category                       │
   │  △ Improvement tip per category                     │
   │  Full transcript (Q + your answer) available        │
   └─────────────────────────────────────────────────────┘
```

### Responsible AI Commitments

> ⚠️ **Advisory Only** — AI scores are decision-support, never auto-hire/reject. A human always makes the final call.

- ✅ Clear pre-interview disclosure on every session
- ✅ Mandatory recruiter note on every Shortlist/Reject action
- ✅ Rubric explainability — every score shows *why*, not just a number
- ✅ Bias audits — no scoring on accent, name, or protected attributes
- ✅ Data privacy — transcripts auto-delete after 12 months, deletable on request
- ✅ Consent captured before any optional webcam/mic use (v2)

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| Next.js | 14 | React framework, app router, SSR |
| TypeScript | 5.0 | Type safety |
| Tailwind CSS | 3.4 | Utility-first styling |
| Framer Motion | 10 | Animation library (all motion) |
| Lucide React | latest | Icon system |
| React Hook Form | 7 | Form state management |
| Zod | 3 | Schema validation |

### Backend
| Technology | Version | Purpose |
|---|---|---|
| FastAPI | 0.110 | REST API framework (Python) |
| PostgreSQL | 16 | Primary relational database |
| pgvector | 0.6 | Semantic resume/JD matching |
| Redis | 7 | Session cache, rate limiting |
| SQLAlchemy | 2.0 | ORM |
| Alembic | 1.13 | Database migrations |

### AI / ML
| Technology | Purpose |
|---|---|
| Claude API / OpenAI API | Question generation + answer evaluation |
| Custom rubric layer | Structured scoring on top of LLM output |
| pgvector | Resume ↔ JD semantic similarity |

### Infrastructure
| Technology | Purpose |
|---|---|
| Docker + Docker Compose | Containerization |
| GitHub Actions | CI/CD pipeline |
| Render / AWS | Cloud deployment |
| S3-compatible storage | Resume + recording storage |
| Typesense | Fast filtered job search |

---

## 📁 Project Structure

```
skillsparkhub/
├── frontend/                   # Next.js application
│   ├── app/                    # App router pages
│   │   ├── (public)/           # Landing, listings, listing detail
│   │   ├── (auth)/             # Login, signup, onboarding
│   │   ├── student/            # Student dashboard, profile, interview
│   │   ├── employer/           # Employer dashboard, post job, applicants
│   │   └── pricing/            # Pricing page
│   ├── components/
│   │   ├── ui/                 # Design system: Button, Card, Badge, Input...
│   │   ├── layout/             # Navbar, Footer, Sidebar
│   │   ├── interview/          # AI Interview chat, timer, scorecard
│   │   ├── listings/           # ListingCard, FilterBar, SearchInput
│   │   ├── dashboard/          # ApplicationTracker, StatsWidget
│   │   └── shared/             # Toast, CommandPalette, SkeletonLoader
│   ├── lib/
│   │   ├── animations.ts       # Framer Motion presets (shared variants)
│   │   ├── api.ts              # API client
│   │   └── utils.ts            # Helpers
│   ├── hooks/                  # Custom React hooks
│   ├── store/                  # Global state (Zustand)
│   └── types/                  # Shared TypeScript types
│
├── backend/                    # FastAPI application
│   ├── app/
│   │   ├── api/v1/             # Route handlers
│   │   │   ├── auth.py
│   │   │   ├── listings.py
│   │   │   ├── applications.py
│   │   │   ├── interview.py    # AI interview engine
│   │   │   └── employer.py
│   │   ├── models/             # SQLAlchemy models
│   │   ├── schemas/            # Pydantic schemas
│   │   ├── services/
│   │   │   ├── ai_engine.py    # LLM question gen + evaluation
│   │   │   ├── scoring.py      # Rubric layer on top of LLM
│   │   │   └── search.py       # Typesense integration
│   │   └── core/               # Config, security, database
│   ├── migrations/             # Alembic migration files
│   └── tests/                  # Pytest test suite
│
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js `>=18.0.0`
- Python `>=3.11`
- PostgreSQL `>=16`
- Docker (recommended)

### Option A — Docker (Recommended)

```bash
# 1. Clone the repository
git clone https://github.com/Jhas876622/skillsparkhub.git
cd skillsparkhub

# 2. Copy environment variables
cp .env.example .env
# Fill in your API keys (see Environment Variables section)

# 3. Start all services
docker-compose up --build

# Frontend → http://localhost:3000
# Backend API → http://localhost:8000
# API Docs → http://localhost:8000/docs
```

### Option B — Manual Setup

**Frontend**
```bash
cd frontend
npm install
npm run dev
# → http://localhost:3000
```

**Backend**
```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt

# Run database migrations
alembic upgrade head

# Start the API server
uvicorn app.main:app --reload --port 8000
# → http://localhost:8000
```

---

## 🔑 Environment Variables

Create a `.env` file in the project root (copy from `.env.example`):

```env
# ─── Database ───────────────────────────────────────────────
DATABASE_URL=postgresql://user:password@localhost:5432/skillsparkhub
REDIS_URL=redis://localhost:6379

# ─── Auth ───────────────────────────────────────────────────
JWT_SECRET_KEY=your-super-secret-jwt-key
JWT_ALGORITHM=HS256
JWT_EXPIRE_MINUTES=1440

GOOGLE_CLIENT_ID=your-google-oauth-client-id
GOOGLE_CLIENT_SECRET=your-google-oauth-client-secret

LINKEDIN_CLIENT_ID=your-linkedin-client-id
LINKEDIN_CLIENT_SECRET=your-linkedin-client-secret

# ─── AI / LLM ───────────────────────────────────────────────
ANTHROPIC_API_KEY=your-anthropic-api-key
# or
OPENAI_API_KEY=your-openai-api-key

# ─── Storage ────────────────────────────────────────────────
AWS_ACCESS_KEY_ID=your-aws-key
AWS_SECRET_ACCESS_KEY=your-aws-secret
S3_BUCKET_NAME=skillsparkhub-uploads
S3_REGION=ap-south-1

# ─── Search ─────────────────────────────────────────────────
TYPESENSE_HOST=localhost
TYPESENSE_PORT=8108
TYPESENSE_API_KEY=your-typesense-key

# ─── Frontend (Next.js public vars) ─────────────────────────
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## 📄 Pages & Routes

| Route | Page | Auth Required | Role |
|---|---|---|---|
| `/` | Landing / Homepage | No | Public |
| `/internships` | Listings + Search | No | Public |
| `/internships/[id]` | Listing Detail | No | Public |
| `/interview` | AI Interview (Practice) | Optional | Student |
| `/interview/[applicationId]` | AI Interview (Screening) | Yes | Student |
| `/login` | Login | No | Public |
| `/signup` | Signup + Onboarding | No | Public |
| `/dashboard` | Student Dashboard | Yes | Student |
| `/dashboard/profile` | Profile + Resume Builder | Yes | Student |
| `/employer` | Employer Dashboard | Yes | Employer |
| `/employer/post` | Post a Job (3-step) | Yes | Employer |
| `/employer/applicants/[listingId]` | Applicant Table + Detail | Yes | Employer |
| `/pricing` | Pricing Page | No | Public |

---

## 🎨 Design System

SkillSparkHub uses a **Kinetic Professional** design direction — motion is a first-class feature, not an afterthought.

### Color Tokens
```css
--color-brand-primary:    #3B5BDB;   /* Blue — primary CTAs, active states */
--color-brand-accent:     #4C6EF5;   /* Indigo — hover, gradients */
--color-status-progress:  #F59E0B;   /* Amber — in-progress/interview stage */
--color-status-success:   #10B981;   /* Emerald — selected/success */
--color-status-danger:    #EF4444;   /* Red — rejected/error */
--color-bg-dark:          #0B0B1A;   /* Near-black — dark mode background */
--color-bg-card-dark:     #13132A;   /* Card background — dark mode */
```

### Motion Presets (Framer Motion)
```typescript
// Shared animation variants — import from lib/animations.ts
export const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
}

export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } }
}

export const springScale = {
  whileHover: { scale: 1.03 },
  whileTap: { scale: 0.97 },
  transition: { type: 'spring', stiffness: 400, damping: 20 }
}
```

### Key Motion Moments
- Scroll-triggered section reveals (all major sections)
- Animated stat count-ups on scroll-into-view
- Application tracker stage transition animations
- AI "thinking" typing indicator in interview flow
- Scorecard category fill animation (0 → actual score)
- Confetti burst on interview completion
- Magnetic hover on primary CTAs
- Sticky glass navbar on scroll (backdrop-blur)
- Dark/light mode cross-fade transition

---

## 🌍 SDG Impact

SkillSparkHub directly contributes to three UN Sustainable Development Goals:

| SDG | Goal | How SkillSparkHub Contributes |
|---|---|---|
| **SDG 4** | Quality Education | Free AI mock interviews, skill certifications, coaching tips in every scorecard |
| **SDG 8** | Decent Work & Economic Growth | Connecting 2,491+ internships to students; reducing time-to-hire for employers |
| **SDG 10** | Reduced Inequalities | Standardized AI screening removes the connection/college-brand advantage — skill wins over pedigree |

---

## 🗺️ Roadmap

- [x] **Phase 1** — Full frontend (10 pages, dark/light mode, Framer Motion, responsive)
- [ ] **Phase 2** — Backend API (FastAPI + PostgreSQL, auth, listings CRUD, real-time updates)
- [ ] **Phase 3** — AI Engine (LLM integration, rubric scoring, anti-cheat for screening mode)
- [ ] **Phase 4** — Payments (Razorpay/Stripe, Pro/Enterprise plans)
- [ ] **Phase 5** — Growth (referral system, trainings module, email/push notifications)
- [ ] **Phase 6** — Advanced AI (voice interviews, bias-audit tooling, college T&P cell accounts)

---

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

```bash
# 1. Fork the repo
# 2. Create your feature branch
git checkout -b feature/your-feature-name

# 3. Commit your changes
git commit -m "feat: add your feature"

# 4. Push and open a request PR
git push origin feature/your-feature-name
```

Please follow [Conventional Commits](https://www.conventionalcommits.org/) for commit messages.

---

## 📜 License

This project is licensed under the **MIT License** — see [LICENSE](LICENSE) for details.

---

<div align="center">

Built with ❤️ by **Satyam Kumar Jha**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0077B5?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/satyam-kumar-jha-27545a288)
[![GitHub](https://img.shields.io/badge/GitHub-Follow-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/Jhas876622)

*If this project helped you, consider giving it a ⭐*

</div>
