import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { applications, internships, pipelineOrder, statusLabel } from "@/lib/mock-data";
import { StatusBadge } from "@/components/site/StatusBadge";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Your dashboard — InternHub" },
      { name: "description", content: "Track your internship applications, practice AI interviews, and complete your profile." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const byId = Object.fromEntries(internships.map((i) => [i.id, i]));
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-primary">Student dashboard</p>
            <h1 className="mt-2 text-4xl font-extrabold tracking-tight">Hey Aarav, keep going</h1>
            <p className="mt-2 text-muted-foreground">3 applications active · 1 AI interview scheduled</p>
          </div>
          <Link to="/interview" className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-md">
            Start a practice interview →
          </Link>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {[
            { k: "5", v: "Total applications" },
            { k: "1", v: "In interview stage" },
            { k: "1", v: "Selected" },
            { k: "82", v: "Best AI score" },
          ].map((s) => (
            <div key={s.v} className="rounded-2xl border border-border bg-card p-5">
              <p className="font-mono text-3xl font-extrabold text-primary">{s.k}</p>
              <p className="mt-1 text-xs text-muted-foreground">{s.v}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_320px]">
          {/* Applications */}
          <section>
            <h2 className="text-xl font-bold">Your applications</h2>
            <div className="mt-4 space-y-4">
              {applications.map((a, i) => {
                const it = byId[a.internshipId];
                const stageIdx = pipelineOrder.indexOf(a.status as (typeof pipelineOrder)[number]);
                return (
                  <motion.div
                    key={a.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className="rounded-2xl border border-border bg-card p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <Link to="/internships/$id" params={{ id: it.id }} className="text-base font-bold hover:text-primary">
                          {it.role}
                        </Link>
                        <p className="text-sm text-muted-foreground">{it.company} · Applied {a.appliedOn} · Updated {a.updatedOn}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        {a.aiScore != null && (
                          <span className="rounded-md bg-secondary px-2.5 py-1 font-mono text-xs">
                            AI {a.aiScore}
                          </span>
                        )}
                        <StatusBadge status={a.status} />
                      </div>
                    </div>

                    {/* Animated pipeline */}
                    {a.status !== "rejected" && (
                      <div className="relative mt-6 flex items-center justify-between">
                        <div className="absolute left-3 right-3 top-1/2 h-0.5 -translate-y-1/2 bg-muted" />
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(stageIdx / (pipelineOrder.length - 1)) * 100}%` }}
                          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 + i * 0.05 }}
                          className="absolute left-3 top-1/2 h-0.5 -translate-y-1/2 bg-primary"
                        />
                        {pipelineOrder.map((s, idx) => {
                          const active = idx <= stageIdx;
                          const current = idx === stageIdx;
                          return (
                            <div key={s} className="relative z-10 flex flex-col items-center gap-1.5">
                              <div className={`grid size-6 place-items-center rounded-full text-[10px] font-bold ring-4 transition-all ${
                                current ? "bg-interview text-white ring-interview/15" : active ? "bg-primary text-primary-foreground ring-background" : "bg-muted text-muted-foreground ring-background"
                              }`}>{idx + 1}</div>
                              <span className={`font-mono text-[9px] font-semibold uppercase tracking-wider ${active ? "text-foreground" : "text-muted-foreground"}`}>{statusLabel[s]}</span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </section>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="font-bold">Profile completion</h3>
              <div className="mt-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-3xl font-bold text-primary">72%</span>
                  <span className="font-mono text-xs text-muted-foreground">4 of 6 sections</span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
                  <div className="h-full bg-primary" style={{ width: "72%" }} />
                </div>
              </div>
              <ul className="mt-5 space-y-2 text-sm">
                {["Basics", "Education", "Projects", "Resume PDF"].map((s) => (
                  <li key={s} className="flex items-center gap-2 text-muted-foreground"><span className="grid size-4 place-items-center rounded-full bg-selected/20 text-selected text-[9px]">✓</span>{s}</li>
                ))}
                <li className="flex items-center gap-2 font-semibold text-foreground"><span className="grid size-4 place-items-center rounded-full bg-muted text-[9px] text-muted-foreground">·</span>Skills tags</li>
                <li className="flex items-center gap-2 font-semibold text-foreground"><span className="grid size-4 place-items-center rounded-full bg-muted text-[9px] text-muted-foreground">·</span>Preferred stipend</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-foreground p-6 text-background">
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-primary/90">Practice interview</p>
              <p className="mt-3 text-lg font-bold">Sharpen your React answers</p>
              <p className="mt-1 text-sm opacity-80">Free · 8 questions · ~15 min</p>
              <Link to="/interview" className="mt-5 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Start now →</Link>
            </div>
          </aside>
        </div>
      </div>
      <Footer />
    </div>
  );
}
