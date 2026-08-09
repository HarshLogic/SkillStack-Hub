import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Sparkles } from "lucide-react";
import { ScrollReveal } from "@/components/site/ScrollReveal";

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  type: "student" | "employer";
  avatarInitials: string;
  avatarBg: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote: "SANKALP cut our time-to-first-interview by 75%. Instead of reading 400 resumes, we just invited the top 20 scorers from the AI Technical Screening. The signal-to-noise ratio is incredibly high.",
    name: "Siddharth Sen",
    role: "VP of Engineering",
    company: "Razorpay",
    type: "employer",
    avatarInitials: "SS",
    avatarBg: "bg-blue-600/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400",
  },
  {
    quote: "I was rejected from dozens of internships because my resume didn't list any brand names. Taking the AI mock interview and sharing my 88% overall scorecard got me an interview at Groww in 3 days. It works.",
    name: "Aditi Sharma",
    role: "Frontend Dev Intern",
    company: "Groww",
    type: "student",
    avatarInitials: "AS",
    avatarBg: "bg-emerald-600/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400",
  },
  {
    quote: "As an early-stage startup, we don't have a dedicated talent team. The platform lets us post a role, set the assessment parameters, and automatically filter for candidates who actually know how to code.",
    name: "Rohan Verma",
    role: "Co-Founder & CTO",
    company: "Zepto",
    type: "employer",
    avatarInitials: "RV",
    avatarBg: "bg-purple-600/10 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400",
  },
  {
    quote: "The practice interviews helped me practice explaining trade-offs. The feedback was brutal but highly constructive — especially on adding quantified achievements to my projects. Highly recommended!",
    name: "Rahul Nair",
    role: "SDE Intern",
    company: "CRED",
    type: "student",
    avatarInitials: "RN",
    avatarBg: "bg-amber-600/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const prefersReduced = useRef(false);

  useEffect(() => {
    prefersReduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (prefersReduced.current || isHovered) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isHovered]);

  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[index];

  return (
    <section className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-10 py-24 border-b border-border/40">
      <ScrollReveal>
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5 text-[12px] font-semibold text-primary">
            <Sparkles className="size-3" /> User Testimonials
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight md:text-4xl">
            Loved by builders. Trusted by teams.
          </h2>
          <p className="mt-2 text-[15px] text-muted-foreground">
            See how SANKALP is helping candidates showcase skills and teams hire faster.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <div 
          className="relative mx-auto max-w-4xl rounded-3xl border border-border bg-card p-8 md:p-12 shadow-elevated"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Quote icon background */}
          <div className="absolute top-8 right-8 text-secondary/35 dark:text-secondary/15 pointer-events-none">
            <Quote className="size-20" />
          </div>

          <div className="min-h-[160px] relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="flex flex-col justify-between h-full"
              >
                <div>
                  <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                    current.type === "employer" 
                      ? "bg-blue-500/10 text-blue-700 border-blue-200/50 dark:border-blue-900/30" 
                      : "bg-emerald-500/10 text-emerald-700 border-emerald-200/50 dark:border-emerald-900/30"
                  }`}>
                    {current.type === "employer" ? "Hiring Team" : "Student Success"}
                  </span>
                  
                  <p className="mt-6 text-base md:text-lg font-medium leading-relaxed text-foreground">
                    "{current.quote}"
                  </p>
                </div>

                <div className="mt-8 flex items-center gap-4">
                  <div className={`grid size-12 place-items-center rounded-xl font-mono text-base font-extrabold shadow-sm shrink-0 ${current.avatarBg}`}>
                    {current.avatarInitials}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-foreground leading-tight">{current.name}</h4>
                    <p className="text-xs text-muted-foreground font-medium mt-0.5">{current.role} · <span className="text-primary font-semibold">{current.company}</span></p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Prev/Next Navigation Controls */}
          <div className="absolute bottom-8 right-8 flex gap-2">
            <button
              onClick={handlePrev}
              className="grid size-9 place-items-center rounded-xl border border-border bg-card hover:bg-secondary text-muted-foreground hover:text-foreground cursor-pointer transition-all shadow-sm"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              onClick={handleNext}
              className="grid size-9 place-items-center rounded-xl border border-border bg-card hover:bg-secondary text-muted-foreground hover:text-foreground cursor-pointer transition-all shadow-sm"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>

        {/* Carousel Dot Indicators centered below card */}
        <div className="mt-8 flex justify-center gap-2">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index
                  ? "w-6 bg-primary"
                  : "w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/50"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}


