import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal } from "@/components/site/ScrollReveal";
import { TiltCard } from "@/components/site/TiltCard";
import {
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  Code2,
  Compass,
  GraduationCap,
  Landmark,
  Layers,
  MapPin,
  Megaphone,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserCheck,
  Users,
  Building2,
  Target,
  Rocket,
  Globe2,
} from "lucide-react";

export function SankalpProposalSection() {
  const [activeTab, setActiveTab] = useState<"it" | "vocational" | "banking" | "naps">("it");

  return (
    <div id="coe-proposal" className="relative overflow-hidden bg-background text-foreground py-20 border-b border-border/40">
      {/* Background Subtle Gradient Blobs */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
      
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-10">
        
        {/* ─── SECTION 1: HEADER & GOVT ACCREDITATION BADGES ───────────────────────── */}
        <ScrollReveal>
          <div className="text-center">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary shadow-sm">
                <ShieldCheck className="size-3.5" /> MCA Govt. of India Incorporated
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 text-xs font-bold text-blue-600 dark:text-blue-400 shadow-sm">
                <Award className="size-3.5" /> NASSCOM - FutureSkills Prime Partner
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 shadow-sm">
                <Landmark className="size-3.5" /> Skill India & Ministry of Labour Approved
              </span>
            </div>

            <h2 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl text-balance">
              Centre of Excellence (CoE) for <br />
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Skill & Entrepreneurship Development
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground leading-relaxed">
              SANKALP Training and Entrepreneurship Projects Pvt. Ltd. (STEP Pvt. Ltd.) — <em>"Give Wings to Dreams"</em>. 
              Bridging the gap between academic education and industry readiness since 2017.
            </p>
          </div>
        </ScrollReveal>

        {/* ─── SECTION 2: PDF IMPACT NUMBERS & KEY HIGHLIGHTS ────────────────────── */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Users,
              title: "50,000+ Placements",
              desc: "Candidates placed across 10th, 12th, ITI, Diploma, B.Tech, MCA, BBA & MBA in last 8 years.",
              badge: "8+ Years Track Record",
              color: "text-blue-500 bg-blue-500/10",
            },
            {
              icon: TrendingUp,
              title: "₹8.5 LPA Average Tech Pkg",
              desc: "3,000+ placed above ₹3 LPA with packages ranging up to ₹18.0 LPA in software & data analytics.",
              badge: "98% Placement Rate",
              color: "text-emerald-500 bg-emerald-500/10",
            },
            {
              icon: MapPin,
              title: "35+ Centres Nationwide",
              desc: "Pan-India presence across KALA AMB, Gurugram, Jamshedpur, Bengaluru, Pune & 14+ States.",
              badge: "Pan-India Network",
              color: "text-purple-500 bg-purple-500/10",
            },
            {
              icon: GraduationCap,
              title: "4,700+ Govt Beneficiaries",
              desc: "Trained under PMKVY, NAPS, NATS, FLEXI-MoU, D.Voc., B.Voc., and Earn While Learn schemes.",
              badge: "Govt Recognized",
              color: "text-amber-500 bg-amber-500/10",
            },
          ].map((stat, index) => (
            <ScrollReveal key={stat.title} delay={index * 0.08}>
              <TiltCard className="h-full rounded-2xl border border-border/80 bg-card/70 p-6 shadow-sm hover:border-primary/40 hover:shadow-md transition-all">
                <div className="flex items-center justify-between">
                  <div className={`grid size-11 place-items-center rounded-xl ${stat.color}`}>
                    <stat.icon className="size-5" />
                  </div>
                  <span className="rounded-full bg-secondary/80 px-2.5 py-0.5 font-mono text-[10px] font-bold text-muted-foreground border border-border/50">
                    {stat.badge}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-bold tracking-tight">{stat.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{stat.desc}</p>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>

        {/* ─── SECTION 3: INTERACTIVE PROGRAM CATEGORIES ────────────────────────── */}
        <div className="mt-20">
          <ScrollReveal>
            <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
                  Accredited Curricula & Offerings
                </span>
                <h3 className="mt-1 text-2xl font-extrabold sm:text-3xl">
                  SANKALP Training & Degree Programs
                </h3>
              </div>

              {/* Tab Selector */}
              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border/60 bg-card p-1.5 shadow-sm">
                {[
                  { id: "it", label: "Specialized IT", icon: Code2 },
                  { id: "vocational", label: "University Degrees", icon: GraduationCap },
                  { id: "banking", label: "Banking & Finance", icon: Landmark },
                  { id: "naps", label: "NAPS / NATS Apprenticeship", icon: Briefcase },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                        isActive
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                      }`}
                    >
                      <Icon className="size-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          {/* Tab Content Display */}
          <div className="mt-8">
            <AnimatePresence mode="wait">
              {activeTab === "it" && (
                <motion.div
                  key="it"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="grid gap-6 md:grid-cols-2"
                >
                  {/* Full Stack */}
                  <TiltCard className="rounded-2xl border border-border bg-card p-7 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-bold text-blue-600 dark:text-blue-400 border border-blue-500/20">
                        NASSCOM - FutureSkills Prime
                      </span>
                      <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        Avg ₹8.5 LPA Pkg
                      </span>
                    </div>
                    <h4 className="mt-4 text-xl font-bold">Full Stack Web Developer</h4>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      Client & server software engineering covering HTML, CSS, JavaScript, React, Node.js, Express, Django/Flask, MySQL, MongoDB, and PostgreSQL. Eligibility: MCA, B.Tech/B.E., M.Tech, BCA, B.Sc. IT/CS.
                    </p>
                    <ul className="mt-4 space-y-1.5 text-xs text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="size-3.5 text-emerald-500 shrink-0" />
                        <span>Online classes with campus offline support & hands-on labs</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="size-3.5 text-emerald-500 shrink-0" />
                        <span>Includes US-based Foundation Communication Training</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="size-3.5 text-emerald-500 shrink-0" />
                        <span>Package starts from ₹3.5 LPA to ₹18.0 LPA</span>
                      </li>
                    </ul>
                  </TiltCard>

                  {/* Digital Marketing */}
                  <TiltCard className="rounded-2xl border border-border bg-card p-7 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-purple-500/10 px-3 py-1 text-xs font-bold text-purple-600 dark:text-purple-400 border border-purple-500/20">
                        NASSCOM - FutureSkills Prime
                      </span>
                      <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        Avg ₹7.0 LPA Pkg
                      </span>
                    </div>
                    <h4 className="mt-4 text-xl font-bold">Digital Marketing & Analytics</h4>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      Master SEO, SEM, social media tactics, brand awareness, lead generation, and web conversion strategies. Eligibility: BA/MA, B.Com/M.Com, B.Sc/M.Sc, BBA/MBA, BCA, MCA, B.Tech.
                    </p>
                    <ul className="mt-4 space-y-1.5 text-xs text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="size-3.5 text-emerald-500 shrink-0" />
                        <span>End-to-end digital performance marketing & lead funnels</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="size-3.5 text-emerald-500 shrink-0" />
                        <span>Mock/QT & Technical Test prep by dedicated expert team</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="size-3.5 text-emerald-500 shrink-0" />
                        <span>Direct placement drives with 500+ top recruiter companies</span>
                      </li>
                    </ul>
                  </TiltCard>
                </motion.div>
              )}

              {activeTab === "vocational" && (
                <motion.div
                  key="vocational"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="grid gap-6 md:grid-cols-3"
                >
                  <TiltCard className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                    <span className="font-mono text-xs font-extrabold uppercase text-primary">Diploma Level</span>
                    <h4 className="mt-2 text-xl font-bold">D.Voc. (Diploma of Vocational)</h4>
                    <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                      NSQF aligned vocational diploma for 10th & 12th pass students. Combines classroom learning with immediate employment.
                    </p>
                  </TiltCard>
                  <TiltCard className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                    <span className="font-mono text-xs font-extrabold uppercase text-primary">Bachelor Level</span>
                    <h4 className="mt-2 text-xl font-bold">B.Voc. (Bachelor of Vocational)</h4>
                    <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                      3-year university degree program aligned with industry skill standards. Higher degree certification with assured jobs.
                    </p>
                  </TiltCard>
                  <TiltCard className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                    <span className="font-mono text-xs font-extrabold uppercase text-primary">Master Level</span>
                    <h4 className="mt-2 text-xl font-bold">M.Voc. (Master of Vocational)</h4>
                    <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                      Advanced post-graduate vocational degree for B.Voc. or equivalent graduates aiming for leadership roles in industry.
                    </p>
                  </TiltCard>
                </motion.div>
              )}

              {activeTab === "banking" && (
                <motion.div
                  key="banking"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-2xl border border-border bg-card p-7 shadow-sm"
                >
                  <div className="grid gap-8 md:grid-cols-2 md:items-center">
                    <div>
                      <span className="rounded-full bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-600 dark:text-amber-400 border border-amber-500/20">
                        100% Job Oriented Banking Track
                      </span>
                      <h4 className="mt-4 text-2xl font-bold">Banking & Financial Services Training</h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        3 to 6 months domain training for graduates with On-the-Job Training (OJT) and placement in top private banks & NBFCs.
                      </p>
                      <div className="mt-4 grid grid-cols-2 gap-2 text-xs font-semibold text-foreground">
                        <div className="flex items-center gap-1.5">✓ Financial Accounting</div>
                        <div className="flex items-center gap-1.5">✓ Quantitative Methods</div>
                        <div className="flex items-center gap-1.5">✓ Credit & Risk Analysis</div>
                        <div className="flex items-center gap-1.5">✓ Relationship Officer OJT</div>
                      </div>
                    </div>

                    <div className="rounded-xl border border-border/60 bg-secondary/30 p-5">
                      <p className="font-mono text-xs font-bold uppercase text-primary mb-3">Associated Bank Partners</p>
                      <div className="flex flex-wrap gap-2">
                        {["HDFC Bank", "ICICI Bank", "Axis Bank", "IDFC First Bank", "Top NBFCs"].map((bank) => (
                          <span key={bank} className="rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-bold text-foreground shadow-xs">
                            {bank}
                          </span>
                        ))}
                      </div>
                      <p className="mt-4 text-xs text-muted-foreground">
                        Eligibility: B.A., M.A., B.Com., M.Com., B.Sc., M.Sc., BBA & MBA candidates.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "naps" && (
                <motion.div
                  key="naps"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="grid gap-6 md:grid-cols-2"
                >
                  <TiltCard className="rounded-2xl border border-border bg-card p-7 shadow-sm">
                    <span className="font-mono text-xs font-extrabold uppercase text-emerald-600 dark:text-emerald-400">NAPS Scheme</span>
                    <h4 className="mt-2 text-xl font-bold">National Apprenticeship Promotion Scheme</h4>
                    <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                      For 5th to 12th pass & ITI candidates. On-the-job training (OJT) with government valid certificate and monthly stipend.
                    </p>
                    <p className="mt-3 text-xs font-semibold text-foreground">
                      Associated with: Mahindra Group, HUL, Johnson & Johnson, MINDA, ITC Group, Secure Meters, KDDL, Symbiosis Pharma.
                    </p>
                  </TiltCard>

                  <TiltCard className="rounded-2xl border border-border bg-card p-7 shadow-sm">
                    <span className="font-mono text-xs font-extrabold uppercase text-indigo-600 dark:text-indigo-400">NATS Scheme</span>
                    <h4 className="mt-2 text-xl font-bold">National Apprenticeship Training Scheme</h4>
                    <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                      For Diploma & Engineering/General Graduates. Gain hands-on technical practice in top IT & manufacturing plants for 1 year.
                    </p>
                    <p className="mt-3 text-xs font-semibold text-foreground">
                      Associated with: ZS Associates, HCL, WIPRO, Tech Mahindra, Zomato, Netgen IT Solutions, HSBC.
                    </p>
                  </TiltCard>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* ─── SECTION 4: 7-PHASE TRAINING METHODOLOGY & VIRTUAL TPO ────────────── */}
        <div className="mt-24 border-t border-border/40 pt-16">
          <ScrollReveal>
            <div className="text-center">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
                Structured Execution Roadmap
              </span>
              <h3 className="mt-2 text-3xl font-extrabold sm:text-4xl">
                SANKALP 7-Phase Training Methodology
              </h3>
              <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
                From candidate mobilization to post-placement 180-day tracking, ensuring 100% industry alignment.
              </p>
            </div>
          </ScrollReveal>

          {/* Phase Steps Grid */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-7">
            {[
              { phase: "01", title: "Mobilization", desc: "Outreach & Screening" },
              { phase: "02", title: "Training Delivery", desc: "Instructor Labs & Portfolios" },
              { phase: "03", title: "Industry Exposure", desc: "Live Projects & Guest Talks" },
              { phase: "04", title: "Placement Prep", desc: "Resume & AI Mock Tests" },
              { phase: "05", title: "Placement Exec", desc: "Employer Mapping & Drives" },
              { phase: "06", title: "Tracking", desc: "30-180 Day HR Verification" },
              { phase: "07", title: "Impact Eval", desc: "Salary & Career Growth" },
            ].map((p, i) => (
              <ScrollReveal key={p.phase} delay={i * 0.05}>
                <div className="flex flex-col items-center rounded-xl border border-border/60 bg-card p-4 text-center hover:border-primary/40 transition-colors h-full">
                  <span className="font-mono text-xs font-extrabold text-primary">Phase {p.phase}</span>
                  <h4 className="mt-2 text-xs font-bold leading-snug">{p.title}</h4>
                  <p className="mt-1 text-[11px] text-muted-foreground">{p.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* ─── SECTION 5: CORPORATE HIRING PARTNERS GRID ─────────────────────────── */}
        <div className="mt-20 border-t border-border/40 pt-16">
          <ScrollReveal>
            <div className="text-center">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
                Trusted Corporate Network
              </span>
              <h3 className="mt-2 text-3xl font-extrabold">
                Top Hiring & Placement Partners
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                SANKALP Group candidates are recruited by leading IT, Banking, Manufacturing & Healthcare brands nationwide.
              </p>
            </div>
          </ScrollReveal>

          {/* Partner Badges */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 max-w-4xl mx-auto">
            {[
              "HDFC Bank", "ICICI Bank", "Axis Bank", "IDFC First Bank", 
              "Mahindra Group", "WIPRO", "HCL", "Tech Mahindra", "ZS Associates",
              "Johnson & Johnson", "HUL", "ITC Group", "Zomato", "Microtek Group",
              "MINDA Group", "Secure Meters", "KDDL Limited", "Symbiosis Pharma",
              "Netgen IT Solutions", "HSBC"
            ].map((partner) => (
              <span
                key={partner}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card/80 px-4 py-2 text-xs font-bold text-foreground shadow-xs hover:border-primary/40 hover:scale-105 transition-all"
              >
                <Building2 className="size-3.5 text-primary" />
                {partner}
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}


