import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useMemo } from "react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { internships, type Status } from "@/lib/mock-data";
import {
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Clock,
  Briefcase,
  User,
  Heart,
  Bell,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  TrendingUp,
  FileText,
  Video,
  Award,
  Home,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { MagneticButton } from "@/components/site/MagneticButton";

function RubricBar({ label, value }: { label: string; value: number }) {
  const pct = Math.min(100, Math.max(0, value * 10));
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs font-semibold">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-mono text-primary">{value.toFixed(1)}/10</span>
      </div>
      <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
        <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Student Dashboard — SANKALP" },
      {
        name: "description",
        content: "Track your active applications, review past practice scores, and manage your profile completeness.",
      },
    ],
  }),
  component: DashboardPage,
});

// --- Mock Data ---
interface MockApplication {
  id: string;
  role: string;
  company: string;
  status: Status;
  appliedDate: string;
  updatedTime: string;
  hasAction: boolean;
  actionLabel?: string;
  aiScore?: number;
}

const INITIAL_APPLICATIONS: MockApplication[] = [
  {
    id: "app-1",
    role: "Frontend Developer Intern",
    company: "Razorpay",
    status: "interview",
    appliedDate: "Oct 12, 2026",
    updatedTime: "2 hours ago",
    hasAction: true,
    actionLabel: "Join AI Screening Round",
    aiScore: 82,
  },
  {
    id: "app-2",
    role: "UI/UX Designer Intern",
    company: "Swiggy",
    status: "shortlisted",
    appliedDate: "Oct 14, 2026",
    updatedTime: "1 day ago",
    hasAction: false,
  },
  {
    id: "app-3",
    role: "iOS Engineering Intern",
    company: "CRED",
    status: "selected",
    appliedDate: "Sep 28, 2026",
    updatedTime: "Oct 09, 2026",
    hasAction: false,
    aiScore: 91,
  },
  {
    id: "app-4",
    role: "Growth Marketing Intern",
    company: "Meesho",
    status: "applied",
    appliedDate: "Oct 15, 2026",
    updatedTime: "Just now",
    hasAction: false,
  },
  {
    id: "app-5",
    role: "Data Analyst Intern",
    company: "Zerodha",
    status: "rejected",
    appliedDate: "Sep 20, 2026",
    updatedTime: "Oct 02, 2026",
    hasAction: false,
    aiScore: 54,
  },
];

interface MockPracticeSession {
  id: string;
  role: string;
  date: string;
  overall: number;
  rubric: { communication: number; domain: number; problemSolving: number };
  strength: string;
  improvement: string;
}

const PAST_PRACTICE_SESSIONS: MockPracticeSession[] = [
  {
    id: "ps-1",
    role: "Frontend Developer",
    date: "Oct 18, 2026",
    overall: 84,
    rubric: { communication: 8.8, domain: 8.4, problemSolving: 8.1 },
    strength: "Framed technical patterns logically and avoided syntactic complexity.",
    improvement: "Include profiling tool details (e.g. React Profiler) in performance responses.",
  },
  {
    id: "ps-2",
    role: "Product Designer",
    date: "Oct 10, 2026",
    overall: 76,
    rubric: { communication: 7.8, domain: 7.6, problemSolving: 7.4 },
    strength: "Exhibited solid wireframing taxonomy and design system rules.",
    improvement: "Back interactive design statements with quantitative success KPIs.",
  },
];

const RECOMMENDED_MATCHES = [
  {
    id: "browserstack-sys",
    role: "Systems Engineer Intern",
    company: "BrowserStack",
    location: "Mumbai",
    remote: true,
    stipend: "₹45,000/mo",
    duration: "6 Months",
    whyRecommended: "Matches your React & scripting skills",
  },
  {
    id: "zolve-sre",
    role: "SRE Intern",
    company: "Zolve",
    location: "Bengaluru",
    remote: true,
    stipend: "₹40,000/mo",
    duration: "6 Months",
    whyRecommended: "Highly matches your Linux expertise",
  },
  {
    id: "flipkart-ds",
    role: "Data Science Intern",
    company: "Flipkart",
    location: "Bengaluru",
    remote: false,
    stipend: "₹35,000/mo",
    duration: "6 Months",
    whyRecommended: "Fits your Python programming metrics",
  },
];

const NOTIFICATIONS = [
  {
    id: "n-1",
    text: "Swiggy updated your application status to Shortlisted.",
    time: "2 hours ago",
    unread: true,
  },
  {
    id: "n-2",
    text: "New recommendation match: SRE Intern at Zolve.",
    time: "1 day ago",
    unread: false,
  },
  {
    id: "n-3",
    text: "Reminder: Complete your SDE mock interview by end of week.",
    time: "3 days ago",
    unread: false,
  },
];

const STAGES = ["applied", "shortlisted", "interview", "selected"] as const;
const STAGE_LABELS: Record<string, string> = {
  applied: "Applied",
  shortlisted: "Shortlisted",
  interview: "Interviewing",
  selected: "Selected",
  rejected: "Rejected",
};

// CountUp custom component
function StatCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;
    const totalMiliseconds = 800;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 20);
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) clearInterval(timer);
    }, incrementTime);
    return () => clearInterval(timer);
  }, [value]);
  return <span>{count}{suffix}</span>;
}

function DashboardPage() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "applications" | "practice" | "saved" | "profile">("dashboard");
  const [appFilter, setAppFilter] = useState<"all" | "progress" | "selected" | "rejected">("all");

  // State arrays for interactivity
  const [applicationsList, setApplicationsList] = useState<MockApplication[]>(INITIAL_APPLICATIONS);
  const [savedMatches, setSavedMatches] = useState(RECOMMENDED_MATCHES);
  
  // Profile completion status
  const [profileTasks, setProfileTasks] = useState([
    { id: "resume", text: "Upload Resume PDF", done: true },
    { id: "projects", text: "Link 2 Github projects", done: true },
    { id: "portfolio", text: "Add portfolio URL link", done: false },
    { id: "skills", text: "Verify 3 core skills", done: false },
  ]);

  const profileProgress = useMemo(() => {
    const done = profileTasks.filter((t) => t.done).length;
    return Math.round((done / profileTasks.length) * 100);
  }, [profileTasks]);

  const completeTask = (id: string) => {
    setProfileTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: true } : t))
    );
    toast.success("Profile updated successfully!");
  };

  // Expandable sessions
  const [expandedSession, setExpandedSession] = useState<string | null>(null);

  // Time aware header greeting
  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  }, []);

  // Filtered applications
  const filteredApps = useMemo(() => {
    return applicationsList.filter((app) => {
      if (appFilter === "progress") return app.status !== "selected" && app.status !== "rejected";
      if (appFilter === "selected") return app.status === "selected";
      if (appFilter === "rejected") return app.status === "rejected";
      return true;
    });
  }, [applicationsList, appFilter]);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between">
      <div>
        <Nav />

        {/* Dashboard Main layout container */}
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-10 py-12">
          {/* Header Row */}
          <div className="border-b border-border/40 pb-6 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-primary">
                Candidate Workspace
              </p>
              <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight md:text-4xl leading-tight">
                {greeting}, Aarav 👋
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                2 new matches today · 1 application in interviewing stage
              </p>
            </div>
            
            {/* Quick Actions */}
            <div className="flex gap-2">
              <Link
                to="/interview"
                className="rounded-xl border border-border bg-card px-5 py-2.5 text-xs font-bold hover:bg-secondary cursor-pointer transition-colors"
              >
                Start Practice Run
              </Link>
              <Link
                to="/internships"
                className="rounded-xl bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground shadow-md shadow-primary/20 hover:opacity-95"
              >
                Browse Internships
              </Link>
            </div>
          </div>

          {/* Quick Metrics grid */}
          <div className="mt-8 grid gap-4 grid-cols-2 md:grid-cols-4">
            {[
              { label: "Active Applications", val: 3, icon: Briefcase },
              { label: "AI Screening Scheduled", val: 1, icon: Clock },
              { label: "Verified Shortlists", val: 2, icon: CheckCircle2 },
              { label: "Best AI Scorecard", val: 91, icon: Sparkles, suffix: "%" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-border bg-card p-5 shadow-sm flex items-center justify-between">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    {stat.label}
                  </p>
                  <p className="mt-2 font-mono text-3xl font-black text-primary leading-none">
                    <StatCounter value={stat.val} suffix={stat.suffix} />
                  </p>
                </div>
                <div className="grid size-9 place-items-center rounded-xl bg-secondary text-muted-foreground border border-border/60">
                  <stat.icon className="size-4.5" />
                </div>
              </div>
            ))}
          </div>

          {/* Navigation and Tab Workspace */}
          <div className="mt-10 grid gap-8 lg:grid-cols-[200px_1fr]">
            
            {/* NAVIGATION CONTROLS */}
            <aside className="space-y-1">
              {[
                { id: "dashboard", label: "Dashboard", icon: Home },
                { id: "applications", label: "Applications", icon: Briefcase },
                { id: "practice", label: "Practice Runs", icon: Video },
                { id: "saved", label: "Saved Jobs", icon: Heart },
                { id: "profile", label: "My Profile", icon: User },
              ].map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                      active
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/40"
                    }`}
                  >
                    <tab.icon className="size-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </aside>

            {/* TAB CONTENT SPACE */}
            <main className="space-y-8">
              <AnimatePresence mode="wait">
                
                {/* ─ TAB: DASHBOARD OVERVIEW ─ */}
                {activeTab === "dashboard" && (
                  <motion.div
                    key="tab-overview"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="grid gap-8 lg:grid-cols-[1fr_320px]"
                  >
                    
                    {/* Left: Applications & Practice preview */}
                    <div className="space-y-8">
                      {/* Active Applications list */}
                      <div>
                        <div className="mb-4 flex items-center justify-between">
                          <h2 className="text-xl font-extrabold tracking-tight">Active Applications</h2>
                          <button
                            onClick={() => setActiveTab("applications")}
                            className="text-xs font-bold text-primary hover:underline flex items-center gap-0.5"
                          >
                            View all <ChevronRight className="size-3.5" />
                          </button>
                        </div>

                        <div className="space-y-4">
                          {applicationsList.slice(0, 3).map((app, i) => (
                            <div key={app.id} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                              <div className="flex flex-wrap items-start justify-between gap-4">
                                <div>
                                  <h3 className="font-extrabold text-base text-foreground leading-tight hover:text-primary transition-colors cursor-pointer">
                                    {app.role}
                                  </h3>
                                  <p className="text-xs text-muted-foreground font-semibold mt-1">
                                    {app.company} · Applied {app.appliedDate} · Updated {app.updatedTime}
                                  </p>
                                </div>
                                <div className="flex items-center gap-2.5">
                                  {app.aiScore && (
                                    <span className="rounded-lg bg-primary/10 border border-primary/20 text-primary px-2.5 py-1 font-mono text-xs font-bold">
                                      AI Screened · {app.aiScore}%
                                    </span>
                                  )}
                                  <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                                    app.status === "selected" ? "bg-emerald-500/10 text-emerald-700 border-emerald-200/50" :
                                    app.status === "rejected" ? "bg-red-500/10 text-red-700 border-red-200/50" :
                                    "bg-blue-500/10 text-blue-700 border-blue-200/50"
                                  }`}>
                                    {STAGE_LABELS[app.status]}
                                  </span>
                                </div>
                              </div>

                              {/* Pipeline Stepper animation wrapper */}
                              {app.status !== "rejected" && (
                                <div className="relative mt-6 flex items-center justify-between">
                                  <div className="absolute left-3 right-3 top-1/2 h-0.5 -translate-y-1/2 bg-muted/80" />
                                  
                                  {/* Progress bar line */}
                                  <motion.div
                                    initial={{ width: 0 }}
                                    animate={{
                                      width: `${(STAGES.indexOf(app.status as any) / (STAGES.length - 1)) * 100}%`,
                                    }}
                                    transition={{ duration: 0.9, delay: 0.2 + i * 0.05 }}
                                    className="absolute left-3 top-1/2 h-0.5 -translate-y-1/2 bg-primary"
                                  />

                                  {STAGES.map((stg, idx) => {
                                    const stageIndex = STAGES.indexOf(app.status as any);
                                    const active = idx <= stageIndex;
                                    const current = idx === stageIndex;

                                    return (
                                      <div key={stg} className="relative z-10 flex flex-col items-center gap-1.5">
                                        <div className={`grid size-6 place-items-center rounded-full text-[10px] font-black ring-4 transition-all ${
                                          current ? "bg-primary text-primary-foreground ring-primary/20" :
                                          active ? "bg-primary text-primary-foreground ring-background" :
                                          "bg-muted text-muted-foreground ring-background"
                                        }`}>
                                          {idx + 1}
                                        </div>
                                        <span className={`font-mono text-[9px] font-bold uppercase tracking-wider ${active ? "text-foreground" : "text-muted-foreground"}`}>
                                          {STAGE_LABELS[stg]}
                                        </span>
                                      </div>
                                    );
                                  })}
                                </div>
                              )}

                              {/* Action prompt */}
                              {app.hasAction && app.actionLabel && (
                                <div className="mt-5 border-t border-border/40 pt-4 flex items-center justify-between">
                                  <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                                    <AlertCircle className="size-4 text-amber-500 animate-pulse" /> Take action to proceed to the next screening stage.
                                  </p>
                                  <Link
                                    to="/interview"
                                    className="rounded-lg bg-primary px-4 py-2 text-xs font-bold text-primary-foreground hover:opacity-95 shadow-sm"
                                  >
                                    {app.actionLabel}
                                  </Link>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Past practice runs summary */}
                      <div>
                        <h2 className="text-xl font-extrabold tracking-tight mb-4">Practice Screener Sessions</h2>
                        <div className="space-y-4">
                          {PAST_PRACTICE_SESSIONS.map((session) => {
                            const isExpanded = expandedSession === session.id;
                            return (
                              <div key={session.id} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <h4 className="font-extrabold text-sm">{session.role} Practice run</h4>
                                    <p className="text-xs text-muted-foreground mt-0.5">Attempted on {session.date}</p>
                                  </div>
                                  <div className="flex items-center gap-4">
                                    <span className="font-mono text-xl font-black text-primary">{session.overall}%</span>
                                    <button
                                      onClick={() => setExpandedSession(isExpanded ? null : session.id)}
                                      className="rounded-lg border border-border bg-secondary/30 px-3 py-1.5 text-xs font-bold hover:text-foreground cursor-pointer transition-colors"
                                    >
                                      {isExpanded ? "Hide scorecard" : "View breakdown"}
                                    </button>
                                  </div>
                                </div>

                                <AnimatePresence>
                                  {isExpanded && (
                                    <motion.div
                                      initial={{ opacity: 0, height: 0 }}
                                      animate={{ opacity: 1, height: "auto" }}
                                      exit={{ opacity: 0, height: 0 }}
                                      className="mt-6 border-t border-border/40 pt-5 space-y-4 overflow-hidden"
                                    >
                                      <div className="grid gap-4 sm:grid-cols-3">
                                        <RubricBar label="Communication" value={session.rubric.communication} />
                                        <RubricBar label="Domain Knowledge" value={session.rubric.domain} />
                                        <RubricBar label="Problem Solving" value={session.rubric.problemSolving} />
                                      </div>
                                      <div className="bg-secondary/40 border border-border/50 rounded-xl p-4 text-xs space-y-1.5 leading-relaxed mt-2">
                                        <p className="font-bold text-foreground">Strength: <span className="font-medium text-muted-foreground">{session.strength}</span></p>
                                        <p className="font-bold text-foreground">Focus Area: <span className="font-medium text-muted-foreground">{session.improvement}</span></p>
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Right sidebar: Profile completness & Notifications Persistence */}
                    <aside className="space-y-6">
                      
                      {/* Profile completeness widget */}
                      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                        <h3 className="font-extrabold text-sm border-b border-border/40 pb-3">Profile Completion</h3>
                        
                        <div className="mt-4 flex items-center gap-4">
                          <div className="relative size-16 shrink-0 flex items-center justify-center font-mono text-base font-black text-primary bg-secondary/50 rounded-full">
                            {profileProgress}%
                          </div>
                          <div>
                            <p className="text-xs font-bold">Profile Strength</p>
                            <p className="text-[10px] text-muted-foreground mt-0.5">Complete sections to match recommended internships.</p>
                          </div>
                        </div>

                        {/* Unfinished checklist items */}
                        <div className="mt-5 space-y-2">
                          {profileTasks.map((task) => (
                            <button
                              key={task.id}
                              disabled={task.done}
                              onClick={() => completeTask(task.id)}
                              className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-xs font-bold transition-all text-left ${
                                task.done
                                  ? "border-border/50 bg-secondary/15 text-muted-foreground opacity-60 cursor-default"
                                  : "border-border bg-card hover:bg-secondary/40 text-foreground cursor-pointer"
                              }`}
                            >
                              <span>{task.text}</span>
                              {task.done ? (
                                <span className="text-emerald-500 font-bold">✓ Done</span>
                              ) : (
                                <span className="text-primary hover:underline">+ Add</span>
                              )}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Persistence notifications */}
                      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                        <div className="flex items-center justify-between border-b border-border/40 pb-3">
                          <h3 className="font-extrabold text-sm flex items-center gap-1.5"><Bell className="size-4 text-primary" /> Notifications</h3>
                          <span className="bg-primary px-1.5 py-0.5 rounded text-[9px] font-bold text-primary-foreground leading-none">NEW</span>
                        </div>
                        <div className="mt-4 space-y-3.5">
                          {NOTIFICATIONS.map((notif) => (
                            <div key={notif.id} className="relative pl-3 border-l-2 border-primary/40">
                              <p className={`text-xs font-semibold leading-relaxed ${notif.unread ? "text-foreground" : "text-muted-foreground"}`}>
                                {notif.text}
                              </p>
                              <span className="text-[10px] text-muted-foreground block mt-1 font-mono">{notif.time}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </aside>
                  </motion.div>
                )}

                {/* ─ TAB: ALL APPLICATIONS LIST ─ */}
                {activeTab === "applications" && (
                  <motion.div
                    key="tab-applications"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    {/* Filters bar */}
                    <div className="flex items-center justify-between border-b border-border/40 pb-4">
                      <h2 className="text-xl font-extrabold tracking-tight">Applications Registry</h2>
                      <div className="flex gap-1.5">
                        {[
                          { id: "all", label: "All" },
                          { id: "progress", label: "In Progress" },
                          { id: "selected", label: "Selected" },
                          { id: "rejected", label: "Rejected" },
                        ].map((btn) => (
                          <button
                            key={btn.id}
                            onClick={() => setAppFilter(btn.id as any)}
                            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                              appFilter === btn.id
                                ? "bg-primary text-primary-foreground"
                                : "bg-secondary/40 text-muted-foreground hover:bg-secondary hover:text-foreground"
                            }`}
                          >
                            {btn.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      {filteredApps.length === 0 ? (
                        <div className="rounded-3xl border border-dashed border-border p-12 text-center flex flex-col items-center">
                          <AlertCircle className="size-10 text-muted-foreground mb-4" />
                          <h4 className="text-base font-bold text-foreground">No applications found</h4>
                          <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                            Try checking a different filter status or browse and apply to new listings.
                          </p>
                          <Link
                            to="/internships"
                            className="mt-5 rounded-lg bg-primary px-4 py-2 text-xs font-bold text-primary-foreground"
                          >
                            Browse Internships
                          </Link>
                        </div>
                      ) : (
                        filteredApps.map((app) => (
                          <div key={app.id} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                            <div className="flex flex-wrap items-start justify-between gap-4">
                              <div>
                                <h3 className="font-extrabold text-base leading-tight hover:text-primary transition-colors cursor-pointer">
                                  {app.role}
                                </h3>
                                <p className="text-xs text-muted-foreground font-semibold mt-1">
                                  {app.company} · Applied {app.appliedDate} · Updated {app.updatedTime}
                                </p>
                              </div>
                              <div className="flex items-center gap-2.5">
                                {app.aiScore && (
                                  <span className="rounded-lg bg-primary/10 border border-primary/20 text-primary px-2.5 py-1 font-mono text-xs font-bold">
                                    AI Score · {app.aiScore}%
                                  </span>
                                )}
                                <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                                  app.status === "selected" ? "bg-emerald-500/10 text-emerald-700 border-emerald-200/50" :
                                  app.status === "rejected" ? "bg-red-500/10 text-red-700 border-red-200/50" :
                                  "bg-blue-500/10 text-blue-700 border-blue-200/50"
                                }`}>
                                  {STAGE_LABELS[app.status]}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}

                {/* ─ TAB: PRACTICE SCREENERS ─ */}
                {activeTab === "practice" && (
                  <motion.div
                    key="tab-practice"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center justify-between border-b border-border/40 pb-4">
                      <div>
                        <h2 className="text-xl font-extrabold tracking-tight">AI Practice Lab</h2>
                        <p className="text-xs text-muted-foreground mt-0.5">Attempt unlimited mock screens to prep for real reviews.</p>
                      </div>
                      <Link
                        to="/interview"
                        className="rounded-xl bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground shadow-md shadow-primary/20 hover:opacity-95"
                      >
                        Start Practice Interview
                      </Link>
                    </div>

                    <div className="grid gap-4">
                      {PAST_PRACTICE_SESSIONS.map((session) => (
                        <div key={session.id} className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-extrabold text-base">{session.role} Track</h4>
                              <p className="text-xs text-muted-foreground mt-0.5">Attempted on {session.date}</p>
                            </div>
                            <span className="font-mono text-2xl font-black text-primary">{session.overall}%</span>
                          </div>

                          <div className="grid gap-4 sm:grid-cols-3 pt-2">
                            <RubricBar label="Communication" value={session.rubric.communication} />
                            <RubricBar label="Domain Knowledge" value={session.rubric.domain} />
                            <RubricBar label="Problem Solving" value={session.rubric.problemSolving} />
                          </div>

                          <div className="bg-secondary/40 border border-border/50 rounded-xl p-4 text-xs space-y-1.5 leading-relaxed mt-2">
                            <p className="font-bold text-foreground">Strength: <span className="font-medium text-muted-foreground">{session.strength}</span></p>
                            <p className="font-bold text-foreground">Focus Area: <span className="font-medium text-muted-foreground">{session.improvement}</span></p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* ─ TAB: SAVED MATCHES ─ */}
                {activeTab === "saved" && (
                  <motion.div
                    key="tab-saved"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    <div className="border-b border-border/40 pb-4">
                      <h2 className="text-xl font-extrabold tracking-tight">Saved &amp; Recommended</h2>
                      <p className="text-xs text-muted-foreground mt-0.5">Handpicked opportunities matching your completed profile criteria.</p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      {savedMatches.map((it) => (
                        <div key={it.id} className="rounded-2xl border border-border bg-card p-6 shadow-sm flex flex-col justify-between h-full">
                          <div>
                            <div className="flex items-start justify-between">
                              <span className="rounded-lg bg-primary/10 border border-primary/20 px-2 py-0.5 text-[9px] font-extrabold text-primary uppercase tracking-wider">
                                Recommended
                              </span>
                              <button
                                onClick={() => {
                                  setSavedMatches((prev) => prev.filter((m) => m.id !== it.id));
                                  toast.success("Opportunity removed from bookmarks.");
                                }}
                                className="text-muted-foreground hover:text-red-500 cursor-pointer"
                                aria-label="Remove bookmark"
                              >
                                <X className="size-4" />
                              </button>
                            </div>
                            <h3 className="mt-4 font-extrabold text-base leading-tight hover:text-primary transition-colors cursor-pointer">
                              {it.role}
                            </h3>
                            <p className="text-xs text-muted-foreground mt-1 font-semibold">{it.company} · {it.location}</p>
                          </div>

                          <div className="mt-6 border-t border-border/40 pt-4">
                            <span className="inline-flex rounded-lg bg-emerald-500/10 border border-emerald-200/50 px-2 py-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                              {it.whyRecommended}
                            </span>
                            <div className="mt-4 flex items-center justify-between text-xs font-mono text-muted-foreground">
                              <span>Stipend: <span className="text-foreground font-bold">{it.stipend}</span></span>
                              <Link
                                to="/internships/$id"
                                params={{ id: it.id }}
                                className="text-primary font-bold hover:underline"
                              >
                                View Details
                              </Link>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* ─ TAB: MY PROFILE ─ */}
                {activeTab === "profile" && (
                  <motion.div
                    key="tab-profile"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="max-w-xl rounded-3xl border border-border bg-card p-6 md:p-8 shadow-sm space-y-6"
                  >
                    <div className="flex items-center gap-4 border-b border-border/40 pb-5">
                      <div className="grid size-14 place-items-center rounded-2xl bg-primary/10 border border-primary/20 text-primary shrink-0 select-none">
                        <User className="size-7" />
                      </div>
                      <div>
                        <h3 className="text-lg font-extrabold">Aarav Mehta</h3>
                        <p className="text-xs text-muted-foreground font-semibold">3rd year Computer Science · BITS Pilani</p>
                      </div>
                      <Link
                        to="/profile"
                        className="ml-auto rounded-xl border border-border bg-card px-4 py-2 text-xs font-bold text-muted-foreground hover:text-foreground hover:bg-secondary/40 transition-colors"
                      >
                        Edit Profile & Resume
                      </Link>
                    </div>

                    <div className="space-y-4 text-sm leading-relaxed">
                      <div>
                        <h4 className="font-bold text-xs text-muted-foreground uppercase tracking-wider mb-2">Technical Skills</h4>
                        <div className="flex flex-wrap gap-2">
                          {["React", "TypeScript", "Tailwind CSS", "Next.js", "Python", "SQL"].map((s) => (
                            <span key={s} className="rounded-lg border border-border bg-secondary/50 px-3 py-1 font-semibold text-xs text-foreground">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-bold text-xs text-muted-foreground uppercase tracking-wider mb-1">Contact Email</h4>
                        <p className="text-foreground font-semibold">aarav.mehta@bits-pilani.ac.in</p>
                      </div>

                      <div>
                        <h4 className="font-bold text-xs text-muted-foreground uppercase tracking-wider mb-1">Portfolio Links</h4>
                        <ul className="space-y-1.5">
                          <li>
                            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-primary hover:underline font-semibold text-xs">
                              github.com/aarav-mehta
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>
            </main>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
}


