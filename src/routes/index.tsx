import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState, useCallback } from "react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { ScrollReveal } from "@/components/site/ScrollReveal";
import { ActivityTicker } from "@/components/site/ActivityTicker";
import { ResumeScoreWidget } from "@/components/site/ResumeScoreWidget";
import { MagneticButton } from "@/components/site/MagneticButton";
import { Testimonials } from "@/components/site/Testimonials";
import { SankalpProposalSection } from "@/components/site/SankalpProposalSection";
import { internships, pipelineOrder, statusLabel, courses } from "@/lib/mock-data";
import { toast } from "sonner";
import {
  BookOpen,
  Clock,
  Star,
  ArrowRight,
  GraduationCap,
  Sparkles,
  FileText,
  UserCheck,
  Video,
  Award,
  Zap,
  Shield,
  Users,
  TrendingUp,
  BarChart3,
  CheckCircle2,
  Briefcase,
  Terminal,
  Palette,
  Cpu,
  Building2,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Landing,
});


// ─── Animated Counter ─────────────────────────────────────────────────────────
function CountUp({ value, duration = 1.8, suffix = "" }: { value: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let frame = 0;
    const totalFrames = Math.round(duration * 60);
    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
    const tick = () => {
      frame++;
      const progress = easeOut(frame / totalFrames);
      setCount(Math.round(progress * value));
      if (frame < totalFrames) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [started, value, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

// ─── Live Timestamp ────────────────────────────────────────────────────────────
function LiveTimestamp() {
  const [seconds, setSeconds] = useState(8);
  useEffect(() => {
    const interval = setInterval(() => setSeconds((p) => (p >= 59 ? 0 : p + 1)), 1000);
    return () => clearInterval(interval);
  }, []);
  return <span className="font-mono text-[12px] font-medium text-foreground/65">Updated {seconds}s ago</span>;
}

// ─── Skeleton Shimmer Card ──────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 overflow-hidden">
      <div className="flex items-start justify-between">
        <div className="size-12 rounded-xl skeleton-shimmer" />
        <div className="h-5 w-16 rounded-full skeleton-shimmer" />
      </div>
      <div className="mt-5 h-5 w-3/4 rounded skeleton-shimmer" />
      <div className="mt-2 h-3 w-1/2 rounded skeleton-shimmer" />
      <div className="mt-5 flex gap-4 border-t border-border/40 pt-4">
        <div className="h-3 w-20 rounded skeleton-shimmer" />
        <div className="h-3 w-16 rounded skeleton-shimmer" />
      </div>
    </div>
  );
}

// ─── Tilt Card ─────────────────────────────────────────────────────────────────
function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const rotateXSpring = useSpring(0, { stiffness: 300, damping: 20 });
  const rotateYSpring = useSpring(0, { stiffness: 300, damping: 20 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });
    rotateXSpring.set(((rect.height / 2 - y) / (rect.height / 2)) * 6);
    rotateYSpring.set(((x - rect.width / 2) / (rect.width / 2)) * 6);
  }, [rotateXSpring, rotateYSpring]);

  const handleMouseLeave = () => {
    setIsHovered(false);
    rotateXSpring.set(0);
    rotateYSpring.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX: rotateXSpring, rotateY: rotateYSpring, transformPerspective: 1000 }}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(220px circle at ${mousePos.x}px ${mousePos.y}px, oklch(0.6 0.25 266 / 0.12), transparent 70%)`,
        }}
      />
      {children}
    </motion.div>
  );
}

// ─── Company Logo Marquee ──────────────────────────────────────────────────────
const LOGOS = [
  "Razorpay", "CRED", "Zepto", "Groww", "Zomato", "Meesho",
  "BrowserStack", "Unacademy", "Ola", "Swiggy", "PhonePe", "Paytm",
];

function Marquee() {
  return (
    <div className="relative overflow-hidden py-2">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
      <div className="flex gap-4 animate-marquee whitespace-nowrap">
        {[...LOGOS, ...LOGOS].map((logo, i) => (
          <div
            key={i}
            className="inline-flex shrink-0 items-center rounded-xl border border-border/60 bg-card/60 px-5 py-2.5 text-sm font-bold text-muted-foreground backdrop-blur-sm"
          >
            {logo}
          </div>
        ))}
      </div>
    </div>
  );
}

// Stage icon map
const stageIcons: Record<string, React.ElementType> = {
  applied: FileText,
  shortlisted: UserCheck,
  interview: Video,
  selected: Award,
  rejected: FileText,
};

// ─── Main Landing Page ─────────────────────────────────────────────────────────
function Landing() {
  const featuredInternships = internships.slice(0, 3);
  const featuredCourses = courses.slice(0, 3);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 1800);
    return () => clearTimeout(t);
  }, []);

  // Parallax blobs reacting to mouse
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const blob1X = useSpring(useTransform(mouseX, [0, 1], [-24, 24]), { stiffness: 30, damping: 18 });
  const blob1Y = useSpring(useTransform(mouseY, [0, 1], [-16, 16]), { stiffness: 30, damping: 18 });
  const blob2X = useSpring(useTransform(mouseX, [0, 1], [24, -24]), { stiffness: 25, damping: 20 });
  const blob2Y = useSpring(useTransform(mouseY, [0, 1], [16, -16]), { stiffness: 25, damping: 20 });

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />

      {/* ─── HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-8 pb-16 md:pt-12 md:pb-24" onMouseMove={handleHeroMouseMove}>
        {/* Dot-grid texture */}
        <div
          className="pointer-events-none absolute inset-0 -z-20 opacity-[0.035]"
          style={{
            backgroundImage: `radial-gradient(circle, oklch(0.4 0.15 270) 1px, transparent 1px)`,
            backgroundSize: "28px 28px",
          }}
        />
        {/* Floating parallax blobs */}
        <motion.div style={{ x: blob1X, y: blob1Y }} className="pointer-events-none absolute -top-40 right-0 size-[600px] rounded-full bg-primary/10 blur-3xl opacity-60" />
        <motion.div style={{ x: blob2X, y: blob2Y }} className="pointer-events-none absolute top-40 -left-40 size-[500px] rounded-full bg-accent/10 blur-3xl opacity-60" />

        <div className="mx-auto grid max-w-[1440px] gap-12 lg:gap-16 px-4 sm:px-6 md:px-8 lg:px-10 lg:grid-cols-2 lg:items-center">
          <motion.div variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } } }} initial="hidden" animate="show">
            {/* Live badge */}
            <motion.div
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } } }}
              className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card px-3.5 py-1.5 text-[13px] font-semibold text-muted-foreground shadow-sm"
            >
              <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <CountUp value={2491} /> open internships this week
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } } }}
              className="mt-6 text-[52px] md:text-[64px] lg:text-[72px] font-extrabold leading-[1.05] tracking-tight"
            >
              Prove your skills.{" "}<br className="hidden md:inline" />
              <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
                Skip the resume queue.
              </span>
            </motion.h1>

            <motion.p
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } } }}
              className="mt-3 text-[18px] leading-[1.6] max-w-[480px] text-muted-foreground"
            >
              Practice unlimited AI mock interviews for free, enroll in certified upskilling courses, and apply to elite internships with a scorecard recruiters trust.
            </motion.p>

            <motion.div
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } } }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <MagneticButton>
                <Link
                  to="/internships"
                  className="rounded-[10px] bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground transition-all hover:-translate-y-0.5"
                  style={{ boxShadow: "0 4px 16px -2px oklch(0.58 0.23 270 / 0.45), 0 0 0 1px oklch(0.58 0.23 270 / 0.12)" }}
                >
                  Find Internships →
                </Link>
              </MagneticButton>
              <MagneticButton strength={0.2}>
                <Link to="/courses" className="rounded-[10px] border border-border bg-card/60 px-6 py-3.5 text-sm font-bold transition-all hover:bg-secondary hover:border-primary/30">
                  Explore Courses
                </Link>
              </MagneticButton>
            </motion.div>

            {/* Trust microcopy */}
            <motion.p
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } } }}
              className="mt-3 text-[12px] text-muted-foreground/75 font-medium tracking-tight"
            >
              No credit card required · Free forever for students
            </motion.p>

            <motion.div
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } } }}
              className="mt-12 flex items-center gap-6"
            >
              <div className="flex -space-x-2">
                {["oklch(0.65 0.2 270)", "oklch(0.7 0.22 330)", "oklch(0.72 0.17 65)", "oklch(0.62 0.16 155)"].map((c, i) => (
                  <div key={i} className="size-9 rounded-full border-2 border-background" style={{ background: c }} />
                ))}
                <div className="grid size-9 place-items-center rounded-full border-2 border-background bg-foreground text-[10px] font-extrabold text-background">+2k</div>
              </div>
              <p className="text-sm font-bold text-muted-foreground">
                Trusted by <CountUp value={500} suffix="+" /> verified companies across India
              </p>
            </motion.div>
          </motion.div>

          {/* Signature pipeline card */}
          <div className="relative">
          {/* Floating live-match notification badge */}
          <motion.div
            initial={{ opacity: 0, x: 24, y: -8, rotate: 3 }}
            animate={{ opacity: 1, x: 0, y: 0, rotate: 3 }}
            transition={{ duration: 0.6, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute -top-4 -right-2 z-30 flex items-center gap-2 rounded-xl border border-emerald-200/60 bg-white dark:bg-card dark:border-emerald-900/40 px-3 py-2 shadow-xl shadow-emerald-500/10 backdrop-blur-sm"
          >
            <span className="flex size-2 shrink-0">
              <span className="absolute inline-flex size-2 animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            <div className="leading-tight">
              <p className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">New match</p>
              <p className="text-[11px] font-semibold text-foreground">UI/UX Intern @ Swiggy</p>
            </div>
          </motion.div>

          <TiltCard className="rounded-3xl border border-blue-100/50 dark:border-blue-900/30 bg-gradient-to-br from-blue-50/40 to-indigo-50/20 dark:from-blue-950/15 dark:to-indigo-950/5 shadow-elevated">
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }} className="p-8">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="font-mono text-[12px] font-bold uppercase tracking-wider text-primary leading-none">Live application tracker</p>
                  <h3 className="mt-2 text-lg font-extrabold">Frontend Intern · Razorpay</h3>
                </div>
                <LiveTimestamp />
              </div>

              <div className="relative flex items-center justify-between gap-2">
                <div className="absolute left-0 top-5 h-0.5 w-full bg-muted/60" />
                <motion.div initial={{ width: 0 }} animate={{ width: "66.6%" }} transition={{ duration: 1.4, delay: 0.6, ease: [0.16, 1, 0.3, 1] }} className="absolute left-0 top-5 h-0.5 bg-primary" />
                {pipelineOrder.map((stage, idx) => {
                  const active = idx <= 2;
                  const current = idx === 2;
                  const Icon = stageIcons[stage];
                  return (
                    <div key={stage} className="relative z-10 flex flex-col items-center gap-2">
                      <div className="relative">
                        {current && <div className="absolute inset-0 size-10 rounded-full bg-interview/25 animate-ping -z-10" />}
                        <div className={`grid size-10 place-items-center rounded-full ring-4 transition-all duration-300 ${current ? "bg-interview text-white ring-interview/20 shadow-md" : active ? "bg-primary text-primary-foreground ring-primary/10" : "bg-muted text-muted-foreground ring-transparent"}`}>
                          <Icon className="size-4" />
                        </div>
                      </div>
                      <span className={`font-mono text-[12px] font-semibold uppercase tracking-wide ${current ? "text-interview" : active ? "text-foreground" : "text-muted-foreground"}`}>
                        {statusLabel[stage]}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 rounded-[10px] border border-border/80 bg-primary/5 p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-mono text-[12px] font-bold uppercase tracking-wider text-primary">Next step</p>
                    <p className="mt-1 font-bold">AI Technical Screening · 15 min</p>
                    <p className="mt-1 text-xs text-muted-foreground">Advisory scorecard, human-reviewed</p>
                  </div>
                  <Link to="/interview" className="rounded-[10px] bg-primary px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-primary-foreground shadow-sm hover:opacity-90 transition-all">
                    Join now
                  </Link>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
                {[{ label: "Communication", value: 84 }, { label: "Domain", value: 76 }, { label: "Problem-solving", value: 81 }].map((m) => (
                  <div key={m.label} className="rounded-xl border border-border/40 bg-secondary/30 p-3">
                    <p className="font-mono text-[32px] font-bold leading-none text-primary tabular-nums">
                      <CountUp value={m.value} />
                    </p>
                    <p className="mt-1.5 text-[12px] font-semibold text-muted-foreground uppercase tracking-wide">{m.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </TiltCard>
          </div>
        </div>
      </section>

      {/* ─── ACTIVITY TICKER ────────────────────────────────────────────────── */}
      <ActivityTicker />

      {/* ─── HOW THE AI INTERVIEW WORKS — 3-step strip ─────────────────────── */}
      <section className="border-b border-border/40 bg-gradient-to-b from-secondary/5 to-transparent py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-10">
          <ScrollReveal>
            <div className="mb-14 text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5 text-[12px] font-semibold text-primary">
                <Sparkles className="size-3" /> How the AI Interview Works
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight">Three steps to a better application</h2>
              <p className="mt-2 text-[15px] text-muted-foreground">No coaching. No gatekeeping. Just your skills, fairly assessed.</p>
            </div>
          </ScrollReveal>

          <div className="relative grid gap-6 md:grid-cols-3">
            {/* Connecting dashed line — desktop only */}
            <div className="pointer-events-none absolute top-12 left-[calc(16.67%+1.8rem)] right-[calc(16.67%+1.8rem)] hidden h-px border-t-2 border-dashed border-border/60 md:block" />

            {[
              {
                step: "01",
                icon: GraduationCap,
                color: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
                title: "Pick a role & start",
                desc: "Choose from Frontend, Design, Marketing, Data and more. No account needed — jump straight in.",
              },
              {
                step: "02",
                icon: Video,
                color: "bg-primary/10 text-primary",
                title: "Answer AI-generated questions",
                desc: "8 timed questions, adapted to the role. Type or speak your answer — the AI evaluates depth, not just keywords.",
              },
              {
                step: "03",
                icon: Award,
                color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
                title: "Get your scorecard",
                desc: "Instant rubric: Communication · Domain · Problem-solving. Download or attach to any application in one click.",
              },
            ].map((item, i) => (
              <ScrollReveal key={item.step} delay={i * 0.12}>
                <TiltCard className="relative flex flex-col rounded-2xl border border-border bg-card p-7 hover:border-primary/30 hover:shadow-md transition-all duration-300">
                  {/* Top bar inside card padding box - prevents overflow clipping */}
                  <div className="flex items-center justify-between mb-5">
                    <div className={`grid size-12 place-items-center rounded-xl ${item.color}`}>
                      <item.icon className="size-6" />
                    </div>
                    <span className="rounded-full border border-border bg-secondary/50 px-3 py-1 font-mono text-[11px] font-extrabold text-muted-foreground shadow-sm">
                      Step {item.step}
                    </span>
                  </div>
                  <h3 className="mt-2 text-[17px] font-bold leading-tight">{item.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{item.desc}</p>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.15}>
            <div className="mt-10 flex justify-center">
              <Link
                to="/practice"
                className="inline-flex items-center gap-2 rounded-[10px] border border-primary/30 bg-primary/5 px-6 py-3 text-sm font-bold text-primary transition-all hover:bg-primary hover:text-primary-foreground"
              >
                Try a free practice interview <ArrowRight className="size-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── EMPLOYER PREVIEW DASHBOARD CARD ───────────────────────────────── */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-10 py-24 border-b border-border/40">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left — copy */}
          <ScrollReveal direction="left">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5 text-[12px] font-semibold text-primary">
              <Users className="size-3" /> For Hiring Teams
            </span>
            <h2 className="mt-5 text-4xl font-extrabold tracking-tight leading-tight text-balance">
              Your shortlist,<br />pre-ranked by AI.
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-muted-foreground max-w-md">
              Every candidate takes the same AI-conducted first round. You see a sortable dashboard with rubric scores, transcripts, and skill tags — before opening a single resume.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Standardised first-round — no bias in question delivery",
                "Sortable rubric table: Communication · Domain · Problem-solving",
                "One-click calendar invite to top scorers",
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-[14px] text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                  {pt}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/employer"
                className="rounded-[10px] bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-all hover:-translate-y-0.5"
                style={{ boxShadow: "0 4px 16px -2px oklch(0.58 0.23 270 / 0.40)" }}
              >
                Post an internship
              </Link>
              <Link to="/employer" className="rounded-[10px] border border-border px-6 py-3 text-sm font-bold transition-all hover:bg-secondary">
                See live demo →
              </Link>
            </div>
          </ScrollReveal>

          {/* Right — mock dashboard card */}
          <ScrollReveal direction="right" delay={0.1}>
            <TiltCard className="rounded-3xl border border-border bg-card shadow-elevated overflow-visible">
              <div className="p-6">
                {/* Card header */}
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <p className="font-mono text-[12px] font-bold uppercase tracking-wider text-primary">Applicant dashboard</p>
                    <h3 className="mt-1 text-base font-extrabold">Frontend Intern · Razorpay</h3>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-200/50 dark:border-emerald-900/30 px-2.5 py-1">
                    <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">Live · 24 applicants</span>
                  </div>
                </div>

                {/* Column headers */}
                <div className="grid grid-cols-[1fr_auto_auto_auto] gap-x-3 items-center px-3 mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Candidate</span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground w-10 text-center">Comm</span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground w-10 text-center">Domain</span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground w-14 text-center">Action</span>
                </div>

                {/* Applicant rows */}
                <div className="space-y-2">
                  {[
                    { name: "Arjun Sharma", role: "React · TypeScript", comm: 91, domain: 87, tag: "shortlist", tagColor: "bg-primary/10 text-primary border-primary/20" },
                    { name: "Priya Nair", role: "Vue · Python", comm: 84, domain: 79, tag: "review", tagColor: "bg-interview/10 text-interview border-interview/20" },
                    { name: "Kabir Mehta", role: "Next.js · AWS", comm: 78, domain: 82, tag: "pending", tagColor: "bg-muted text-muted-foreground border-border" },
                    { name: "Sneha Kulkarni", role: "React · Node", comm: 72, domain: 68, tag: "pending", tagColor: "bg-muted text-muted-foreground border-border" },
                  ].map((applicant, i) => (
                    <motion.div
                      key={applicant.name}
                      initial={{ opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.3 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                      className="grid grid-cols-[1fr_auto_auto_auto] gap-x-3 items-center rounded-xl border border-border/60 bg-secondary/30 px-3 py-2.5 hover:bg-secondary/60 transition-colors"
                    >
                      <div>
                        <p className="text-[13px] font-bold leading-tight">{applicant.name}</p>
                        <p className="text-[11px] text-muted-foreground">{applicant.role}</p>
                      </div>
                      <div className="w-10 text-center">
                        <span className="font-mono text-[14px] font-extrabold text-primary tabular-nums">{applicant.comm}</span>
                      </div>
                      <div className="w-10 text-center">
                        <span className="font-mono text-[14px] font-extrabold text-primary tabular-nums">{applicant.domain}</span>
                      </div>
                      <div className="w-14 text-center">
                        <span className={`inline-flex rounded-full border px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider ${applicant.tagColor}`}>
                          {applicant.tag}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Footer */}
                <div className="mt-4 flex items-center justify-between border-t border-border/40 pt-4">
                  <p className="text-[11px] text-muted-foreground font-medium">Showing top 4 of 24 · sorted by composite score</p>
                  <Link to="/employer" className="text-[12px] font-bold text-primary hover:underline">
                    View all →
                  </Link>
                </div>
              </div>
            </TiltCard>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── RESUME SCORE WIDGET ────────────────────────────────────────────── */}
      <ResumeScoreWidget />

      {/* ─── SANKALP COE & PROPOSAL PDF SECTION ─────────────────────────────── */}
      <SankalpProposalSection />

      {/* ─── STATS STRIP ───────────────────────────────────────────────────── */}

      <section className="border-y border-border/40 bg-secondary/10 py-5">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-10">
          <div className="flex flex-wrap justify-around gap-8">
            {[
              { icon: Users, label: "Candidates Placed (8 Yrs)", value: 50000, suffix: "+" },
              { icon: TrendingUp, label: "Placed Above ₹3 LPA", value: 3000, suffix: "+" },
              { icon: Building2, label: "Skill Centres Nationwide", value: 35, suffix: "+" },
              { icon: BarChart3, label: "IT & Data Placement Rate", value: 98, suffix: "%" },
            ].map(({ icon: Icon, label, value, suffix }) => (
              <ScrollReveal key={label} delay={0.05}>
                <div className="flex items-center gap-3">
                  <div className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </div>
                  <div>
                    <p className="font-mono text-2xl font-extrabold text-foreground tabular-nums leading-none">
                      <CountUp value={value} suffix={suffix} />
                    </p>
                    <p className="text-[11px] font-semibold text-muted-foreground">{label}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS — BENTO GRID ─────────────────────────────────────── */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-10 pt-16 pb-24 border-b border-border/40">
        <ScrollReveal>
          <span className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
            <Sparkles className="size-3" /> Core Methodology
          </span>
          <h2 className="mt-4 max-w-2xl text-4xl font-extrabold tracking-tight text-balance md:text-5xl">
            Interviewed by AI.<br />Reviewed by humans.
          </h2>
        </ScrollReveal>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {/* Big feature card — col span 1, but taller */}
          <ScrollReveal delay={0.05} direction="left">
            <TiltCard className="flex flex-col rounded-2xl border border-border bg-card p-8 hover:border-primary/40 hover:shadow-lg transition-all duration-300 min-h-[340px]">
              <div className="grid size-12 place-items-center rounded-xl bg-primary/10">
                <Zap className="size-6 text-primary" />
              </div>
              <div className="mt-auto">
                <h3 className="text-2xl font-bold">Take a mock interview</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Free, unlimited practice. Pick a role, get 8 questions, timed per question — delivered as an interactive AI chat. No signup required to try.
                </p>
                <Link to="/interview" className="mt-6 inline-flex items-center gap-2 rounded-[10px] bg-primary px-5 py-3 text-sm font-bold text-primary-foreground">
                  Try it free <ArrowRight className="size-4" />
                </Link>
              </div>
            </TiltCard>
          </ScrollReveal>

          {/* Top-right */}
          <ScrollReveal delay={0.1}>
            <TiltCard className="rounded-2xl border border-border bg-card p-7 hover:border-primary/40 hover:shadow-lg transition-all duration-300 min-h-[160px] flex flex-col">
              <div className="grid size-10 place-items-center rounded-xl bg-emerald-500/10">
                <BarChart3 className="size-5 text-emerald-500" />
              </div>
              <h3 className="mt-4 text-lg font-bold">Rubric-based scorecard</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">Communication, Domain, Problem-solving — each with a breakdown and a coaching tip to improve.</p>
            </TiltCard>
          </ScrollReveal>

          {/* Top-right 2 */}
          <ScrollReveal delay={0.15}>
            <TiltCard className="rounded-2xl border border-border bg-gradient-to-br from-indigo-50/50 to-violet-50/30 dark:from-indigo-950/20 dark:to-violet-950/10 p-7 hover:border-primary/40 hover:shadow-lg transition-all duration-300 min-h-[160px] flex flex-col">
              <div className="grid size-10 place-items-center rounded-xl bg-primary/10">
                <Shield className="size-5 text-primary" />
              </div>
              <h3 className="mt-4 text-lg font-bold">Apply with your scorecard</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">Recruiters see your AI scorecard alongside your resume. Advisory only — the human always decides.</p>
            </TiltCard>
          </ScrollReveal>

          <div className="md:col-span-3">
            <ScrollReveal delay={0.2} direction="right">
              <TiltCard className="rounded-2xl border border-border bg-card p-7 text-foreground hover:border-primary/40 hover:shadow-lg transition-all duration-300">
              <div className="flex flex-wrap items-center justify-between gap-6">
                <div>
                  <div className="grid size-10 place-items-center rounded-xl bg-primary/10">
                    <CheckCircle2 className="size-5 text-primary" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold">500+ companies, zero gatekeeping</h3>
                  <p className="mt-2 text-sm text-muted-foreground max-w-md leading-relaxed">
                    Every applicant gets the same AI-first round — no connections needed. Skill wins over pedigree.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {["Razorpay", "CRED", "Zepto", "Groww", "Swiggy", "PhonePe"].map((c) => (
                    <div key={c} className="rounded-lg border border-border bg-secondary/50 px-4 py-2 text-xs font-bold text-foreground">{c}</div>
                  ))}
                </div>
              </div>
            </TiltCard>
          </ScrollReveal>
        </div>
        </div>
      </section>

      {/* ─── TRUSTED BY — MARQUEE ──────────────────────────────────────────── */}
      <section className="py-10 border-b border-border/40">
        <ScrollReveal>
          <p className="text-center text-xs font-mono font-bold uppercase tracking-widest text-muted-foreground mb-6">
            Trusted by top startups &amp; companies
          </p>
        </ScrollReveal>
        <Marquee />
      </section>

      {/* ─── TRENDING COURSES ──────────────────────────────────────────────── */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-10 py-24 border-b border-border/40">
        <div className="mb-10 flex items-end justify-between border-b border-border/40 pb-6">
          <ScrollReveal>
            <span className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
              <GraduationCap className="size-3.5" /> Skill-Up Catalog
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight">Trending certification courses</h2>
          </ScrollReveal>
          <Link to="/courses" className="text-sm font-bold text-primary flex items-center gap-1 hover:underline shrink-0">
            View all <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading
            ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
            : featuredCourses.map((course, i) => (
              <ScrollReveal key={course.id} delay={i * 0.1}>
                <TiltCard className="group flex flex-col h-full overflow-hidden rounded-2xl border border-border bg-card hover:border-primary/40 hover:shadow-lg transition-all duration-300">
                  {/* Geometric Illustration Container (Replaces neon thumbnails) */}
                  <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-secondary/50 to-muted flex items-center justify-center border-b border-border/40 select-none">
                    {/* Grid pattern overlay */}
                    <div
                      className="pointer-events-none absolute inset-0 opacity-[0.06]"
                      style={{
                        backgroundImage: `radial-gradient(circle, var(--color-foreground) 1px, transparent 1px)`,
                        backgroundSize: "16px 16px",
                      }}
                    />
                    {/* Glowing category-specific halo background */}
                    <div className={`absolute size-24 rounded-full blur-2xl opacity-20 -top-4 -right-4 ${
                      course.category === "Engineering" ? "bg-primary" :
                      course.category === "Design" ? "bg-accent" : "bg-emerald-500"
                    }`} />
                    
                    {/* Floating geometric badge */}
                    <div className="grid size-14 place-items-center rounded-2xl bg-card border border-border/80 shadow-sm transition-transform duration-500 group-hover:scale-110">
                      {course.category === "Full Stack Web Development" && <Terminal className="size-6 text-primary" />}
                      {course.category === "Digital Marketing" && <Palette className="size-6 text-accent" />}
                      {course.category === "Banking Training" && <Cpu className="size-6 text-emerald-500" />}
                    </div>

                    <span className="absolute bottom-3 left-3 rounded-lg bg-card/90 backdrop-blur-md px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-foreground border border-border/60">{course.category}</span>
                    <span className="absolute bottom-3 right-3 rounded-lg bg-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">{course.price}</span>
                  </div>
                  <div className="flex flex-grow flex-col p-6">
                    <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground">
                      <span className="flex items-center gap-1"><Clock className="size-3.5 text-primary" />{course.duration}</span>
                      <span className="flex items-center gap-1"><BookOpen className="size-3.5 text-primary" />{course.lessonsCount} Modules</span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold transition-colors group-hover:text-primary">{course.title}</h3>
                    <p className="mt-2 text-xs text-muted-foreground line-clamp-2">{course.description}</p>
                    <div className="mt-5 border-t border-border/40 pt-4 flex items-center justify-between">
                      <span className="text-xs font-semibold text-muted-foreground">By {course.instructor}</span>
                      <div className="flex items-center gap-1 rounded-lg bg-secondary/60 px-2 py-0.5">
                        <Star className="size-3 text-amber-500 fill-amber-500" />
                        <span className="text-xs font-bold">{course.rating}</span>
                      </div>
                    </div>
                    <Link to="/courses" className="mt-5 text-center rounded-[10px] bg-secondary/40 border border-border/80 py-2.5 text-xs font-bold group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-transparent transition-all duration-300">
                      View Details
                    </Link>
                  </div>
                </TiltCard>
              </ScrollReveal>
            ))
          }
        </div>
      </section>

      {/* ─── FEATURED INTERNSHIPS ──────────────────────────────────────────── */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-10 py-24 border-b border-border/40">
        <div className="mb-10 flex items-end justify-between border-b border-border/40 pb-6">
          <ScrollReveal>
            <span className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
              <Sparkles className="size-3" /> Direct Placement
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight">Featured opportunities</h2>
          </ScrollReveal>
          <Link to="/internships" className="text-sm font-bold text-primary flex items-center gap-1 hover:underline shrink-0">
            View all 2,491 <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {isLoading
            ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
            : featuredInternships.map((it, i) => (
              <ScrollReveal key={it.id} delay={i * 0.1}>
                <TiltCard className="rounded-2xl border border-border bg-card hover:border-primary/40 hover:shadow-lg transition-all duration-300 h-full">
                  <Link to="/internships/$id" params={{ id: it.id }} className="group block p-6 h-full">
                    <div className="flex items-start justify-between">
                      <div className="grid size-12 place-items-center rounded-xl bg-secondary font-mono text-xs font-extrabold text-muted-foreground border border-border/60">
                        {it.company.slice(0, 2).toUpperCase()}
                      </div>
                      {it.aiRequired && (
                        <span className="rounded-full bg-primary/10 border border-primary/20 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-widest text-primary">AI screen</span>
                      )}
                    </div>
                    <h3 className="mt-5 text-lg font-bold transition-colors group-hover:text-primary leading-tight">{it.role}</h3>
                    <p className="text-xs text-muted-foreground font-medium mt-1">{it.company} · {it.location}{it.remote ? " (Remote friendly)" : ""}</p>
                    <div className="mt-5 flex gap-5 border-t border-border/40 pt-4 font-mono text-[10px] text-muted-foreground uppercase tracking-wider font-bold">
                      <span className="text-foreground">{it.stipend}</span>
                      <span>·</span>
                      <span className="text-foreground">{it.duration}</span>
                    </div>
                  </Link>
                </TiltCard>
              </ScrollReveal>
            ))
          }
        </div>
      </section>

      {/* ─── EMPLOYER CTA ──────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-10 py-24">
        <ScrollReveal delay={0.05}>
          <div className="relative overflow-hidden rounded-3xl bg-foreground p-10 text-background md:p-16 shadow-2xl">
            <div className="absolute -right-32 -top-32 size-96 rounded-full bg-primary/30 blur-3xl opacity-60" />
            <div className="relative grid gap-10 md:grid-cols-2 md:items-center">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-primary">For employers</p>
                <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-balance md:text-5xl leading-none">
                  Screen 500 applicants in an afternoon.
                </h2>
                <p className="mt-5 max-w-md text-base leading-relaxed opacity-80 font-medium">
                  Every applicant takes the same AI-conducted first round. You get a sortable table with rubric scorecards, transcripts, and skill tags — before you ever open a resume.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    onClick={() => {
                      toast.success("🎉 Internship posted!", {
                        description: "Your listing is now live and accepting AI-screened applicants.",
                        duration: 4000,
                      });
                    }}
                    className="rounded-[10px] bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-lg transition-transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                  >
                    Post an internship
                  </button>
                  <Link to="/employer" className="rounded-[10px] border border-white/20 px-6 py-3.5 text-sm font-bold transition-all hover:bg-white/10">
                    See employer dashboard
                  </Link>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3.5">
                {[
                  { k: 12000, label: "Verified organizations", suffix: "+" },
                  { k: 450000, label: "AI interviews delivered", suffix: "" },
                  { k: 38, label: "Faster to shortlist", suffix: "%" },
                  { k: 100, label: "Human-decided outcomes", suffix: "%" },
                ].map((s) => (
                  <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    <p className="font-mono text-2xl font-bold text-primary tabular-nums">
                      <CountUp value={s.k} suffix={s.suffix} />
                    </p>
                    <p className="mt-2 text-xs font-semibold opacity-70 leading-snug">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <Testimonials />
      <Footer />
    </div>
  );
}


