import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "@tanstack/react-router";
import {
  Upload,
  FileText,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Sparkles,
  RotateCcw,
} from "lucide-react";
import { MagneticButton } from "@/components/site/MagneticButton";
import { ScrollReveal } from "@/components/site/ScrollReveal";

// ─── Canned analysis result ───────────────────────────────────────────────────
const SCORE = 78;
const ROLE = "Frontend Intern Roles";
const INSIGHTS: { type: "good" | "improve"; text: string }[] = [
  { type: "good", text: "Strong React & TypeScript skill signals detected" },
  { type: "good", text: "Collaborative project experience across 3+ roles" },
  {
    type: "improve",
    text: 'Add quantified achievements (e.g., "reduced load time by 40%")',
  },
];

// ─── Circular SVG gauge ───────────────────────────────────────────────────────
function CircularGauge({ value }: { value: number }) {
  const size = 168;
  const strokeWidth = 11;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (value / 100) * circumference;

  // Color: green if ≥80, blue if ≥60, amber otherwise
  const stroke =
    value >= 80
      ? "oklch(0.62 0.16 155)"
      : value >= 60
      ? "oklch(0.58 0.23 270)"
      : "oklch(0.72 0.17 65)";

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        className="-rotate-90"
        aria-hidden="true"
      >
        {/* Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          className="stroke-muted"
        />
        {/* Animated fill */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          stroke={stroke}
          initial={{ strokeDasharray: circumference, strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: dashOffset }}
          transition={{ duration: 1.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{ strokeDasharray: circumference }}
        />
      </svg>
      {/* Center label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.p
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="font-mono text-[42px] font-extrabold leading-none tabular-nums text-foreground"
        >
          {value}%
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85 }}
          className="mt-1 text-[11px] font-bold uppercase tracking-widest text-muted-foreground"
        >
          Match score
        </motion.p>
      </div>
    </div>
  );
}

// ─── Main widget ──────────────────────────────────────────────────────────────
export function ResumeScoreWidget() {
  const [phase, setPhase] = useState<"idle" | "loading" | "result">("idle");
  const [isDragging, setIsDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const startAnalysis = () => {
    setPhase("loading");
    // Simulate analysis — 1.6 s
    setTimeout(() => setPhase("result"), 1650);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    startAnalysis();
  };

  return (
    <section className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-10 py-24 border-b border-border/40">
      <div className="grid gap-14 lg:grid-cols-[1fr_440px] lg:items-center">
        {/* ── Left: copy ── */}
        <ScrollReveal direction="left">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5 text-[12px] font-semibold text-primary">
            <Sparkles className="size-3" /> Resume Intelligence
          </span>
          <h2 className="mt-5 text-4xl font-extrabold tracking-tight leading-[1.08] text-balance">
            See how your resume<br />scores before you apply.
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-muted-foreground max-w-md">
            Drop your resume and get an instant AI match score for active roles
            — no account required. Takes 2 seconds.
          </p>
          <ul className="mt-6 space-y-2.5">
            {[
              "Instant role-fit score out of 100%",
              "Skill gap analysis with coaching tips",
              "Exportable scorecard to attach to applications",
            ].map((pt) => (
              <li key={pt} className="flex items-center gap-2.5 text-[14px] text-muted-foreground">
                <CheckCircle2 className="size-4 shrink-0 text-primary" />
                {pt}
              </li>
            ))}
          </ul>
        </ScrollReveal>

        {/* ── Right: interactive widget ── */}
        <ScrollReveal direction="right" delay={0.1}>
          <div className="rounded-3xl border border-border bg-card shadow-elevated overflow-hidden">
            {/* Header bar */}
            <div className="flex items-center justify-between border-b border-border/40 bg-secondary/10 px-6 py-5">
              <div className="flex flex-col gap-1">
                <p className="font-mono text-[12px] font-bold uppercase tracking-wider text-primary leading-tight">
                  AI Resume Analyzer
                </p>
                <p className="text-[11px] text-muted-foreground leading-normal">
                  Prototype · No data stored
                </p>
              </div>
              {phase === "result" && (
                <button
                  onClick={() => setPhase("idle")}
                  className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 py-1.5 text-[11px] font-semibold text-muted-foreground hover:text-foreground transition-colors"
                >
                  <RotateCcw className="size-3" /> Retry
                </button>
              )}
            </div>

            <div className="p-6">
              <AnimatePresence mode="wait">
                {/* ─ IDLE ─ */}
                {phase === "idle" && (
                  <motion.div
                    key="idle"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                  >
                    {/* Drop zone */}
                    <div
                      role="button"
                      tabIndex={0}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setIsDragging(true);
                      }}
                      onDragLeave={() => setIsDragging(false)}
                      onDrop={handleDrop}
                      onClick={() => fileRef.current?.click()}
                      onKeyDown={(e) => e.key === "Enter" && fileRef.current?.click()}
                      aria-label="Drop your resume or click to upload"
                      className={`cursor-pointer rounded-2xl border-2 border-dashed p-10 text-center transition-all duration-300 ${
                        isDragging
                          ? "scale-[1.02] border-primary bg-primary/5"
                          : "border-border hover:border-primary/50 hover:bg-secondary/30"
                      }`}
                    >
                      <input
                        ref={fileRef}
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="sr-only"
                        onChange={startAnalysis}
                        aria-hidden="true"
                      />
                      <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-primary/10">
                        <Upload className="size-6 text-primary" />
                      </div>
                      <p className="mt-4 text-base font-bold text-foreground">
                        Drop your resume here
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        PDF or DOCX · Analyzed privately
                      </p>
                    </div>

                    {/* Divider */}
                    <div className="my-4 flex items-center gap-3">
                      <div className="h-px flex-1 bg-border/60" />
                      <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                        or
                      </span>
                      <div className="h-px flex-1 bg-border/60" />
                    </div>

                    {/* Sample resume button */}
                    <button
                      onClick={startAnalysis}
                      className="w-full rounded-[10px] border border-border bg-secondary/30 py-3.5 text-sm font-bold text-foreground transition-all hover:border-primary/30 hover:bg-secondary"
                    >
                      <FileText className="mr-2 inline size-4 text-primary" />
                      Try with a sample resume →
                    </button>
                  </motion.div>
                )}

                {/* ─ LOADING ─ */}
                {phase === "loading" && (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center gap-5 py-12"
                  >
                    {/* Spinner */}
                    <div className="relative size-16">
                      <div className="absolute inset-0 rounded-full border-4 border-muted" />
                      <motion.div
                        className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.75, repeat: Infinity, ease: "linear" }}
                      />
                    </div>
                    <div className="text-center">
                      <p className="font-bold text-foreground">Analyzing your resume…</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Matching signals across 2,491 active roles
                      </p>
                    </div>
                    {/* Progress dots */}
                    <div className="flex gap-1.5">
                      {[0, 0.2, 0.4].map((d) => (
                        <motion.div
                          key={d}
                          className="size-1.5 rounded-full bg-primary/60"
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{ duration: 1.2, delay: d, repeat: Infinity }}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* ─ RESULT ─ */}
                {phase === "result" && (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45 }}
                  >
                    {/* Role label */}
                    <p className="mb-4 text-center font-mono text-[11px] font-bold uppercase tracking-widest text-primary">
                      {ROLE}
                    </p>

                    {/* Circular gauge */}
                    <div className="flex justify-center">
                      <CircularGauge value={SCORE} />
                    </div>

                    {/* Insights */}
                    <div className="mt-5 space-y-2.5">
                      {INSIGHTS.map((ins, i) => (
                        <motion.div
                          key={ins.text}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: 1.1 + i * 0.14,
                            duration: 0.4,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="flex items-start gap-2.5 rounded-xl border border-border/60 bg-secondary/30 px-3.5 py-2.5"
                        >
                          {ins.type === "good" ? (
                            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                          ) : (
                            <AlertCircle className="mt-0.5 size-4 shrink-0 text-amber-500" />
                          )}
                          <p className="text-[13px] font-medium leading-snug text-foreground">
                            {ins.text}
                          </p>
                        </motion.div>
                      ))}
                    </div>

                    {/* CTA */}
                    <MagneticButton className="mt-5 w-full" strength={0.2}>
                      <Link
                        to="/signup"
                        className="flex w-full items-center justify-center gap-2 rounded-[10px] bg-primary py-3.5 text-sm font-bold text-primary-foreground transition-all hover:-translate-y-0.5"
                        style={{
                          boxShadow:
                            "0 4px 16px -2px oklch(0.58 0.23 270 / 0.42)",
                        }}
                      >
                        Get your full report — Sign up free{" "}
                        <ArrowRight className="size-4" />
                      </Link>
                    </MagneticButton>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}


