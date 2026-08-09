import { useEffect, useState, useRef } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Search, BookOpen, Briefcase, GraduationCap, Command, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SearchItem {
  title: string;
  type: "page" | "course" | "internship" | "action";
  url: string;
  description: string;
}

const SEARCH_ITEMS: SearchItem[] = [
  { title: "Find Internships", type: "page", url: "/internships", description: "Browse active developer, design, and growth roles" },
  { title: "Courses Catalog", type: "page", url: "/courses", description: "Structured upskilling tracks with certifications" },
  { title: "Practice Mock Interviews", type: "page", url: "/practice", description: "Practice AI mock screening sessions for free" },
  { title: "Student Dashboard", type: "page", url: "/dashboard", description: "Track active applications, AI scores, and profile" },
  { title: "For Employers Portal", type: "page", url: "/employer", description: "Post job listings and review applicant scorecards" },
  { title: "Start Frontend Mock Interview", type: "action", url: "/interview", description: "Launch timed AI screening session" },
  { title: "AI-Powered Frontend Engineering", type: "course", url: "/courses", description: "Course · 8 Weeks · React, TS, Tailwind" },
  { title: "Next-Gen Product Design (UI/UX)", type: "course", url: "/courses", description: "Course · 6 Weeks · Figma wireframes, systems" },
  { title: "Advanced Machine Learning & LLM Integration", type: "course", url: "/courses", description: "Course · 10 Weeks · PyTorch, LLMs, RAG" },
  { title: "Frontend Developer Intern · Razorpay", type: "internship", url: "/internships/razorpay-fe", description: "Stipend: ₹25,000/mo · Remote friendly" },
  { title: "Product Design Intern · GrowthSchool", type: "internship", url: "/internships/growthschool-design", description: "Stipend: ₹15,000/mo · On-site Mumbai" },
  { title: "SRE Intern · Zolve", type: "internship", url: "/internships/zolve-sre", description: "Stipend: ₹40,000/mo · Remote friendly" },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery("");
      setSelectedIndex(0);
    }
  }, [open]);

  // Filter items
  const filtered = SEARCH_ITEMS.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.description.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (item: SearchItem) => {
    navigate({ to: item.url });
    setOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filtered.length));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % Math.max(1, filtered.length));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filtered[selectedIndex]) {
        handleSelect(filtered[selectedIndex]);
      }
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "page":
        return <Briefcase className="size-4 text-primary" />;
      case "course":
        return <BookOpen className="size-4 text-emerald-500" />;
      case "internship":
        return <GraduationCap className="size-4 text-accent" />;
      default:
        return <Command className="size-4 text-muted-foreground" />;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl glass-card flex flex-col max-h-[480px]"
          >
            {/* Search Input block */}
            <div className="flex items-center gap-3 border-b border-border/40 px-4 py-3.5">
              <Search className="size-5 text-muted-foreground" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Type a command or search..."
                className="flex-grow bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none border-none py-1"
              />
              <button
                onClick={() => setOpen(false)}
                className="rounded-lg p-1 text-muted-foreground hover:bg-secondary hover:text-foreground transition-all"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* List Results */}
            <div className="flex-grow overflow-y-auto p-2">
              {filtered.length > 0 ? (
                <div className="space-y-0.5">
                  {filtered.map((item, idx) => {
                    const active = idx === selectedIndex;
                    return (
                      <div
                        key={item.title}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        onClick={() => handleSelect(item)}
                        className={`flex items-start gap-3 rounded-xl px-4 py-3 cursor-pointer transition-all duration-150 ${
                          active
                            ? "bg-primary/10 border border-primary/20"
                            : "border border-transparent hover:bg-secondary/40"
                        }`}
                      >
                        <div className="grid size-7 place-items-center rounded-lg bg-secondary/80">
                          {getIcon(item.type)}
                        </div>
                        <div className="flex-grow">
                          <p className="text-xs font-bold leading-tight">{item.title}</p>
                          <p className="mt-0.5 text-[10px] text-muted-foreground font-semibold leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                        {active && (
                          <span className="rounded bg-secondary px-1.5 py-0.5 text-[9px] font-mono text-muted-foreground font-bold border border-border">
                            ↵ Enter
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-10">
                  <p className="text-xs text-muted-foreground">No matches found for "{query}"</p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-border/40 px-4 py-2.5 bg-secondary/20 flex items-center justify-between text-[10px] font-mono text-muted-foreground font-bold">
              <div className="flex items-center gap-1.5">
                <span className="rounded bg-card border border-border px-1 py-0.5">↑↓</span> Navigate
                <span className="rounded bg-card border border-border px-1 py-0.5 ml-2">↵</span> Select
              </div>
              <div className="flex items-center gap-1">
                Press <span className="rounded bg-card border border-border px-1 py-0.5">Esc</span> to close
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}


