import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { internships } from "@/lib/mock-data";

export const Route = createFileRoute("/internships/$id")({
  loader: ({ params }) => {
    const it = internships.find((i) => i.id === params.id);
    if (!it) throw notFound();
    return { it };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.it.role} at ${loaderData.it.company} — InternHub` },
          { name: "description", content: loaderData.it.about },
        ]
      : [{ title: "Internship — InternHub" }],
  }),
  notFoundComponent: () => (
    <div className="min-h-screen bg-background">
      <Nav />
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="text-3xl font-bold">Internship not found</h1>
        <p className="mt-3 text-muted-foreground">This listing may have been filled or removed.</p>
        <Link to="/internships" className="mt-6 inline-block rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
          Browse open internships
        </Link>
      </div>
    </div>
  ),
  component: DetailPage,
});

function DetailPage() {
  const { it } = Route.useLoaderData();
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <div className="mx-auto max-w-5xl px-6 py-10">
        <Link to="/internships" className="text-sm text-muted-foreground hover:text-primary">← All internships</Link>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mt-6 rounded-3xl border border-border bg-card p-8">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="flex gap-5">
              <div className="grid size-16 place-items-center rounded-2xl bg-secondary font-mono text-sm font-bold text-muted-foreground">
                {it.company.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight">{it.role}</h1>
                <p className="mt-1 text-muted-foreground">{it.company} · {it.location}{it.remote ? " · Remote friendly" : ""}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {it.skills.map((s: string) => (
                    <span key={s} className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-muted-foreground">{s}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="font-mono text-xs text-muted-foreground">Posted {it.posted}</p>
              <Link
                to="/interview"
                className="mt-3 inline-block rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/25 transition-transform hover:-translate-y-0.5"
              >
                {it.aiRequired ? "Apply → Start AI screening" : "Apply now"}
              </Link>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            <Kv label="Stipend" value={it.stipend} />
            <Kv label="Duration" value={it.duration} />
            <Kv label="Category" value={it.category} />
            <Kv label="Screening" value={it.aiRequired ? "AI required" : "Direct review"} />
          </div>

          {it.aiRequired && (
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-primary/20 bg-primary-soft/50 p-4">
              <span className="mt-0.5 grid size-6 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">i</span>
              <div className="text-sm">
                <p className="font-semibold">This role requires a 15-minute AI screening interview.</p>
                <p className="mt-1 text-muted-foreground">Your score is advisory only — the hiring team at {it.company} makes the final decision after reviewing your transcript alongside your resume.</p>
              </div>
            </div>
          )}
        </motion.div>

        <div className="mt-8 grid gap-8 md:grid-cols-[1fr_260px]">
          <div className="space-y-8">
            <Section title="About the role"><p className="text-muted-foreground leading-relaxed">{it.about}</p></Section>
            <Section title="What you'll do">
              <ul className="space-y-2">
                {it.responsibilities.map((r: string) => <li key={r} className="flex gap-3 text-muted-foreground"><span className="mt-2 size-1.5 flex-shrink-0 rounded-full bg-primary" />{r}</li>)}
              </ul>
            </Section>
            <Section title="Who we're looking for">
              <ul className="space-y-2">
                {it.requirements.map((r: string) => <li key={r} className="flex gap-3 text-muted-foreground"><span className="mt-2 size-1.5 flex-shrink-0 rounded-full bg-primary" />{r}</li>)}
              </ul>
            </Section>
          </div>
          <aside className="space-y-4 md:sticky md:top-24 md:self-start">
            <div className="rounded-2xl border border-border bg-card p-5">
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted-foreground">About {it.company}</p>
              <p className="mt-3 text-sm text-muted-foreground">One of India's fastest-growing product companies. 500+ employees. Verified on InternHub.</p>
              <div className="mt-4 flex items-center gap-2 text-xs">
                <span className="size-1.5 rounded-full bg-selected" />
                <span className="text-muted-foreground">Verified · replies within 3 days</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
      <Footer />
    </div>
  );
}

function Kv({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-secondary p-4">
      <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className="mt-1 font-semibold">{value}</p>
    </div>
  );
}
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-bold">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}
