import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { internships, pipelineOrder, statusLabel } from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  component: Landing,
});

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

function Landing() {
  const featured = internships.slice(0, 3);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 right-0 size-[520px] rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute top-40 -left-40 size-[420px] rounded-full bg-accent/10 blur-3xl" />
        </div>
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-20 lg:grid-cols-2 lg:items-center lg:py-28">
          <motion.div variants={stagger} initial="hidden" animate="show">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground">
              <span className="size-1.5 rounded-full bg-selected" /> 2,491 open internships this week
            </motion.div>
            <motion.h1 variants={fadeUp} className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight text-balance md:text-6xl lg:text-7xl">
              Prove your skills. <span className="text-primary">Skip the queue.</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted-foreground text-pretty">
              Practice unlimited AI mock interviews for free. Apply to internships at India's top startups with a scorecard that gets you noticed — humans always make the final call.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-3">
              <Link
                to="/internships"
                className="rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 ring-1 ring-primary/20 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30"
              >
                Find Internships →
              </Link>
              <Link
                to="/employer"
                className="rounded-xl border border-border bg-card px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-secondary"
              >
                Post a Job
              </Link>
            </motion.div>
            <motion.div variants={fadeUp} className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-2">
                {["oklch(0.75 0.15 30)", "oklch(0.75 0.15 200)", "oklch(0.75 0.15 300)", "oklch(0.75 0.15 120)"].map((c, i) => (
                  <div key={i} className="size-9 rounded-full border-2 border-background" style={{ background: c }} />
                ))}
                <div className="grid size-9 place-items-center rounded-full border-2 border-background bg-foreground text-[10px] font-bold text-background">+2k</div>
              </div>
              <p className="text-sm font-medium text-muted-foreground">Trusted by 500+ verified companies across India</p>
            </motion.div>
          </motion.div>

          {/* Signature pipeline card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-3xl border border-border bg-card p-8 shadow-elevated"
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Live application tracker</p>
                <h3 className="mt-1 text-lg font-bold">Frontend Intern · Razorpay</h3>
              </div>
              <span className="font-mono text-[10px] text-muted-foreground">Updated 12s ago</span>
            </div>

            <div className="relative flex items-center justify-between gap-2">
              <div className="absolute left-0 top-5 h-0.5 w-full bg-muted" />
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "62%" }}
                transition={{ duration: 1.4, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="absolute left-0 top-5 h-0.5 bg-primary"
              />
              {pipelineOrder.map((stage, idx) => {
                const active = idx <= 2;
                const current = idx === 2;
                return (
                  <div key={stage} className="relative z-10 flex flex-col items-center gap-2">
                    <div className="relative">
                      {current && <div className="absolute inset-0 size-10 rounded-full bg-interview pulse-ring" />}
                      <div
                        className={`grid size-10 place-items-center rounded-full text-sm font-bold ring-4 transition-colors ${
                          current
                            ? "bg-interview text-white ring-interview/15 shadow-lg"
                            : active
                              ? "bg-primary text-primary-foreground ring-primary/10"
                              : "bg-muted text-muted-foreground ring-transparent"
                        }`}
                      >
                        {idx + 1}
                      </div>
                    </div>
                    <span className={`font-mono text-[10px] font-bold uppercase tracking-wider ${current ? "text-interview" : active ? "text-foreground" : "text-muted-foreground"}`}>
                      {statusLabel[stage]}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 rounded-2xl border border-border bg-primary-soft/50 p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-primary">Next step</p>
                  <p className="mt-1 font-semibold">AI Technical Screening · 15 min</p>
                  <p className="mt-1 text-xs text-muted-foreground">Advisory scorecard, human-reviewed</p>
                </div>
                <Link to="/interview" className="rounded-lg bg-primary px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-primary-foreground transition-transform hover:-translate-y-px">
                  Join now
                </Link>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              {[
                { label: "Communication", value: 84 },
                { label: "Domain", value: 76 },
                { label: "Problem-solving", value: 81 },
              ].map((m) => (
                <div key={m.label} className="rounded-xl bg-secondary p-3">
                  <p className="font-mono text-xl font-bold text-primary">{m.value}</p>
                  <p className="mt-1 text-[10px] font-medium text-muted-foreground">{m.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6 }}>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-primary">How the AI interview works</p>
          <h2 className="mt-3 max-w-2xl text-4xl font-extrabold tracking-tight text-balance md:text-5xl">
            Interviewed by AI. Reviewed by humans.
          </h2>
        </motion.div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            { n: "01", t: "Take a mock interview", d: "Free, unlimited practice. Pick a role, get 8 questions, timed per question, delivered as a chat." },
            { n: "02", t: "Get a rubric-based score", d: "Communication, Domain, Problem-solving — each with a breakdown and a specific tip to improve." },
            { n: "03", t: "Apply with your scorecard", d: "Recruiters see your AI scorecard alongside your resume. It's advisory only — the human always decides." },
          ].map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative rounded-2xl border border-border bg-card p-8 transition-all hover:-translate-y-1 hover:shadow-card"
            >
              <span className="font-mono text-sm font-bold text-primary">{s.n}</span>
              <h3 className="mt-6 text-xl font-bold">{s.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURED LISTINGS */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="mb-10 flex items-end justify-between border-b border-border pb-6">
          <h2 className="text-3xl font-extrabold tracking-tight">Featured opportunities</h2>
          <Link to="/internships" className="text-sm font-semibold text-primary hover:underline">
            View all 2,491 →
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((it, i) => (
            <motion.div
              key={it.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Link
                to="/internships/$id"
                params={{ id: it.id }}
                className="group block rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-card"
              >
                <div className="flex items-start justify-between">
                  <div className="grid size-12 place-items-center rounded-xl bg-secondary font-mono text-xs font-bold text-muted-foreground">
                    {it.company.slice(0, 2).toUpperCase()}
                  </div>
                  {it.aiRequired && (
                    <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">AI screen</span>
                  )}
                </div>
                <h3 className="mt-5 text-lg font-bold transition-colors group-hover:text-primary">{it.role}</h3>
                <p className="text-sm text-muted-foreground">{it.company} · {it.location}{it.remote ? " (Remote friendly)" : ""}</p>
                <div className="mt-5 flex gap-5 border-t border-border pt-4 font-mono text-xs">
                  <span className="text-foreground">{it.stipend}</span>
                  <span className="text-muted-foreground">·</span>
                  <span className="text-foreground">{it.duration}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* EMPLOYER CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl bg-foreground p-10 text-background md:p-16"
        >
          <div className="absolute -right-32 -top-32 size-96 rounded-full bg-primary/30 blur-3xl" />
          <div className="relative grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-primary/90">For employers</p>
              <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-balance md:text-5xl">
                Screen 500 applicants in an afternoon.
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed opacity-80">
                Every applicant takes the same AI-conducted first round. You get a sortable table with rubric scorecards, transcripts, and skill tags — before you ever open a resume.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/employer" className="rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5">
                  Post an internship
                </Link>
                <Link to="/employer" className="rounded-xl border border-white/20 px-6 py-3 text-sm font-semibold transition-colors hover:bg-white/10">
                  See employer dashboard
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { k: "12,000+", v: "Verified organizations" },
                { k: "450k", v: "AI interviews delivered" },
                { k: "38%", v: "Faster to shortlist" },
                { k: "100%", v: "Human-decided outcomes" },
              ].map((s) => (
                <div key={s.v} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="font-mono text-2xl font-bold text-primary">{s.k}</p>
                  <p className="mt-2 text-xs opacity-70">{s.v}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
