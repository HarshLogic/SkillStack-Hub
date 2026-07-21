import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { MagneticButton } from "@/components/site/MagneticButton";
import {
  Check,
  X,
  ChevronDown,
  Sparkles,
  Zap,
  Building2,
  ArrowRight,
  Star,
} from "lucide-react";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — SkillSparkHub for Employers" },
      {
        name: "description",
        content:
          "Simple, transparent pricing for every team size. Start free, upgrade when you're ready to scale.",
      },
    ],
  }),
  component: PricingPage,
});

// ── Animated Counter Hook ─────────────────────────────────────────────────────
function useAnimatedCounter(target: number, duration = 600) {
  const [value, setValue] = useState(target);
  const prevTarget = useRef(target);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (prevTarget.current === target) return;
    const start = prevTarget.current;
    const end = target;
    const startTime = performance.now();

    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(start + (end - start) * eased));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        prevTarget.current = target;
      }
    };
    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration]);

  return value;
}

// ── Data ──────────────────────────────────────────────────────────────────────
const MONTHLY_PRICES = { free: 0, pro: 4999 };
const ANNUAL_PRICES = { free: 0, pro: 3999 };

const FEATURES = [
  { label: "Active listings", free: "2 listings", pro: "Unlimited", enterprise: "Unlimited" },
  { label: "AI screening interviews", free: false, pro: "50 / month", enterprise: "Unlimited" },
  { label: "Priority listing placement", free: false, pro: true, enterprise: true },
  { label: "Applicant table", free: "Basic view", pro: "Advanced + filters", enterprise: "Advanced + filters" },
  { label: "CSV export", free: false, pro: true, enterprise: true },
  { label: "Custom interview questions", free: false, pro: "Up to 3", enterprise: "Unlimited" },
  { label: "Team members / seats", free: "1 seat", pro: "3 seats", enterprise: "Unlimited" },
  { label: "Anti-cheating guardrails", free: false, pro: true, enterprise: true },
  { label: "Dedicated account manager", free: false, pro: false, enterprise: true },
  { label: "College / T&P bulk accounts", free: false, pro: false, enterprise: true },
  { label: "Custom branding", free: false, pro: false, enterprise: true },
  { label: "SLA guarantee", free: false, pro: false, enterprise: true },
  { label: "Support channel", free: "Email (48h)", pro: "Live chat", enterprise: "24/7 Priority" },
];

const FAQS = [
  {
    q: "What counts as an AI screening credit?",
    a: "Each time a candidate completes an AI-conducted screening interview for one of your listings, it consumes one credit. Inviting a candidate who doesn't complete the interview does not consume a credit. Credits reset on your billing date each month.",
  },
  {
    q: "Can I cancel my subscription anytime?",
    a: "Yes. You can cancel at any time from your billing settings. Your plan remains active until the end of the current billing cycle. We do not charge cancellation fees, and you won't be billed again after cancellation.",
  },
  {
    q: "Is candidate data stored or shared with third parties?",
    a: "Candidate responses and AI scorecards are stored securely and are only accessible to your team. We do not sell or share candidate data with any third parties. All AI results are advisory — your team retains full control.",
  },
  {
    q: "Can I upgrade or downgrade my plan mid-cycle?",
    a: "Absolutely. Upgrades take effect immediately and are prorated. Downgrades take effect at the start of your next billing cycle so you keep your full current-plan benefits for the remainder of the period.",
  },
  {
    q: "What does the 14-day Pro trial include?",
    a: "The trial gives you full access to all Pro features — unlimited listings, 50 AI screening interviews, advanced filters, and CSV export — for 14 days. No credit card is required to start. At the end, you can subscribe or switch to Free.",
  },
  {
    q: "Do you offer discounts for early-stage startups or NGOs?",
    a: "Yes. We offer a 40% lifetime discount for verified early-stage startups (< 2 years, < 20 employees) and registered NGOs. Contact our sales team with your registration details to apply.",
  },
];

// ── Feature Cell ──────────────────────────────────────────────────────────────
function FeatureCell({ value }: { value: boolean | string }) {
  if (value === true)
    return <Check className="size-4.5 text-emerald-500 mx-auto" />;
  if (value === false)
    return <X className="size-4 text-muted-foreground/40 mx-auto" />;
  return <span className="text-xs font-semibold text-foreground">{value}</span>;
}

// ── Table Row with scroll-in animation ───────────────────────────────────────
function TableRow({
  row,
  index,
  alternate,
}: {
  row: (typeof FEATURES)[0];
  index: number;
  alternate: boolean;
}) {
  const ref = useRef<HTMLTableRowElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.tr
      ref={ref}
      initial={{ opacity: 0, y: 10 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
      transition={{ duration: 0.35, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
      className={alternate ? "bg-secondary/20" : ""}
    >
      <td className="py-3 px-4 text-xs font-semibold text-muted-foreground text-left">{row.label}</td>
      <td className="py-3 px-4 text-center"><FeatureCell value={row.free} /></td>
      <td className="py-3 px-4 text-center bg-primary/5"><FeatureCell value={row.pro} /></td>
      <td className="py-3 px-4 text-center"><FeatureCell value={row.enterprise} /></td>
    </motion.tr>
  );
}

// ── FAQ Item ──────────────────────────────────────────────────────────────────
function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className="border border-border rounded-2xl overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 text-sm font-bold text-left cursor-pointer hover:bg-secondary/20 transition-colors"
      >
        <span>{q}</span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="shrink-0 ml-4"
        >
          <ChevronDown className="size-4 text-muted-foreground" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed border-t border-border/40 pt-4">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
function PricingPage() {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
  const isAnnual = billing === "annual";

  // Animate prices when toggle changes
  const rawProPrice = isAnnual ? ANNUAL_PRICES.pro : MONTHLY_PRICES.pro;
  const displayProPrice = useAnimatedCounter(rawProPrice, 650);

  // Bottom CTA scroll ref
  const ctaRef = useRef<HTMLDivElement>(null);
  const ctaInView = useInView(ctaRef, { once: true, margin: "-60px" });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />

      {/* ── Hero section ── */}
      <section className="mx-auto max-w-5xl px-6 pt-20 pb-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-primary mb-6">
            <Sparkles className="size-3" /> Employer Pricing
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.08]">
            Simple pricing for<br />every team size
          </h1>
          <p className="mt-4 text-lg text-muted-foreground font-medium">
            Start free. Scale when you hire.
          </p>
        </motion.div>

        {/* Billing toggle */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 inline-flex items-center gap-3"
        >
          <span className={`text-sm font-bold transition-colors ${!isAnnual ? "text-foreground" : "text-muted-foreground"}`}>
            Monthly
          </span>
          <button
            onClick={() => setBilling(isAnnual ? "monthly" : "annual")}
            className={`relative w-[50px] h-7 rounded-full cursor-pointer transition-colors flex items-center px-[3px] ${isAnnual ? "bg-primary" : "bg-muted"}`}
            aria-label="Toggle billing period"
          >
            <motion.div
              animate={{ x: isAnnual ? 22 : 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 28 }}
              className="size-[22px] rounded-full bg-white shadow-sm shrink-0"
            />
          </button>
          <span className={`text-sm font-bold transition-colors ${isAnnual ? "text-foreground" : "text-muted-foreground"}`}>
            Annual
          </span>
          <AnimatePresence>
            {isAnnual && (
              <motion.span
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{ type: "spring", stiffness: 500, damping: 20 }}
                className="rounded-full bg-emerald-500 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white"
              >
                Save 20%
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* ── Pricing Cards ── */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-6 md:grid-cols-3 items-start">

          {/* Free Plan */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="rounded-3xl border border-border bg-card p-7 flex flex-col gap-6 shadow-sm"
          >
            <div>
              <div className="grid size-10 place-items-center rounded-xl bg-secondary border border-border mb-4">
                <Sparkles className="size-5 text-muted-foreground" />
              </div>
              <h2 className="text-xl font-extrabold">Free</h2>
              <p className="text-xs text-muted-foreground mt-1 font-semibold">For teams just getting started.</p>
            </div>

            <div className="flex items-end gap-1">
              <span className="text-4xl font-extrabold tracking-tight">₹0</span>
              <span className="text-sm text-muted-foreground font-semibold mb-1">/month</span>
            </div>

            <ul className="space-y-2.5 text-xs font-semibold">
              {["2 active listings", "Basic applicant table", "Email support (48h)", "No AI screening"].map((f) => (
                <li key={f} className="flex items-center gap-2 text-muted-foreground">
                  <Check className="size-4 text-emerald-500 shrink-0" /> {f}
                </li>
              ))}
            </ul>

            <MagneticButton className="w-full mt-auto">
              <Link
                to="/signup"
                className="block w-full rounded-xl border border-border bg-secondary/50 py-2.5 text-center text-sm font-bold text-foreground hover:bg-secondary transition-colors"
              >
                Get started free
              </Link>
            </MagneticButton>
          </motion.div>

          {/* Pro Plan — scaled up, glow */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0, scale: 1.05 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ scale: 1.08, transition: { duration: 0.2 } }}
            className="relative rounded-3xl p-[2px] shadow-2xl shadow-primary/20"
            style={{
              background: "linear-gradient(135deg, hsl(var(--primary)), hsl(250 80% 70%), hsl(var(--primary)))",
            }}
          >
            {/* Ambient glow pulse */}
            <motion.div
              className="absolute inset-0 rounded-3xl"
              animate={{
                boxShadow: [
                  "0 0 20px 2px hsl(var(--primary) / 0.2)",
                  "0 0 40px 8px hsl(var(--primary) / 0.35)",
                  "0 0 20px 2px hsl(var(--primary) / 0.2)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="relative rounded-[22px] bg-card p-7 flex flex-col gap-6">
              {/* Most Popular badge */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <motion.span
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.4 }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-white shadow-md shadow-primary/30"
                >
                  <Star className="size-3" /> Most Popular
                </motion.span>
              </div>

              <div className="mt-3">
                <div className="grid size-10 place-items-center rounded-xl bg-primary/10 border border-primary/20 mb-4">
                  <Zap className="size-5 text-primary" />
                </div>
                <h2 className="text-xl font-extrabold">Pro</h2>
                <p className="text-xs text-muted-foreground mt-1 font-semibold">For actively hiring teams.</p>
              </div>

              <div className="flex items-end gap-1">
                <span className="text-4xl font-extrabold tracking-tight text-primary">
                  ₹{displayProPrice.toLocaleString("en-IN")}
                </span>
                <span className="text-sm text-muted-foreground font-semibold mb-1">/month</span>
              </div>
              {isAnnual && (
                <p className="text-[11px] text-emerald-500 font-bold -mt-4">
                  Billed annually · Save ₹{((MONTHLY_PRICES.pro - ANNUAL_PRICES.pro) * 12).toLocaleString("en-IN")}/yr
                </p>
              )}

              <ul className="space-y-2.5 text-xs font-semibold">
                {[
                  "Unlimited listings",
                  "50 AI screening credits/month",
                  "Priority listing placement",
                  "Advanced applicant filters",
                  "CSV export",
                  "Live chat support",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-foreground">
                    <Check className="size-4 text-primary shrink-0" /> {f}
                  </li>
                ))}
              </ul>

              <MagneticButton className="w-full mt-auto">
                <Link
                  to="/signup"
                  className="block w-full rounded-xl bg-primary py-3 text-center text-sm font-bold text-white shadow-md shadow-primary/25 hover:opacity-95 transition-opacity"
                >
                  Start Pro trial — 14 days free
                </Link>
              </MagneticButton>
            </div>
          </motion.div>

          {/* Enterprise Plan */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="rounded-3xl border border-border bg-card p-7 flex flex-col gap-6 shadow-sm"
          >
            <div>
              <div className="grid size-10 place-items-center rounded-xl bg-secondary border border-border mb-4">
                <Building2 className="size-5 text-muted-foreground" />
              </div>
              <h2 className="text-xl font-extrabold">Enterprise</h2>
              <p className="text-xs text-muted-foreground mt-1 font-semibold">For large orgs &amp; campus hiring.</p>
            </div>

            <div className="flex items-end gap-1">
              <span className="text-4xl font-extrabold tracking-tight">Custom</span>
            </div>

            <ul className="space-y-2.5 text-xs font-semibold">
              {[
                "Everything in Pro",
                "Unlimited AI screening",
                "Dedicated account manager",
                "College / T&P bulk accounts",
                "Custom branding",
                "SLA guarantee",
              ].map((f) => (
                <li key={f} className="flex items-center gap-2 text-muted-foreground">
                  <Check className="size-4 text-emerald-500 shrink-0" /> {f}
                </li>
              ))}
            </ul>

            <MagneticButton className="w-full mt-auto">
              <Link
                to="/signup"
                className="block w-full rounded-xl border border-border bg-secondary/50 py-2.5 text-center text-sm font-bold text-foreground hover:bg-secondary transition-colors"
              >
                Contact sales
              </Link>
            </MagneticButton>
          </motion.div>
        </div>
      </section>

      {/* ── Feature Comparison Table ── */}
      <section className="mx-auto max-w-5xl px-6 pb-24">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-extrabold tracking-tight text-center mb-8"
        >
          Compare all features
        </motion.h2>

        <div className="overflow-x-auto rounded-2xl">
          <div className="rounded-2xl border border-border overflow-hidden" style={{ minWidth: 560 }}>
            <table className="w-full border-collapse">
              {/* Sticky header */}
              <thead className="sticky top-16 z-10 bg-card border-b border-border">
                <tr>
                  <th className="py-4 px-4 text-xs font-bold text-left text-muted-foreground uppercase tracking-wider w-[40%]">Feature</th>
                  <th className="py-4 px-4 text-xs font-bold text-center text-muted-foreground uppercase tracking-wider w-[20%]">Free</th>
                  <th className="py-4 px-4 text-xs font-bold text-center uppercase tracking-wider w-[20%] bg-primary/5">
                    <span className="text-primary">Pro</span>
                  </th>
                  <th className="py-4 px-4 text-xs font-bold text-center text-muted-foreground uppercase tracking-wider w-[20%]">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {FEATURES.map((row, i) => (
                  <TableRow key={row.label} row={row} index={i} alternate={i % 2 === 0} />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="mx-auto max-w-2xl px-6 pb-24">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-extrabold tracking-tight text-center mb-8"
        >
          Frequently asked questions
        </motion.h2>

        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <FAQItem key={faq.q} q={faq.q} a={faq.a} index={i} />
          ))}
        </div>
      </section>

      {/* ── Bottom CTA Banner ── */}
      <div ref={ctaRef} className="px-6 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={ctaInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl"
          style={{
            background:
              "linear-gradient(135deg, hsl(var(--primary) / 0.12), hsl(250 80% 60% / 0.08), hsl(var(--primary) / 0.12))",
          }}
        >
          {/* Decorative blobs */}
          <div className="pointer-events-none absolute -left-20 -top-20 size-72 rounded-full bg-primary/10 blur-3xl" />
          <div className="pointer-events-none absolute -right-20 -bottom-20 size-72 rounded-full bg-primary/10 blur-3xl" />

          <div className="relative border border-primary/15 rounded-3xl px-8 py-16 text-center space-y-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-primary">
              <Zap className="size-3" /> No credit card required
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              Ready to hire smarter?
            </h2>
            <p className="text-muted-foreground font-medium max-w-md mx-auto">
              Post your first job free — no credit card required. Add AI screening when you're ready.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <MagneticButton>
                <Link
                  to="/post-job"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white shadow-lg shadow-primary/25 hover:opacity-95 transition-opacity"
                >
                  Get started free <ArrowRight className="size-4" />
                </Link>
              </MagneticButton>
              <Link
                to="/employer"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-sm font-bold text-foreground hover:bg-secondary/40 transition-colors"
              >
                Talk to sales
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
