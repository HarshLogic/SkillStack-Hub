import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { useMemo, useState, useEffect, useRef } from "react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { internships, type Internship } from "@/lib/mock-data";
import {
  Search,
  SlidersHorizontal,
  X,
  ChevronDown,
  MapPin,
  Briefcase,
  Clock,
  Sparkles,
  RotateCcw,
  Building2,
  DollarSign,
  AlertCircle,
} from "lucide-react";
import { MagneticButton } from "@/components/site/MagneticButton";

export const Route = createFileRoute("/internships")({
  head: () => ({
    meta: [
      { title: "Browse Internships — SANKALP" },
      {
        name: "description",
        content:
          "Search verified internships across India. Filter by category, stipend, duration, remote, and AI-screening required.",
      },
    ],
  }),
  component: ListingsPage,
});

const CITIES = ["Bengaluru", "Mumbai", "Noida", "Gurugram"];
const CATEGORIES = ["Engineering", "Design", "Marketing", "Data"];
const DURATIONS = [
  { label: "1-3 Months", minMonths: 1, maxMonths: 3 },
  { label: "3-6 Months", minMonths: 3, maxMonths: 6 },
  { label: "6+ Months", minMonths: 6, maxMonths: 99 },
];

function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 overflow-hidden">
      <div className="flex items-start justify-between">
        <div className="size-12 rounded-xl skeleton-shimmer" />
        <div className="h-5 w-16 rounded-full skeleton-shimmer" />
      </div>
      <div className="mt-5 h-5 w-3/4 rounded skeleton-shimmer" />
      <div className="mt-2 h-3 w-1/2 rounded skeleton-shimmer" />
      <div className="mt-5 flex gap-4 border-t border-border/40 pt-4">
        <div className="h-3 w-20 rounded skeleton-shimmer" />
        <div className="h-3 w-16 rounded skeleton-shimmer" />
      </div>
    </div>
  );
}

function ListingsPage() {
  // --- Filter states ---
  const [q, setQ] = useState("");
  const [selectedCats, setSelectedCats] = useState<string[]>([]);
  const [minStipend, setMinStipend] = useState<number>(0);
  const [selectedCity, setSelectedCity] = useState<string>("");
  const [selectedModes, setSelectedModes] = useState<string[]>([]); // Remote, On-site, Hybrid
  const [selectedDurs, setSelectedDurs] = useState<string[]>([]);
  const [aiOnly, setAiOnly] = useState(false);
  const [sortBy, setSortBy] = useState("relevant"); // relevant, newest, stipend_desc, deadline

  // --- UI Layout state ---
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // --- Infinite Scroll mockup state ---
  const [visibleCount, setVisibleCount] = useState(6);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const loaderRef = useRef<HTMLDivElement>(null);

  // Reset helper
  const handleReset = () => {
    setQ("");
    setSelectedCats([]);
    setMinStipend(0);
    setSelectedCity("");
    setSelectedModes([]);
    setSelectedDurs([]);
    setAiOnly(false);
    setSortBy("relevant");
  };

  // Filter application logic
  const filteredListings = useMemo(() => {
    let list = [...internships];

    // Search query matches role, company, or skills
    if (q) {
      const qLower = q.toLowerCase();
      list = list.filter(
        (it) =>
          it.role.toLowerCase().includes(qLower) ||
          it.company.toLowerCase().includes(qLower) ||
          it.skills.some((s) => s.toLowerCase().includes(qLower))
      );
    }

    // Category / Domain multi-select
    if (selectedCats.length > 0) {
      list = list.filter((it) => selectedCats.includes(it.category));
    }

    // Min stipend
    if (minStipend > 0) {
      list = list.filter((it) => it.stipendMin >= minStipend);
    }

    // City Selection
    if (selectedCity) {
      list = list.filter(
        (it) => it.location.toLowerCase() === selectedCity.toLowerCase()
      );
    }

    // Work Mode (Remote / On-site)
    if (selectedModes.length > 0) {
      list = list.filter((it) => {
        const isRemoteMatch = selectedModes.includes("Remote") && it.remote;
        const isOnsiteMatch = selectedModes.includes("On-site") && !it.remote;
        // In this prototype, Hybrid is simulated as On-site/Remote mix
        const isHybridMatch = selectedModes.includes("Hybrid") && !it.remote && it.location === "Bengaluru";
        return isRemoteMatch || isOnsiteMatch || isHybridMatch;
      });
    }

    // Duration mapping
    if (selectedDurs.length > 0) {
      list = list.filter((it) => {
        const months = parseInt(it.duration) || 3;
        return selectedDurs.some((durRange) => {
          if (durRange === "1-3 Months") return months >= 1 && months <= 3;
          if (durRange === "3-6 Months") return months > 3 && months <= 6;
          if (durRange === "6+ Months") return months > 6;
          return false;
        });
      });
    }

    // AI Screen
    if (aiOnly) {
      list = list.filter((it) => it.aiRequired);
    }

    // Sorting
    if (sortBy === "newest") {
      // simulate sort by date
      list.sort((a, b) => (a.posted.includes("h") ? -1 : 1));
    } else if (sortBy === "stipend_desc") {
      list.sort((a, b) => b.stipendMin - a.stipendMin);
    } else if (sortBy === "deadline") {
      list.sort((a) => (a.aiRequired ? -1 : 1));
    }

    return list;
  }, [q, selectedCats, minStipend, selectedCity, selectedModes, selectedDurs, aiOnly, sortBy]);

  // Infinite Scroll Trigger
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoadingMore && visibleCount < filteredListings.length) {
          setIsLoadingMore(true);
          setTimeout(() => {
            setVisibleCount((prev) => prev + 3);
            setIsLoadingMore(false);
          }, 850);
        }
      },
      { threshold: 0.1 }
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => observer.disconnect();
  }, [isLoadingMore, visibleCount, filteredListings.length]);

  // Reset pagination on filter change
  useEffect(() => {
    setVisibleCount(6);
  }, [filteredListings.length]);

  // Active filter chip tracking
  const activeChips = useMemo(() => {
    const chips: { label: string; onRemove: () => void }[] = [];

    if (q) {
      chips.push({
        label: `Search: "${q}"`,
        onRemove: () => setQ(""),
      });
    }
    selectedCats.forEach((cat) => {
      chips.push({
        label: cat,
        onRemove: () => setSelectedCats((prev) => prev.filter((c) => c !== cat)),
      });
    });
    if (minStipend > 0) {
      chips.push({
        label: `Stipend ≥ ₹${(minStipend / 1000).toFixed(0)}k/mo`,
        onRemove: () => setMinStipend(0),
      });
    }
    if (selectedCity) {
      chips.push({
        label: selectedCity,
        onRemove: () => setSelectedCity(""),
      });
    }
    selectedModes.forEach((mode) => {
      chips.push({
        label: mode,
        onRemove: () => setSelectedModes((prev) => prev.filter((m) => m !== mode)),
      });
    });
    selectedDurs.forEach((dur) => {
      chips.push({
        label: dur,
        onRemove: () => setSelectedDurs((prev) => prev.filter((d) => d !== dur)),
      });
    });
    if (aiOnly) {
      chips.push({
        label: "AI screening only",
        onRemove: () => setAiOnly(false),
      });
    }

    return chips;
  }, [q, selectedCats, minStipend, selectedCity, selectedModes, selectedDurs, aiOnly]);

  const toggleCategory = (cat: string) => {
    setSelectedCats((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const toggleMode = (mode: string) => {
    setSelectedModes((prev) =>
      prev.includes(mode) ? prev.filter((m) => m !== mode) : [...prev, mode]
    );
  };

  const toggleDuration = (dur: string) => {
    setSelectedDurs((prev) =>
      prev.includes(dur) ? prev.filter((d) => d !== dur) : [...prev, dur]
    );
  };

  // Rendering filter content so it can be reused in sidebar & bottom drawer
  const FilterContent = () => (
    <div className="space-y-6">
      {/* Search Input */}
      <div>
        <label className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
          <Search className="size-3.5 text-primary" /> Keyword Search
        </label>
        <div className="relative mt-2">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Role, skill, keywords..."
            className="w-full rounded-xl border border-border bg-card pl-4 pr-10 py-2.5 text-sm outline-none transition-shadow focus:border-primary/50 focus:ring-1 focus:ring-primary/20"
          />
          {q && (
            <button
              onClick={() => setQ("")}
              className="absolute right-3 top-3 text-muted-foreground hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          )}
        </div>
      </div>

      {/* Domain Selection */}
      <div>
        <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
          Domain
        </p>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCats.includes(cat);
            return (
              <button
                key={cat}
                onClick={() => toggleCategory(cat)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold cursor-pointer transition-all duration-200 ${
                  active
                    ? "bg-primary text-primary-foreground border-transparent shadow-sm"
                    : "bg-secondary/40 text-muted-foreground border-border/80 hover:bg-secondary hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* City Dropdown */}
      <div>
        <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2">
          Location City
        </p>
        <div className="relative mt-1">
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm outline-none appearance-none focus:border-primary/50 transition-colors cursor-pointer"
          >
            <option value="">All Cities</option>
            {CITIES.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-3.5 size-4 text-muted-foreground pointer-events-none" />
        </div>
      </div>

      {/* Work Mode */}
      <div>
        <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
          Work Mode
        </p>
        <div className="flex flex-wrap gap-2">
          {["Remote", "On-site", "Hybrid"].map((mode) => {
            const active = selectedModes.includes(mode);
            return (
              <button
                key={mode}
                onClick={() => toggleMode(mode)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold cursor-pointer transition-all duration-200 ${
                  active
                    ? "bg-primary text-primary-foreground border-transparent"
                    : "bg-secondary/40 text-muted-foreground border-border/80 hover:bg-secondary hover:text-foreground"
                }`}
              >
                {mode}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stipend slider */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            Min Stipend
          </p>
          <span className="font-mono text-[12px] font-bold text-primary">
            {minStipend === 0 ? "Any stipend" : `₹${(minStipend / 1000).toFixed(0)}k+/mo`}
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={50000}
          step={5000}
          value={minStipend}
          onChange={(e) => setMinStipend(Number(e.target.value))}
          className="w-full accent-primary h-1.5 rounded-full bg-muted cursor-pointer"
          aria-label="Minimum stipend range"
        />
        <div className="mt-1 flex justify-between font-mono text-[10px] text-muted-foreground">
          <span>₹0</span>
          <span>₹50k+</span>
        </div>
      </div>

      {/* Durations */}
      <div>
        <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
          Duration
        </p>
        <div className="flex flex-col gap-2">
          {DURATIONS.map((dur) => {
            const active = selectedDurs.includes(dur.label);
            return (
              <button
                key={dur.label}
                onClick={() => toggleDuration(dur.label)}
                className={`flex items-center justify-between rounded-xl border p-3 text-xs font-semibold cursor-pointer transition-all duration-200 ${
                  active
                    ? "bg-primary/5 text-primary border-primary/40"
                    : "bg-card hover:bg-secondary/40 text-foreground border-border/80"
                }`}
              >
                <span>{dur.label}</span>
                <span className="text-[10px] text-muted-foreground font-mono">
                  {dur.minMonths === 6 ? "6+ mo" : `${dur.minMonths}-${dur.maxMonths} mo`}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* AI Screen toggle */}
      <div className="flex items-center justify-between rounded-xl border border-border/80 bg-secondary/20 p-3">
        <div className="flex items-center gap-2">
          <Sparkles className="size-4 text-primary animate-pulse" />
          <div>
            <p className="text-xs font-bold">AI Screening Required</p>
            <p className="text-[10px] text-muted-foreground">Only show roles offering fast-track scorecards</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setAiOnly(!aiOnly)}
          className={`relative inline-flex h-5.5 w-10 shrink-0 cursor-pointer rounded-full transition-colors duration-200 outline-none ${
            aiOnly ? "bg-primary" : "bg-muted"
          }`}
        >
          <span
            className={`inline-block size-4.5 transform rounded-full bg-white transition-transform duration-200 mt-0.5 ${
              aiOnly ? "translate-x-5" : "translate-x-0.5"
            }`}
          />
        </button>
      </div>

      {/* Reset filter button */}
      <button
        onClick={handleReset}
        className="w-full flex items-center justify-center gap-1.5 py-2.5 border border-dashed border-border hover:border-primary/40 hover:bg-secondary/50 rounded-xl text-xs font-semibold text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
      >
        <RotateCcw className="size-3.5" /> Reset all filters
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />

      {/* Listings Page Container */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-10 py-24">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="border-b border-border/40 pb-8"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
            <Briefcase className="size-3" /> Career Portal
          </span>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl leading-tight">
            Find your next opportunity
          </h1>
          <p className="mt-2 text-muted-foreground">
            Explore verified internships from India's fastest-growing startups. Start mock interviews to qualify automatically.
          </p>
        </motion.div>

        {/* Filters and Search Bar Top Row */}
        <div className="mt-10 flex flex-wrap gap-4 items-center justify-between border-b border-border/40 pb-6">
          <div className="flex items-center gap-2">
            <span className="font-mono text-base font-extrabold tabular-nums">
              {filteredListings.length}
            </span>
            <span className="text-sm font-medium text-muted-foreground">
              internship opportunities found
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 text-xs">
              <span className="text-muted-foreground font-medium">Sort by:</span>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-lg border border-border bg-card pl-2.5 pr-8 py-1.5 text-xs font-bold outline-none appearance-none cursor-pointer focus:border-primary/50"
                >
                  <option value="relevant">Most Relevant</option>
                  <option value="newest">Newest First</option>
                  <option value="stipend_desc">Highest Stipend</option>
                  <option value="deadline">AI Screen Roles</option>
                </select>
                <ChevronDown className="absolute right-2 top-2 size-3.5 text-muted-foreground pointer-events-none" />
              </div>
            </div>

            {/* Mobile Filters Toggle Button */}
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden flex items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 py-1.5 text-xs font-bold text-foreground hover:bg-secondary cursor-pointer transition-colors"
            >
              <SlidersHorizontal className="size-3.5" /> Filters
            </button>
          </div>
        </div>

        {/* Active Chips Row */}
        <AnimatePresence>
          {activeChips.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="flex flex-wrap items-center gap-2 pt-4 overflow-hidden"
            >
              <LayoutGroup>
                {activeChips.map((chip) => (
                  <motion.span
                    layout
                    key={chip.label}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/50 pl-3 pr-1.5 py-1 text-xs font-semibold text-foreground shadow-sm"
                  >
                    <span>{chip.label}</span>
                    <button
                      onClick={chip.onRemove}
                      className="grid size-4.5 place-items-center rounded-full hover:bg-border/60 text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
                      aria-label={`Remove ${chip.label}`}
                    >
                      <X className="size-3" />
                    </button>
                  </motion.span>
                ))}
                <motion.button
                  layout
                  onClick={handleReset}
                  className="text-xs font-bold text-primary hover:underline ml-2"
                >
                  Clear all
                </motion.button>
              </LayoutGroup>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Layout Grid */}
        <div className="mt-8 grid gap-8 lg:grid-cols-[280px_1fr]">
          {/* DESKTOP FILTER SIDEBAR */}
          <aside className="hidden lg:block space-y-6 sticky top-24 self-start">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <FilterContent />
            </div>
          </aside>

          {/* MAIN RESULTS LIST */}
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {filteredListings.length === 0 ? (
                /* EMPTY STATE */
                <motion.div
                  key="empty-state"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="rounded-3xl border-2 border-dashed border-border bg-card/60 p-12 text-center flex flex-col items-center justify-center min-h-[360px]"
                >
                  <div className="grid size-16 place-items-center rounded-2xl bg-secondary text-muted-foreground border border-border/80 mb-5">
                    <AlertCircle className="size-8" />
                  </div>
                  <h3 className="text-xl font-extrabold text-foreground">
                    No matching internships found
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground max-w-sm">
                    Try refining your search keyword, adjusting your minimum stipend threshold, or removing active category badges.
                  </p>
                  <div className="mt-6 flex justify-center">
                    <button
                      onClick={handleReset}
                      className="rounded-[10px] bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground hover:shadow-lg transition-all"
                    >
                      Clear all filters
                    </button>
                  </div>
                </motion.div>
              ) : (
                /* LISTINGS GRID */
                <div className="grid gap-4 md:grid-cols-2">
                  {filteredListings.slice(0, visibleCount).map((it, i) => (
                    <motion.div
                      layout
                      key={it.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.35, delay: i * 0.03 }}
                    >
                      <Link
                        to="/internships/$id"
                        params={{ id: it.id }}
                        className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 h-full transition-all hover:border-primary/45 hover:shadow-card"
                      >
                        <div>
                          {/* Logo Row */}
                          <div className="flex items-start justify-between">
                            <div className="grid size-12 place-items-center rounded-xl bg-secondary font-mono text-xs font-extrabold text-muted-foreground border border-border/80 select-none">
                              {it.company.slice(0, 2).toUpperCase()}
                            </div>
                            {it.aiRequired && (
                              <span className="rounded-full bg-primary/10 border border-primary/20 px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-widest text-primary shrink-0 animate-pulse">
                                AI Screen
                              </span>
                            )}
                          </div>

                          {/* Role Details */}
                          <h3 className="mt-4 text-base font-extrabold group-hover:text-primary transition-colors leading-tight">
                            {it.role}
                          </h3>
                          <div className="flex items-center gap-1.5 mt-1 text-xs text-muted-foreground font-medium">
                            <Building2 className="size-3.5 text-muted-foreground/80" />
                            <span>{it.company}</span>
                            <span>·</span>
                            <MapPin className="size-3.5 text-muted-foreground/80" />
                            <span>
                              {it.location}
                              {it.remote ? " (Remote)" : ""}
                            </span>
                          </div>
                        </div>

                        {/* Metas and Footer */}
                        <div>
                          <div className="mt-4 flex flex-wrap gap-4 border-t border-border/40 pt-4 font-mono text-[10px] text-muted-foreground uppercase tracking-wider font-bold">
                            <span className="flex items-center gap-1">
                              <DollarSign className="size-3 text-primary" />
                              <span className="text-foreground">{it.stipend}</span>
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="size-3 text-primary" />
                              <span className="text-foreground">{it.duration}</span>
                            </span>
                          </div>

                          <div className="mt-4 flex flex-wrap gap-1">
                            {it.skills.slice(0, 3).map((s) => (
                              <span
                                key={s}
                                className="rounded-md border border-border/50 bg-secondary/30 px-2 py-0.5 text-[10px] font-semibold text-muted-foreground"
                              >
                                {s}
                              </span>
                            ))}
                            {it.skills.length > 3 && (
                              <span className="rounded-md border border-border/50 bg-secondary/30 px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                                +{it.skills.length - 3}
                              </span>
                            )}
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              )}
            </AnimatePresence>

            {/* SKELETON / LOADER INDICATOR FOR INFINITE SCROLL */}
            {visibleCount < filteredListings.length && (
              <div ref={loaderRef} className="py-6">
                {isLoadingMore ? (
                  <div className="grid gap-4 md:grid-cols-2">
                    <SkeletonCard />
                    <SkeletonCard />
                  </div>
                ) : (
                  <div className="flex justify-center mt-6">
                    <button
                      onClick={() => {
                        setIsLoadingMore(true);
                        setTimeout(() => {
                          setVisibleCount((prev) => prev + 3);
                          setIsLoadingMore(false);
                        }, 800);
                      }}
                      className="rounded-[10px] border border-border bg-card px-5 py-2.5 text-xs font-bold text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
                    >
                      Load more positions...
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MOBILE DRAWER FILTERS DIALOG */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            {/* Overlay backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden overflow-hidden touch-none"
            />
            {/* Bottom Drawer */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="fixed inset-x-0 bottom-0 z-50 rounded-t-3xl border-t border-border bg-card p-6 shadow-2xl max-h-[85vh] overflow-y-auto overflow-x-hidden lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-border/40 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="size-4 text-primary" />
                  <h3 className="text-base font-extrabold">Filter Listings</h3>
                </div>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="rounded-full bg-secondary p-1.5 text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
                  aria-label="Close filters"
                >
                  <X className="size-5" />
                </button>
              </div>

              {/* Filter Body */}
              <FilterContent />

              <div className="mt-8 flex gap-3">
                <button
                  onClick={handleReset}
                  className="flex-1 py-3 border border-border hover:bg-secondary rounded-xl text-sm font-bold text-muted-foreground transition-colors cursor-pointer"
                >
                  Clear all
                </button>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="flex-1 py-3 bg-primary text-primary-foreground rounded-xl text-sm font-bold shadow-md shadow-primary/20 hover:shadow-lg transition-all cursor-pointer"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}


