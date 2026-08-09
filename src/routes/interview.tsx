import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState, useRef } from "react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { toast } from "sonner";
import confetti from "canvas-confetti";
import {
  Sparkles,
  Award,
  Video,
  Clock,
  Mic,
  ArrowRight,
  Shield,
  RotateCcw,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  FileText,
  Home,
  MessageSquare,
  X,
  ChevronDown,
} from "lucide-react";
import { MagneticButton } from "@/components/site/MagneticButton";

export const Route = createFileRoute("/interview")({
  head: () => ({
    meta: [
      { title: "AI Interview Screening — SANKALP" },
      {
        name: "description",
        content:
          "Take an interactive timed AI screening interview. Get rubric-based evaluations instantly.",
      },
    ],
  }),
  component: InterviewPage,
});

// --- Realistic Canned Questions ---
const QUESTIONS_BY_ROLE: Record<string, string[]> = {
  "Frontend Developer": [
    "Walk me through a React component you're proud of. What made it hard, and how did you approach it?",
    "Describe a time you had to debug a slow-rendering page. What tools did you reach for first?",
    "How would you decide between useMemo, React.memo, and lifting state up?",
    "What is your strategy for testing complex custom React hooks to ensure reliability?",
  ],
  "Product Designer": [
    "Walk me through a design decision you made recently where you had to balance business constraints and user needs.",
    "How do you organize your Figma layouts and styles for clean developer handoffs?",
    "Describe a usability test you conducted. What surprised you, and how did you iterate on the feedback?",
    "When designing a design system component, how do you verify accessibility standards like contrast and screen-reader support?",
  ],
  "Growth Marketer": [
    "Describe a acquisition campaign you designed. What metrics did you define as success indicators?",
    "How would you conduct an A/B test on a landing page conversion funnel? Which segment elements are critical?",
    "Tell me about a time you leveraged programmatic SEO or content strategy to gain inorganic traffic.",
    "How do you handle a high drop-off rate on checkout paths? What optimization tactics would you employ first?",
  ],
  "Data Analyst": [
    "Tell me about a complex database query you optimized. What index or execution plan considerations did you address?",
    "How do you approach cleaning a highly corrupted dataset before building retention dashboards?",
    "Describe a time you presented data-driven findings to a non-technical stakeholder to change a product direction.",
    "What is your approach to setting up cohort-based analysis models for user engagement tracking?",
  ],
};

const FEEDBACK_BY_ROLE: Record<
  string,
  {
    communication: { score: number; strength: string; tip: string };
    domain: { score: number; strength: string; tip: string };
    problemSolving: { score: number; strength: string; tip: string };
  }
> = {
  "Frontend Developer": {
    communication: {
      score: 8.8,
      strength: "You framed implementation details clearly without diving unnecessarily into deep syntax.",
      tip: "Structure your thoughts using the STAR method (Situation, Task, Action, Result) when describing debugging workflows.",
    },
    domain: {
      score: 8.4,
      strength: "Demonstrated strong grasp of react performance optimization models (memoization, rendering cycles).",
      tip: "Mention specific profiling tools like Chrome DevTools Performance tab and React DevTools Profiler to show familiarity.",
    },
    problemSolving: {
      score: 8.1,
      strength: "Stated sound logical reasoning for selecting state lifting vs memoization patterns.",
      tip: "Explain edge cases (such as API connection failures or network latency) when explaining complex custom hook handlers.",
    },
  },
  "Product Designer": {
    communication: {
      score: 9.0,
      strength: "Excellent empathy-driven explanation of design tradeoffs.",
      tip: "Ensure you link your UI visual choices directly to business KPIs (e.g., higher checkouts) in final descriptions.",
    },
    domain: {
      score: 8.6,
      strength: "Solid understanding of Figma components, tokens, and scale constraints.",
      tip: "Highlight specific handoff protocols (like specifications files, token updates) you use to assist engineering pods.",
    },
    problemSolving: {
      score: 8.2,
      strength: "Systematic usability test iteration pattern described.",
      tip: "Focus more on quantitative results from testing rounds alongside qualitative quotes.",
    },
  },
  "Growth Marketer": {
    communication: {
      score: 8.5,
      strength: "Clear connection established between copy updates and CTR indicators.",
      tip: "Structure reporting steps more formally for cross-team coordination.",
    },
    domain: {
      score: 8.2,
      strength: "Strong conceptual grasp of funnel analytics and search engine optimization protocols.",
      tip: "Elaborate more on specific crawl budgets and index indexing logic tools.",
    },
    problemSolving: {
      score: 7.9,
      strength: "A/B split testing design was logically sound.",
      tip: "Factor in statistical significance limits when identifying final winners.",
    },
  },
  "Data Analyst": {
    communication: {
      score: 8.4,
      strength: "Good translation of database queries into business-impact terms.",
      tip: "Keep summaries concise; prioritize the main take-away before details.",
    },
    domain: {
      score: 9.0,
      strength: "Exceptional grasp of relational algebra, indexing types, and data cleaning strategies.",
      tip: "Describe partition indexing schemes for handling datasets of scale.",
    },
    problemSolving: {
      score: 8.5,
      strength: "Analytical, methodical diagnostics on retention drops.",
      tip: "Mention testing multi-variable attribution regressions in addition to cohort grouping.",
    },
  },
};

function RubricBar({ label, value, revealDelay = 0 }: { label: string; value: number; revealDelay?: number }) {
  const pct = Math.round((value / 10) * 100);
  const color = value >= 8 ? "bg-emerald-500" : value >= 6 ? "bg-primary" : "bg-amber-500";
  return (
    <div>
      <div className="mb-2 flex items-end justify-between">
        <span className="text-sm font-semibold">{label}</span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: revealDelay + 0.3 }}
          className="font-mono text-xs text-foreground font-bold"
        >
          {value.toFixed(1)} / 10
        </motion.span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1.0, delay: revealDelay, ease: [0.16, 1, 0.3, 1] }}
          className={`h-full ${color}`}
        />
      </div>
    </div>
  );
}

function TypingText({ text, onComplete }: { text: string; onComplete?: () => void }) {
  const [displayedText, setDisplayedText] = useState("");
  
  useEffect(() => {
    setDisplayedText("");
    let i = 0;
    const words = text.split(" ");
    const interval = setInterval(() => {
      if (i < words.length) {
        setDisplayedText((prev) => (prev ? prev + " " + words[i] : words[i]));
        i++;
      } else {
        clearInterval(interval);
        if (onComplete) onComplete();
      }
    }, 45); // Typing pace
    return () => clearInterval(interval);
  }, [text]);

  return <p>{displayedText}</p>;
}

export function InterviewPage() {
  const [phase, setPhase] = useState<"setup" | "active" | "generating" | "report">("setup");

  // Setup Config
  const [selectedRole, setSelectedRole] = useState("Frontend Developer");
  const [mode, setMode] = useState<"practice" | "screening">("practice");

  // Interview Progress
  const questions = useMemo(() => QUESTIONS_BY_ROLE[selectedRole] || QUESTIONS_BY_ROLE["Frontend Developer"], [selectedRole]);
  const totalQuestions = questions.length;
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answer, setAnswer] = useState("");
  const [transcript, setTranscript] = useState<{ question: string; answer: string }[]>([]);
  const [evaluating, setEvaluating] = useState(false);

  // Per-Question Timer (60s countdown)
  const [timeLeft, setTimeLeft] = useState(60);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Dialog state
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  // Setup typing state
  const [typingComplete, setTypingComplete] = useState(false);

  // Confetti trigger reference
  const confettiFired = useRef(false);

  // Start question timer
  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setTimeLeft(60);
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          handleTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const handleTimeUp = () => {
    toast.warning("Time is up!", {
      description: "Auto-submitting your current answer status.",
      duration: 3500,
    });
    submitAnswer(true);
  };

  // Setup Start
  const handleStart = () => {
    setTranscript([]);
    setCurrentIdx(0);
    setAnswer("");
    setPhase("active");
    setTypingComplete(false);
    startTimer();
  };

  // Submit Answer Action
  const submitAnswer = (isAutoSubmit = false) => {
    stopTimer();
    const finalAnswer = isAutoSubmit
      ? answer.trim()
        ? `${answer.trim()} [Time Expired - Auto Submitted]`
        : "(No response provided - Time Expired)"
      : answer.trim() || "(No response provided)";

    // Append to transcript
    const currentQ = questions[currentIdx];
    setTranscript((prev) => [...prev, { question: currentQ, answer: finalAnswer }]);
    setAnswer("");
    setEvaluating(true);

    // Simulate AI screening pipeline - 1.5s
    setTimeout(() => {
      setEvaluating(false);
      const nextIdx = currentIdx + 1;
      if (nextIdx >= totalQuestions) {
        // Complete interview state
        setPhase("generating");
        // Scorecard generation - 2.5s
        setTimeout(() => {
          setPhase("report");
        }, 2500);
      } else {
        setCurrentIdx(nextIdx);
        setTypingComplete(false);
        startTimer();
      }
    }, 1500);
  };

  // Handle Quit
  const handleQuit = () => {
    stopTimer();
    setShowExitConfirm(false);
    setPhase("setup");
  };

  // Confetti burst on scorecard load
  useEffect(() => {
    if (phase === "report" && !confettiFired.current) {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!prefersReduced) {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.65 },
          colors: ["#6366f1", "#4f46e5", "#10b981", "#3b82f6"],
        });
        confettiFired.current = true;
      }
    } else if (phase !== "report") {
      confettiFired.current = false;
    }
  }, [phase]);

  // Clean timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Compute overall mock report evaluations
  const reportData = useMemo(() => {
    return FEEDBACK_BY_ROLE[selectedRole] || FEEDBACK_BY_ROLE["Frontend Developer"];
  }, [selectedRole]);

  const overallScore = useMemo(() => {
    return Math.round(
      ((reportData.communication.score + reportData.domain.score + reportData.problemSolving.score) / 3) * 10
    );
  }, [reportData]);

  // Transcript component toggler
  const [showTranscriptDetails, setShowTranscriptDetails] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between">
      <div>
        <Nav />

        <div className="mx-auto max-w-4xl px-6 py-12">
          <AnimatePresence mode="wait">
            {/* ─── PHASE: SETUP SCREEN ────────────────────────────────────────── */}
            {phase === "setup" && (
              <motion.div
                key="setup"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="max-w-xl mx-auto rounded-3xl border border-border bg-card p-8 shadow-elevated mt-6"
              >
                <div className="flex items-center gap-2">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-2 animate-ping rounded-full bg-primary opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-primary" />
                  </span>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-primary">
                    AI Screening Sandbox
                  </span>
                </div>
                <h1 className="mt-4 text-3xl font-extrabold tracking-tight">AI Interview Screening</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                  Ready to test your domain expertise? Select your role and begin.
                </p>

                {/* Setup selector columns */}
                <div className="mt-6 space-y-4">
                  <div>
                    <label className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted-foreground block mb-2">
                      Target Role
                    </label>
                    <div className="relative">
                      <select
                        value={selectedRole}
                        onChange={(e) => setSelectedRole(e.target.value)}
                        className="w-full rounded-xl border border-border bg-secondary/30 px-4 py-3 text-sm outline-none appearance-none focus:border-primary/50 cursor-pointer"
                      >
                        {Object.keys(QUESTIONS_BY_ROLE).map((role) => (
                          <option key={role} value={role}>
                            {role}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3.5 top-3.5 size-4 text-muted-foreground pointer-events-none" />
                    </div>
                  </div>

                  {/* Mode Config */}
                  <div>
                    <label className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted-foreground block mb-2">
                      Interview Mode
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => setMode("practice")}
                        className={`rounded-xl border p-4 text-left transition-all duration-200 cursor-pointer ${
                          mode === "practice"
                            ? "border-primary bg-primary/5 shadow-sm"
                            : "border-border hover:bg-secondary/40"
                        }`}
                      >
                        <p className="text-xs font-bold text-foreground">Practice Mode</p>
                        <p className="text-[10px] text-muted-foreground mt-1">Unlimited, free sandbox. Results private to you.</p>
                      </button>

                      <button
                        onClick={() => setMode("screening")}
                        className={`rounded-xl border p-4 text-left transition-all duration-200 cursor-pointer ${
                          mode === "screening"
                            ? "border-primary bg-primary/5 shadow-sm"
                            : "border-border hover:bg-secondary/40"
                        }`}
                      >
                        <p className="text-xs font-bold text-foreground">Screening Mode</p>
                        <p className="text-[10px] text-muted-foreground mt-1">Official round. Scores shared directly with hiring teams.</p>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Responsible AI Disclosure */}
                <div className="mt-8 rounded-2xl border border-primary/20 bg-primary/5 p-4 flex gap-3 items-start">
                  <Shield className="size-5 text-primary shrink-0 mt-0.5" />
                  <p className="text-[11px] leading-relaxed text-muted-foreground">
                    <span className="font-bold text-foreground">Responsible AI Disclosure:</span> This screening is conducted and scored by AI. All evaluations are advisory; humans make all final selection decisions.
                  </p>
                </div>

                <MagneticButton className="mt-6 w-full" strength={0.15}>
                  <button
                    onClick={handleStart}
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-md shadow-primary/20 hover:opacity-95 cursor-pointer"
                  >
                    Start AI Screening <ArrowRight className="size-4" />
                  </button>
                </MagneticButton>

                <div className="mt-4 flex items-center justify-center gap-4 text-xs text-muted-foreground font-medium">
                  <span>8 questions</span>
                  <span>·</span>
                  <span>~15 minutes</span>
                  <span>·</span>
                  <span>Text &amp; Voice compatible</span>
                </div>
              </motion.div>
            )}

            {/* ─── PHASE: ACTIVE CHAT SCREEN ─────────────────────────────────── */}
            {phase === "active" && (
              <motion.div
                key="active"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid gap-6 lg:grid-cols-[1fr_260px] mt-2"
              >
                {/* Main Interview Panel */}
                <div className="space-y-6">
                  {/* Top Bar Indicators */}
                  <div className="rounded-2xl border border-border bg-card p-4 shadow-sm flex items-center justify-between">
                    <div className="flex-1 max-w-xs">
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span className="text-muted-foreground">
                          Question {currentIdx + 1} of {totalQuestions}
                        </span>
                        <span className="text-primary font-bold">
                          {Math.round(((currentIdx) / totalQuestions) * 100)}% Complete
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary transition-all duration-300"
                          style={{ width: `${((currentIdx) / totalQuestions) * 100}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-5 pl-4 border-l border-border/60">
                      {/* Circle/Countdown timer */}
                      <div className="text-right">
                        <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                          Question Timer
                        </p>
                        <p
                          className={`font-mono text-xl font-black ${
                            timeLeft <= 15 ? "text-red-500 animate-pulse" : "text-primary"
                          }`}
                        >
                          {timeLeft}s
                        </p>
                      </div>
                      <button
                        onClick={() => setShowExitConfirm(true)}
                        className="rounded-lg p-2 hover:bg-secondary text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
                        title="Quit Interview"
                      >
                        <X className="size-4" />
                      </button>
                    </div>
                  </div>

                  {/* Chat display box */}
                  <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card flex flex-col min-h-[380px] justify-between relative overflow-hidden">
                    <div className="space-y-6">
                      {/* AI Question Bubble */}
                      <div className="flex items-start gap-4">
                        <div className="grid size-10 place-items-center rounded-xl bg-primary/10 border border-primary/20 text-primary shrink-0 select-none">
                          <Sparkles className="size-5" />
                        </div>
                        <div className="rounded-2xl bg-secondary/50 px-5 py-4 border border-border/40 text-sm leading-relaxed text-foreground max-w-[85%] font-medium">
                          {/* Typing presentation layer */}
                          <TypingText
                            text={questions[currentIdx]}
                            onComplete={() => setTypingComplete(true)}
                          />
                        </div>
                      </div>

                      {/* User response loader if evaluating */}
                      {evaluating && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex items-center gap-4 justify-end"
                        >
                          <div className="rounded-2xl bg-primary/5 border border-primary/20 px-4 py-3 flex items-center gap-2">
                            <span className="flex gap-1">
                              <motion.span
                                animate={{ y: [0, -4, 0] }}
                                transition={{ repeat: Infinity, duration: 0.8, delay: 0 }}
                                className="size-1.5 rounded-full bg-primary"
                              />
                              <motion.span
                                animate={{ y: [0, -4, 0] }}
                                transition={{ repeat: Infinity, duration: 0.8, delay: 0.15 }}
                                className="size-1.5 rounded-full bg-primary"
                              />
                              <motion.span
                                animate={{ y: [0, -4, 0] }}
                                transition={{ repeat: Infinity, duration: 0.8, delay: 0.3 }}
                                className="size-1.5 rounded-full bg-primary"
                              />
                            </span>
                            <span className="text-xs font-semibold text-primary">AI is evaluating...</span>
                          </div>
                        </motion.div>
                      )}
                    </div>

                    {/* Chat Text Area block */}
                    <div className="mt-8 border-t border-border/40 pt-6">
                      <div className="flex items-center justify-between text-xs text-muted-foreground mb-2 px-1">
                        <span className="font-semibold">Answers are final once submitted</span>
                        <span>Shift + Enter for newline</span>
                      </div>
                      <textarea
                        disabled={evaluating}
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                        placeholder={
                          evaluating
                            ? "Processing screening metrics..."
                            : "Type your answer explaining design context, trade-offs, or methodologies..."
                        }
                        rows={4}
                        className="w-full rounded-xl border border-border bg-secondary/20 p-4 text-sm outline-none resize-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
                      />
                      <div className="mt-4 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => {
                            toast.info("Voice input capability is coming soon!", {
                              description: "Voice-to-text translation modules are currently disabled.",
                            });
                          }}
                          className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-xs font-bold text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
                        >
                          <Mic className="size-3.5 text-primary" /> Speech to text
                        </button>

                        <button
                          disabled={evaluating || !answer.trim()}
                          onClick={() => submitAnswer(false)}
                          className="rounded-[10px] bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground shadow-md shadow-primary/20 hover:opacity-95 disabled:opacity-50 transition-opacity cursor-pointer flex items-center gap-1.5"
                        >
                          {currentIdx + 1 === totalQuestions ? "Submit & Finish" : "Next Question"}
                          <ArrowRight className="size-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side Rail Information */}
                <aside className="space-y-4">
                  <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-3">
                      Overview
                    </p>
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs text-muted-foreground">Domain</p>
                        <p className="text-sm font-bold mt-0.5">{selectedRole}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Focus Areas</p>
                        <ul className="mt-1 space-y-1 text-xs font-semibold text-foreground">
                          <li>• Communication skills</li>
                          <li>• Domain knowledge</li>
                          <li>• Problem-solving logic</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4 flex gap-2">
                    <Shield className="size-4.5 text-primary shrink-0 mt-0.5" />
                    <p className="text-[10px] leading-relaxed text-muted-foreground">
                      Answers are recorded immediately. Do not refresh or exit the browser window.
                    </p>
                  </div>
                </aside>
              </motion.div>
            )}

            {/* ─── PHASE: GENERATING SCORECARD ───────────────────────────────── */}
            {phase === "generating" && (
              <motion.div
                key="generating"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="max-w-md mx-auto text-center py-20 mt-12 flex flex-col items-center justify-center"
              >
                <div className="relative size-16 mb-6">
                  <div className="absolute inset-0 rounded-full border-4 border-muted" />
                  <motion.div
                    className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.75, repeat: Infinity, ease: "linear" }}
                  />
                </div>
                <h2 className="text-2xl font-extrabold text-foreground">
                  Analyzing response transcripts...
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Generating score values for Communication, Domain expertise, and Problem Solving criteria.
                </p>
              </motion.div>
            )}

            {/* ─── PHASE: COMPLETE REPORT SCORECARD ───────────────────────────── */}
            {phase === "report" && (
              <motion.div
                key="report"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 rounded-3xl border border-border bg-card p-6 md:p-10 shadow-elevated"
              >
                <div className="grid gap-10 md:grid-cols-[240px_1fr]">
                  {/* Left Column: Overall score */}
                  <div className="flex flex-col items-start justify-between">
                    <div>
                      <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-primary">
                        Nice work! Here's how you did.
                      </p>
                      <h2 className="mt-3 text-3xl font-extrabold tracking-tight">Your Scorecard</h2>
                      <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                        Evaluated parameters based on {selectedRole} questions.
                      </p>
                    </div>

                    <div className="mt-6 bg-secondary/30 border border-border/60 rounded-2xl p-5 w-full text-center">
                      <p className="font-mono text-5xl font-black text-primary tabular-nums">
                        {overallScore}
                      </p>
                      <p className="mt-1 font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                        Overall score / 100
                      </p>
                    </div>

                    <div className="mt-6 flex flex-col gap-2 w-full">
                      <button
                        onClick={() => setPhase("setup")}
                        className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-border bg-secondary/50 py-3 text-xs font-bold text-foreground hover:bg-secondary cursor-pointer transition-colors"
                      >
                        <RotateCcw className="size-3.5" /> Practice Again
                      </button>
                      <Link
                        to="/dashboard"
                        className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-primary py-3 text-xs font-bold text-primary-foreground shadow-md shadow-primary/20 hover:opacity-95"
                      >
                        Save to profile
                      </Link>
                    </div>
                  </div>

                  {/* Right Column: Breakdown & Tips */}
                  <div className="space-y-6">
                    {/* Rubrics */}
                    <div className="space-y-5">
                      <div>
                        <RubricBar label="Communication Skills" value={reportData.communication.score} revealDelay={0.1} />
                        <div className="mt-2 bg-secondary/30 rounded-xl p-3 border border-border/50 text-[12px] leading-relaxed">
                          <p className="font-bold text-foreground">Strength: <span className="font-medium text-muted-foreground">{reportData.communication.strength}</span></p>
                          <p className="font-bold text-foreground mt-1">Focus Area: <span className="font-medium text-muted-foreground">{reportData.communication.tip}</span></p>
                        </div>
                      </div>

                      <div>
                        <RubricBar label="Domain Knowledge" value={reportData.domain.score} revealDelay={0.3} />
                        <div className="mt-2 bg-secondary/30 rounded-xl p-3 border border-border/50 text-[12px] leading-relaxed">
                          <p className="font-bold text-foreground">Strength: <span className="font-medium text-muted-foreground">{reportData.domain.strength}</span></p>
                          <p className="font-bold text-foreground mt-1">Focus Area: <span className="font-medium text-muted-foreground">{reportData.domain.tip}</span></p>
                        </div>
                      </div>

                      <div>
                        <RubricBar label="Problem Solving" value={reportData.problemSolving.score} revealDelay={0.5} />
                        <div className="mt-2 bg-secondary/30 rounded-xl p-3 border border-border/50 text-[12px] leading-relaxed">
                          <p className="font-bold text-foreground">Strength: <span className="font-medium text-muted-foreground">{reportData.problemSolving.strength}</span></p>
                          <p className="font-bold text-foreground mt-1">Focus Area: <span className="font-medium text-muted-foreground">{reportData.problemSolving.tip}</span></p>
                        </div>
                      </div>
                    </div>

                    {/* Transcript Accordion */}
                    <div className="border-t border-border/40 pt-5">
                      <button
                        onClick={() => setShowTranscriptDetails(!showTranscriptDetails)}
                        className="flex items-center justify-between w-full text-xs font-bold text-muted-foreground hover:text-foreground cursor-pointer py-1"
                      >
                        <span className="flex items-center gap-1.5"><FileText className="size-4 text-primary" /> View Response Transcripts</span>
                        <span>{showTranscriptDetails ? "Hide" : "Show"}</span>
                      </button>

                      <AnimatePresence>
                        {showTranscriptDetails && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="space-y-4 mt-3 overflow-hidden"
                          >
                            {transcript.map((item, idx) => (
                              <div key={idx} className="rounded-xl border border-border bg-secondary/15 p-4 text-xs space-y-2">
                                <p className="font-bold text-foreground flex items-start gap-1.5">
                                  <span className="text-primary">Q{idx + 1}:</span>
                                  <span>{item.question}</span>
                                </p>
                                <div className="p-3 bg-secondary/40 rounded-lg text-muted-foreground italic border-l-2 border-primary leading-relaxed">
                                  "{item.answer}"
                                </div>
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <Footer />

      {/* MID-INTERVIEW QUIT DIALOG MODAL */}
      <AnimatePresence>
        {showExitConfirm && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowExitConfirm(false)}
              className="fixed inset-0 z-50 bg-black backdrop-blur-sm"
            />
            {/* Confirm Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="fixed inset-0 m-auto z-50 size-fit max-w-sm rounded-3xl border border-border bg-card p-6 shadow-2xl flex flex-col items-center text-center"
            >
              <div className="grid size-12 place-items-center rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 mb-4">
                <AlertCircle className="size-6 animate-bounce" />
              </div>
              <h3 className="text-lg font-extrabold text-foreground">Quit Interview?</h3>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                Your current response progress will be lost permanently. Are you sure you want to abandon the screening?
              </p>
              <div className="mt-6 flex gap-3 w-full">
                <button
                  onClick={() => setShowExitConfirm(false)}
                  className="flex-1 py-2.5 border border-border hover:bg-secondary rounded-xl text-xs font-bold text-muted-foreground transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleQuit}
                  className="flex-1 py-2.5 bg-red-500 hover:bg-red-600 text-white rounded-xl text-xs font-bold shadow-md shadow-red-500/20 transition-colors cursor-pointer"
                >
                  Yes, Quit
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}


