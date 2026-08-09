import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";

const MESSAGES = [
  "Priya from Delhi just completed an AI interview",
  "Rohan got shortlisted at Zomato · 3 mins ago",
  "48 students applied to Frontend Intern roles in the last hour",
  "Ananya from Bangalore received her scorecard — Communication 91",
  "Swiggy just posted 3 new Design Intern positions",
  "Karan got selected at CRED via AI screening",
  "127 mock interviews completed today",
  "Meera from Pune is in the Interview stage at PhonePe",
  "New batch of 12 Data Science roles opened this morning",
];

export function ActivityTicker() {
  const [index, setIndex] = useState(0);
  // Detect prefers-reduced-motion once on mount
  const prefersReduced = useRef(false);
  useEffect(() => {
    prefersReduced.current =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (prefersReduced.current) return;
    const t = setInterval(
      () => setIndex((i) => (i + 1) % MESSAGES.length),
      4500
    );
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative z-10 w-full border-b border-border/40 bg-card py-3 select-none">
      <div className="mx-auto flex max-w-[1440px] items-center gap-3 overflow-hidden px-4 sm:px-6 md:px-8 lg:px-10">
        {/* Pulsing live dot */}
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-2 animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          <span className="hidden text-[11px] font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 sm:block">
            Live
          </span>
        </div>

        {/* Separator */}
        <div className="h-3.5 w-px shrink-0 bg-border/70" />

        {/* Fixed-height container prevents layout shift */}
        <div className="relative h-6 flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="absolute inset-0 flex items-center truncate text-[13px] font-medium text-muted-foreground"
            >
              {MESSAGES[index]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Right — current index indicator */}
        <div className="hidden shrink-0 items-center gap-1 sm:flex">
          {MESSAGES.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Message ${i + 1}`}
              className={`h-1 rounded-full transition-all duration-300 ${
                i === index
                  ? "w-4 bg-primary/60"
                  : "w-1 bg-muted-foreground/30 hover:bg-muted-foreground/50"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}


