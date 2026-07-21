import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { interviewQuestions } from "@/lib/mock-data";

export const Route = createFileRoute("/practice")({
  head: () => ({
    meta: [
      { title: "Practice AI interviews — SkillSparkHub" },
      {
        name: "description",
        content: "Practice AI mock screening interviews with real-time feedback and category rubric scores.",
      },
    ],
  }),
  component: Practice,
});

const tracks = [
  { t: "Frontend Engineering", d: "React, TypeScript, browser fundamentals", q: 8 },
  { t: "Product Design", d: "Craft, systems thinking, research", q: 6 },
  { t: "Data Analyst", d: "SQL, dashboards, storytelling with data", q: 7 },
  { t: "Growth Marketing", d: "Experimentation, funnels, copywriting", q: 6 },
];

function Practice() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <div className="mx-auto max-w-5xl px-6 py-14">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-primary">Practice lab</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight md:text-5xl">Interview until you're bored of it.</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">Free forever. Pick a track, get 6–8 role-specific questions, and see your rubric-based score at the end.</p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {tracks.map((t) => (
            <div key={t.t} className="group rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-card">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-bold">{t.t}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{t.d}</p>
                </div>
                <span className="rounded-md bg-secondary px-2 py-1 font-mono text-[10px] text-muted-foreground">{t.q} Qs</span>
              </div>
              <Link to="/interview" className="mt-5 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform group-hover:-translate-y-0.5">
                Start track →
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-3xl border border-border bg-secondary/40 p-8">
          <h2 className="text-2xl font-bold">Sample question preview</h2>
          <p className="mt-1 text-sm text-muted-foreground">A real question from the Frontend Engineering track.</p>
          <div className="mt-6 rounded-2xl border border-border bg-card p-5 text-sm leading-relaxed">
            "{interviewQuestions[0]}"
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
