import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { internships } from "@/lib/mock-data";

export const Route = createFileRoute("/internships")({
  head: () => ({
    meta: [
      { title: "Browse internships — InternHub" },
      { name: "description", content: "Search verified internships across India. Filter by category, stipend, duration, remote, and AI-screening required." },
      { property: "og:title", content: "Browse internships — InternHub" },
      { property: "og:description", content: "Verified internships from India's top startups." },
    ],
  }),
  component: ListingsPage,
});

const categories = ["All", "Engineering", "Design", "Marketing", "Data"];

function ListingsPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [minStipend, setMinStipend] = useState(0);
  const [remote, setRemote] = useState(false);
  const [aiOnly, setAiOnly] = useState(false);

  const results = useMemo(() => {
    return internships.filter((it) => {
      if (cat !== "All" && it.category !== cat) return false;
      if (it.stipendMin < minStipend) return false;
      if (remote && !it.remote) return false;
      if (aiOnly && !it.aiRequired) return false;
      if (q && !`${it.role} ${it.company} ${it.skills.join(" ")}`.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [q, cat, minStipend, remote, aiOnly]);

  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <div className="mx-auto max-w-7xl px-6 py-10">
        {/* Search header */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-primary">Internships</p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight">Find your next role</h1>
          <p className="mt-2 text-muted-foreground">{results.length} of {internships.length} listings match your filters</p>
        </motion.div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[280px_1fr]">
          {/* FILTER RAIL */}
          <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
            <div>
              <label className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Search</label>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Role, company, skill..."
                className="mt-2 w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm outline-none ring-primary/20 transition-shadow focus:border-primary focus:ring-2"
              />
            </div>

            <div>
              <p className="mb-3 font-mono text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Category</p>
              <div className="flex flex-wrap gap-2">
                {categories.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCat(c)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                      cat === c ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-3 flex items-center justify-between">
                <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Min stipend</p>
                <span className="font-mono text-xs text-foreground">₹{minStipend.toLocaleString("en-IN")}</span>
              </div>
              <input
                type="range"
                min={0}
                max={50000}
                step={5000}
                value={minStipend}
                onChange={(e) => setMinStipend(Number(e.target.value))}
                className="w-full accent-primary"
                aria-label="Minimum stipend"
              />
              <div className="mt-1 flex justify-between font-mono text-[10px] text-muted-foreground">
                <span>₹0</span><span>₹50k+</span>
              </div>
            </div>

            <div className="space-y-3">
              <Toggle checked={remote} onChange={setRemote} label="Remote friendly" />
              <Toggle checked={aiOnly} onChange={setAiOnly} label="AI screening required" />
            </div>

            <button
              onClick={() => { setQ(""); setCat("All"); setMinStipend(0); setRemote(false); setAiOnly(false); }}
              className="text-xs font-semibold text-primary hover:underline"
            >
              Clear filters
            </button>
          </aside>

          {/* RESULTS */}
          <div className="grid gap-4">
            {results.length === 0 && (
              <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center">
                <p className="font-semibold">No listings match those filters</p>
                <p className="mt-2 text-sm text-muted-foreground">Try widening your stipend range or removing category filters.</p>
                <button onClick={() => { setMinStipend(0); setCat("All"); }} className="mt-6 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
                  Reset filters
                </button>
              </div>
            )}
            {results.map((it, i) => (
              <motion.div
                key={it.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
              >
                <Link
                  to="/internships/$id"
                  params={{ id: it.id }}
                  className="group flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-card md:flex-row md:items-center"
                >
                  <div className="grid size-14 flex-shrink-0 place-items-center rounded-xl bg-secondary font-mono text-xs font-bold text-muted-foreground">
                    {it.company.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold group-hover:text-primary">{it.role}</h3>
                      {it.aiRequired && (
                        <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">AI screen</span>
                      )}
                      <span className="ml-auto font-mono text-[10px] text-muted-foreground">{it.posted}</span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {it.company} · {it.location}{it.remote ? " · Remote friendly" : ""}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-4 font-mono text-xs">
                      <span><span className="text-muted-foreground">Stipend </span><span className="font-semibold">{it.stipend}</span></span>
                      <span><span className="text-muted-foreground">Duration </span><span className="font-semibold">{it.duration}</span></span>
                      <span><span className="text-muted-foreground">Category </span><span className="font-semibold">{it.category}</span></span>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {it.skills.map((s) => (
                        <span key={s} className="rounded-md bg-secondary px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform group-hover:-translate-y-0.5">
                    View →
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between rounded-lg py-1 text-left text-sm text-foreground"
    >
      <span>{label}</span>
      <span className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${checked ? "bg-primary" : "bg-muted"}`}>
        <span className={`inline-block size-4 transform rounded-full bg-white shadow-sm transition-transform ${checked ? "translate-x-4" : "translate-x-0.5"}`} />
      </span>
    </button>
  );
}
