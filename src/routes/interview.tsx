import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { Nav } from "@/components/site/Nav";
import { interviewQuestions } from "@/lib/mock-data";

export const Route = createFileRoute("/interview")({
  head: () => ({
    meta: [
      { title: "AI Interview — InternHub" },
      { name: "description", content: "Take a timed AI-conducted practice interview with rubric-based scoring. Advisory only — humans make the final call." },
    ],
  }),
  component: InterviewPage,
});

type Turn = { role: "ai" | "you"; text: string };

function InterviewPage() {
  const total = interviewQuestions.length;
  const [qIdx, setQIdx] = useState(0);
  const [thinking, setThinking] = useState(false);
  const [answer, setAnswer] = useState("");
  const [turns, setTurns] = useState<Turn[]>([{ role: "ai", text: interviewQuestions[0] }]);
  const [rubric, setRubric] = useState({ communication: 0, domain: 0, problemSolving: 0 });
  const [timeLeft, setTimeLeft] = useState(180);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    const t = setInterval(() => setTimeLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [done]);

  useEffect(() => {
    if (timeLeft === 0 && !done) handleNext();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft]);

  const timeStr = useMemo(() => {
    const m = Math.floor(timeLeft / 60).toString().padStart(2, "0");
    const s = (timeLeft % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  }, [timeLeft]);

  function handleNext() {
    const content = answer.trim() || "(No answer submitted)";
    setTurns((t) => [...t, { role: "you", text: content }]);
    setAnswer("");
    setThinking(true);
    setTimeout(() => {
      // fake rubric increments
      setRubric((r) => ({
        communication: Math.min(9.5, r.communication + 2 + Math.random() * 0.8),
        domain: Math.min(9.5, r.domain + 1.6 + Math.random() * 0.9),
        problemSolving: Math.min(9.5, r.problemSolving + 1.8 + Math.random() * 0.9),
      }));
      const next = qIdx + 1;
      if (next >= total) {
        setThinking(false);
        setDone(true);
        return;
      }
      setQIdx(next);
      setTurns((t) => [...t, { role: "ai", text: interviewQuestions[next] }]);
      setThinking(false);
      setTimeLeft(180);
    }, 1400);
  }

  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <div className="mx-auto max-w-7xl px-6 py-8">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="size-2 animate-pulse rounded-full bg-rejected" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Live AI interview session</span>
            </div>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Frontend Developer Screening</h1>
          </div>
          <div className="flex items-center gap-6">
            <Meter label="Time left" value={timeStr} tone={timeLeft < 30 ? "warn" : "default"} />
            <div className="h-10 w-px bg-border" />
            <Meter label="Question" value={`${Math.min(qIdx + 1, total)} / ${total}`} />
          </div>
        </div>

        {/* Body */}
        {!done ? (
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_340px]">
            {/* Chat */}
            <section aria-label="Interview conversation" className="flex flex-col rounded-3xl border border-border bg-card p-6 shadow-card">
              <div className="min-h-[380px] flex-1 space-y-5">
                <AnimatePresence initial={false}>
                  {turns.map((t, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className={`flex items-start gap-3 ${t.role === "you" ? "flex-row-reverse" : ""}`}
                    >
                      <div className={`grid size-8 flex-shrink-0 place-items-center rounded-full font-mono text-[10px] font-bold ${
                        t.role === "ai" ? "bg-primary/10 text-primary ring-1 ring-primary/20" : "bg-foreground text-background"
                      }`}>
                        {t.role === "ai" ? "AI" : "YOU"}
                      </div>
                      <div className={`max-w-[85%] rounded-2xl p-4 text-sm leading-relaxed ${
                        t.role === "ai" ? "bg-secondary text-foreground" : "bg-primary text-primary-foreground"
                      }`}>
                        {t.text}
                      </div>
                    </motion.div>
                  ))}
                  {thinking && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3">
                      <div className="grid size-8 place-items-center rounded-full bg-primary/10 font-mono text-[10px] font-bold text-primary ring-1 ring-primary/20">AI</div>
                      <div className="flex items-center gap-1 rounded-2xl bg-secondary px-4 py-3">
                        <Dot delay={0} /><Dot delay={0.15} /><Dot delay={0.3} />
                        <span className="ml-2 text-xs italic text-muted-foreground">AI is evaluating your response</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="mt-6 border-t border-border pt-5">
                <label htmlFor="answer" className="sr-only">Your answer</label>
                <textarea
                  id="answer"
                  rows={3}
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Type your answer, or press Next when ready…"
                  className="w-full resize-none rounded-xl border border-border bg-background p-3.5 text-sm outline-none ring-primary/20 focus:border-primary focus:ring-2"
                />
                <div className="mt-3 flex items-center justify-between">
                  <button className="flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-foreground" aria-label="Toggle microphone">
                    <span aria-hidden="true">🎙️</span> Mic
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={thinking}
                    className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-md transition-transform hover:-translate-y-px disabled:opacity-50"
                  >
                    {qIdx + 1 === total ? "Submit & Finish" : "Next question →"}
                  </button>
                </div>
              </div>
            </section>

            {/* Rubric rail */}
            <aside aria-label="Live rubric" className="space-y-4">
              <div className="rounded-2xl border border-border bg-card p-6">
                <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Live rubric</p>
                <div className="mt-6 space-y-6">
                  <RubricBar label="Communication" value={rubric.communication} />
                  <RubricBar label="Domain knowledge" value={rubric.domain} />
                  <RubricBar label="Problem-solving" value={rubric.problemSolving} />
                </div>
              </div>
              <div className="rounded-2xl border border-primary/20 bg-primary-soft/40 p-4">
                <div className="flex gap-3">
                  <span aria-hidden className="text-lg">⚖️</span>
                  <p className="text-[11px] leading-relaxed text-muted-foreground">
                    <span className="font-semibold text-foreground">Advisory only.</span> AI-generated scores help you improve and give recruiters a first-round signal. Every hiring decision is made by a human at the company.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        ) : (
          <Report rubric={rubric} />
        )}
      </div>
    </div>
  );
}

function Meter({ label, value, tone = "default" }: { label: string; value: string; tone?: "default" | "warn" }) {
  return (
    <div className="text-right">
      <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className={`font-mono text-xl ${tone === "warn" ? "text-rejected" : "text-primary"}`}>{value}</p>
    </div>
  );
}
function Dot({ delay }: { delay: number }) {
  return <motion.span animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay }} className="inline-block size-1.5 rounded-full bg-muted-foreground" />;
}

function RubricBar({ label, value }: { label: string; value: number }) {
  const pct = Math.round((value / 10) * 100);
  const color = value >= 8 ? "bg-selected" : value >= 6 ? "bg-primary" : value > 0 ? "bg-interview" : "bg-muted";
  return (
    <div>
      <div className="mb-2 flex items-end justify-between">
        <span className="text-sm font-medium">{label}</span>
        <span className={`font-mono text-xs ${value > 0 ? "text-foreground" : "text-muted-foreground"}`}>
          {value > 0 ? value.toFixed(1) : "—"} / 10
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className={`h-full ${color}`} />
      </div>
    </div>
  );
}

function Report({ rubric }: { rubric: { communication: number; domain: number; problemSolving: number } }) {
  const overall = ((rubric.communication + rubric.domain + rubric.problemSolving) / 3) * 10;
  return (
    <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} className="mt-10 rounded-3xl border border-border bg-card p-10 shadow-elevated">
      <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
        <div className="flex flex-col items-start">
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-primary">Interview complete</p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight">Your scorecard</h2>
          <p className="mt-3 text-muted-foreground">Advisory only. Share with your applications or use to focus your prep.</p>
          <div className="mt-8">
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="font-mono text-6xl font-extrabold text-primary">
              {Math.round(overall)}
            </motion.p>
            <p className="mt-1 font-mono text-xs text-muted-foreground">Overall score / 100</p>
          </div>
          <Link to="/dashboard" className="mt-8 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
            Save to dashboard →
          </Link>
        </div>
        <div className="space-y-6">
          <RubricBar label="Communication" value={rubric.communication} />
          <RubricBar label="Domain knowledge" value={rubric.domain} />
          <RubricBar label="Problem-solving" value={rubric.problemSolving} />
          <div className="mt-6 rounded-2xl border border-border bg-secondary p-5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Where to focus next</p>
            <ul className="mt-3 space-y-2 text-sm text-foreground">
              <li>• Add concrete metrics when describing past projects (e.g. "reduced render time by 40%").</li>
              <li>• Practice the "trade-off framing": when comparing two approaches, name what you're giving up.</li>
              <li>• Slow down on the first sentence of each answer — it sets the pacing for the whole response.</li>
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
