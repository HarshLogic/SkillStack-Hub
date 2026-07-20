import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { applicants } from "@/lib/mock-data";
import { StatusBadge } from "@/components/site/StatusBadge";

export const Route = createFileRoute("/employer")({
  head: () => ({
    meta: [
      { title: "Employer dashboard — InternHub" },
      { name: "description", content: "Post internships, review AI-screened applicants, and shortlist candidates with rubric scorecards." },
    ],
  }),
  component: EmployerPage,
});

function EmployerPage() {
  const [sort, setSort] = useState<"score" | "name">("score");
  const rows = [...applicants].sort((a, b) => (sort === "score" ? b.aiScore - a.aiScore : a.name.localeCompare(b.name)));

  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-primary">Employer dashboard</p>
            <h1 className="mt-2 text-4xl font-extrabold tracking-tight">Frontend Intern · Razorpay</h1>
            <p className="mt-2 text-muted-foreground">{applicants.length} applicants · AI-screened · Advisory scoring</p>
          </div>
          <div className="flex gap-3">
            <button className="rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold hover:bg-secondary">Edit listing</button>
            <Link to="/employer" className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-md">Post another →</Link>
          </div>
        </div>

        <div className="mt-8 flex items-center gap-3">
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Sort by</span>
          <button onClick={() => setSort("score")} className={`rounded-full px-3 py-1.5 text-xs font-semibold ${sort === "score" ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>AI score</button>
          <button onClick={() => setSort("name")} className={`rounded-full px-3 py-1.5 text-xs font-semibold ${sort === "name" ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>Name</button>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-card">
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-secondary/50">
              <tr className="text-left font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                <th className="px-5 py-3">Candidate</th>
                <th className="px-5 py-3">AI score</th>
                <th className="px-5 py-3">Rubric</th>
                <th className="px-5 py-3">Skills</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((a, i) => (
                <motion.tr
                  key={a.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                  className="border-b border-border last:border-0 hover:bg-secondary/40"
                >
                  <td className="px-5 py-4">
                    <div className="font-semibold">{a.name}</div>
                    <div className="text-xs text-muted-foreground">{a.headline}</div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <span className={`font-mono text-lg font-bold ${a.aiScore >= 80 ? "text-selected" : a.aiScore >= 65 ? "text-primary" : "text-interview"}`}>{a.aiScore}</span>
                      <span className="font-mono text-[10px] text-muted-foreground">/100</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex gap-1.5">
                      <RubricPip label="C" value={a.rubric.communication} />
                      <RubricPip label="D" value={a.rubric.domain} />
                      <RubricPip label="P" value={a.rubric.problemSolving} />
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-1">
                      {a.skills.map((s) => (
                        <span key={s} className="rounded bg-secondary px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">{s}</span>
                      ))}
                    </div>
                  </td>
                  <td className="px-5 py-4"><StatusBadge status={a.status} /></td>
                  <td className="px-5 py-4 text-right">
                    <button className="rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:-translate-y-px transition-transform">Shortlist</button>
                    <button className="ml-1 rounded-md border border-border px-3 py-1.5 text-xs font-semibold text-muted-foreground hover:bg-secondary">View</button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex gap-3 rounded-2xl border border-border bg-primary-soft/40 p-4 text-sm">
          <span aria-hidden>⚖️</span>
          <p className="text-muted-foreground">
            <span className="font-semibold text-foreground">AI scores are advisory.</span> Final hiring decisions are always yours. Every score comes with a full transcript and rubric breakdown so you can verify the reasoning.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}

function RubricPip({ label, value }: { label: string; value: number }) {
  const tone = value >= 8 ? "bg-selected" : value >= 6.5 ? "bg-primary" : "bg-interview";
  return (
    <div className="flex items-center gap-1 rounded-md bg-secondary px-1.5 py-1 font-mono text-[10px]">
      <span className="text-muted-foreground">{label}</span>
      <span className={`inline-block h-1 w-8 rounded-full bg-muted`}>
        <span className={`block h-full rounded-full ${tone}`} style={{ width: `${(value / 10) * 100}%` }} />
      </span>
      <span className="text-foreground">{value.toFixed(1)}</span>
    </div>
  );
}
