import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  Building2,
  Eye,
  EyeOff,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Linkedin,
  Check,
} from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Sign up — SkillSparkHub" },
      { name: "description", content: "Create your SkillSparkHub account and start your internship journey today." },
    ],
  }),
  component: SignupPage,
});

// ── Shared Field ──────────────────────────────────────────────────────────────
function Field({
  label, error, suffix, ...props
}: { label: string; error?: string; suffix?: React.ReactNode } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted-foreground block mb-1.5">{label}</label>
      <div className="relative">
        <input
          {...props}
          className={`w-full rounded-xl border bg-secondary/30 px-4 py-2.5 text-sm outline-none transition-all
            focus:ring-2 focus:ring-primary/20 ${error ? "border-red-400" : "border-border focus:border-primary/50"}
            ${suffix ? "pr-11" : ""}`}
        />
        {suffix && <div className="absolute right-3 top-1/2 -translate-y-1/2">{suffix}</div>}
      </div>
      {error && <motion.p initial={{ opacity: 0, x: -4 }} animate={{ opacity: 1, x: 0 }} className="mt-1 text-xs font-semibold text-red-500">{error}</motion.p>}
    </div>
  );
}

function SelectField({ label, children, ...props }: { label: string } & React.SelectHTMLAttributes<HTMLSelectElement> & { children: React.ReactNode }) {
  return (
    <div>
      <label className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted-foreground block mb-1.5">{label}</label>
      <select {...props} className="w-full rounded-xl border border-border bg-secondary/30 px-4 py-2.5 text-sm outline-none appearance-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 cursor-pointer">
        {children}
      </select>
    </div>
  );
}

// ── Branded Left Panel ────────────────────────────────────────────────────────
function BrandPanel() {
  return (
    <div className="relative hidden lg:flex flex-col justify-between h-full p-12 overflow-hidden bg-[oklch(0.13_0.04_260)]">
      <div className="pointer-events-none absolute inset-0">
        <motion.div animate={{ x: [0, 40, 0], y: [0, -30, 0] }} transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }} className="absolute -top-24 -right-16 size-96 rounded-full bg-violet-500/20 blur-[80px]" />
        <motion.div animate={{ x: [0, -30, 0], y: [0, 25, 0] }} transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 4 }} className="absolute -bottom-24 -left-16 size-80 rounded-full bg-primary/20 blur-[70px]" />
        <motion.div animate={{ x: [0, 15, 0], y: [0, -15, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 7 }} className="absolute top-1/3 right-1/3 size-56 rounded-full bg-blue-500/10 blur-[60px]" />
      </div>

      <div className="relative z-10 flex items-center gap-2.5">
        <div className="grid size-9 place-items-center rounded-xl bg-primary shadow-lg shadow-primary/40">
          <Sparkles className="size-5 text-white" />
        </div>
        <span className="text-lg font-extrabold text-white">SkillSparkHub</span>
      </div>

      <div className="relative z-10 space-y-8">
        <h2 className="text-3xl font-extrabold text-white leading-tight">Join 142,000+ students landing dream internships.</h2>
        <div className="space-y-4">
          {[
            "AI-powered mock interviews with instant feedback",
            "Verified listings from 500+ top startups",
            "Smart profile matching to relevant roles",
          ].map((item) => (
            <div key={item} className="flex items-start gap-3">
              <div className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary/30">
                <Check className="size-3 text-white" />
              </div>
              <p className="text-sm text-white/70">{item}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-5">
        <p className="text-xs text-white/70 italic">"The AI interview coach felt like having a senior engineer in my corner. I got shortlisted at Swiggy after just 3 practice runs."</p>
        <div className="mt-3 flex items-center gap-2">
          <div className="grid size-7 place-items-center rounded-full bg-violet-500/40 text-[10px] font-bold text-white">PK</div>
          <div>
            <p className="text-xs font-bold text-white">Priya Kumar</p>
            <p className="text-[10px] text-white/50">Design Intern · Swiggy</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function OAuthButton({ provider, onClick }: { provider: "Google" | "LinkedIn"; onClick: () => void }) {
  const isGoogle = provider === "Google";
  return (
    <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} onClick={onClick} type="button"
      className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-border bg-card py-2.5 text-xs font-bold cursor-pointer hover:bg-secondary/60 transition-colors"
    >
      {isGoogle ? (
        <svg className="size-4" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
        </svg>
      ) : <Linkedin className="size-4 text-[#0A66C2]" />}
      Continue with {provider}
    </motion.button>
  );
}

// ── College autocomplete suggestions ─────────────────────────────────────────
const COLLEGES = ["IIT Bombay", "IIT Delhi", "IIT Madras", "IIT Kharagpur", "BITS Pilani", "NIT Trichy", "VIT Vellore", "IIIT Hyderabad", "DTU Delhi", "SRM Chennai", "Manipal University", "Pune University", "Anna University"];

// ── Onboarding Screen ─────────────────────────────────────────────────────────
function OnboardingScreen({ role, onDone }: { role: "student" | "employer"; onDone: () => void }) {
  const tasks = role === "student"
    ? ["Upload your resume PDF", "Add 3 technical skills", "Complete your first AI practice interview"]
    : ["Post your first internship listing", "Set up candidate pipeline stages", "Invite team members to review"];

  const [checked, setChecked] = useState<number[]>([]);

  const toggle = (i: number) => {
    setChecked((prev) => prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]);
  };

  const progress = Math.round((checked.length / tasks.length) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center justify-center min-h-screen bg-background px-6"
    >
      <div className="w-full max-w-md rounded-3xl border border-border bg-card p-8 shadow-elevated text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
          className="mx-auto grid size-16 place-items-center rounded-2xl bg-primary/10 border border-primary/20 text-primary"
        >
          <Sparkles className="size-8" />
        </motion.div>

        <h2 className="mt-5 text-2xl font-extrabold tracking-tight">You're in! 🎉</h2>
        <p className="mt-1.5 text-sm text-muted-foreground">Complete your profile — just 3 quick steps.</p>

        {/* Progress bar */}
        <div className="mt-6">
          <div className="flex justify-between text-xs font-bold mb-1.5">
            <span className="text-muted-foreground">Progress</span>
            <span className="text-primary">{progress}%</span>
          </div>
          <div className="h-2 rounded-full bg-secondary overflow-hidden">
            <motion.div
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="h-full rounded-full bg-primary"
            />
          </div>
        </div>

        {/* Checklist */}
        <div className="mt-6 space-y-3 text-left">
          {tasks.map((task, i) => {
            const done = checked.includes(i);
            return (
              <motion.button
                key={task}
                onClick={() => toggle(i)}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className={`w-full flex items-center gap-3 rounded-xl border p-3.5 text-sm font-semibold text-left transition-all cursor-pointer ${
                  done ? "border-primary/30 bg-primary/5 text-primary" : "border-border bg-secondary/20 hover:bg-secondary/40 text-foreground"
                }`}
              >
                <motion.div
                  animate={done ? { scale: [1, 1.3, 1] } : { scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className={`grid size-5 shrink-0 place-items-center rounded-full border-2 ${done ? "border-primary bg-primary" : "border-border"}`}
                >
                  {done && <Check className="size-3 text-white" />}
                </motion.div>
                <span className={done ? "line-through opacity-70" : ""}>{task}</span>
              </motion.button>
            );
          })}
        </div>

        <motion.button
          onClick={onDone}
          whileHover={{ y: -1 }}
          className="mt-7 w-full flex items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground shadow-md shadow-primary/20 cursor-pointer"
        >
          Go to Dashboard <ArrowRight className="size-4" />
        </motion.button>
        <p className="mt-3 text-xs text-muted-foreground">You can complete these anytime from your profile.</p>
      </div>
    </motion.div>
  );
}

// ── Main Signup Page ──────────────────────────────────────────────────────────
function SignupPage() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<"role" | "form" | "onboarding">("role");
  const [role, setRole] = useState<"student" | "employer" | null>(null);
  const [showPw, setShowPw] = useState(false);
  const [showCpw, setShowCpw] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [college, setCollege] = useState("");
  const [collegeSuggestions, setCollegeSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [degree, setDegree] = useState("");
  const [gradYear, setGradYear] = useState("");
  const [company, setCompany] = useState("");
  const [designation, setDesignation] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleCollegeInput = (v: string) => {
    setCollege(v);
    if (v.length > 1) {
      const matches = COLLEGES.filter((c) => c.toLowerCase().includes(v.toLowerCase()));
      setCollegeSuggestions(matches);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  const validateForm = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Name is required";
    if (!email.includes("@")) e.email = "Enter a valid email";
    if (role === "student" && !college) e.college = "College name is required";
    if (password.length < 8) e.password = "At least 8 characters";
    if (password !== confirmPw) e.confirmPw = "Passwords do not match";
    if (!terms) e.terms = "You must accept the terms";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validateForm()) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSubmitting(false);
    setPhase("onboarding");
  };

  const handleOnboardingDone = () => {
    navigate({ to: role === "employer" ? "/employer" : "/dashboard" });
  };

  if (phase === "onboarding") {
    return <OnboardingScreen role={role!} onDone={handleOnboardingDone} />;
  }

  return (
    <div className="min-h-screen bg-background flex">
      <div className="lg:w-[52%]"><BrandPanel /></div>

      <div className="flex flex-1 flex-col justify-center px-6 py-12 lg:px-16 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-md mx-auto"
        >
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="grid size-8 place-items-center rounded-lg bg-primary">
              <Sparkles className="size-4 text-white" />
            </div>
            <span className="font-extrabold tracking-tight">SkillSparkHub</span>
          </div>

          <AnimatePresence mode="wait">

            {/* ── STEP 1: Role Selector ── */}
            {phase === "role" && (
              <motion.div
                key="role-step"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h1 className="text-2xl font-extrabold tracking-tight">Create your account</h1>
                <p className="mt-1 text-sm text-muted-foreground">Free forever for students. 14-day free trial for employers.</p>

                <div className="mt-8 grid grid-cols-2 gap-4">
                  {([
                    { id: "student", label: "I'm a Student", sub: "Find internships, practice AI interviews, build your profile.", icon: GraduationCap },
                    { id: "employer", label: "I'm an Employer", sub: "Post listings, screen candidates with AI, shortlist talent fast.", icon: Building2 },
                  ] as const).map(({ id, label, sub, icon: Icon }) => {
                    const selected = role === id;
                    return (
                      <motion.button
                        key={id}
                        onClick={() => setRole(id)}
                        animate={{ scale: selected ? 1.02 : 1, opacity: role && !selected ? 0.6 : 1 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                        className={`rounded-2xl border p-5 text-left cursor-pointer transition-colors ${
                          selected ? "border-primary bg-primary/5 shadow-sm" : "border-border bg-card hover:border-primary/30 hover:bg-secondary/20"
                        }`}
                      >
                        <div className={`grid size-10 place-items-center rounded-xl border mb-3 ${selected ? "bg-primary border-primary/30 text-white" : "bg-secondary border-border text-muted-foreground"}`}>
                          <Icon className="size-5" />
                        </div>
                        <h3 className="text-sm font-extrabold text-foreground">{label}</h3>
                        <p className="mt-1 text-[11px] text-muted-foreground leading-relaxed">{sub}</p>
                      </motion.button>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {role && (
                    <motion.button
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      onClick={() => setPhase("form")}
                      className="mt-6 w-full flex items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground shadow-md shadow-primary/25 cursor-pointer hover:opacity-95"
                    >
                      Continue as {role} <ArrowRight className="size-4" />
                    </motion.button>
                  )}
                </AnimatePresence>

                <p className="mt-5 text-center text-xs text-muted-foreground">
                  Already have an account?{" "}
                  <Link to="/login" className="font-bold text-primary hover:underline">Log in</Link>
                </p>
              </motion.div>
            )}

            {/* ── STEP 2: Details Form ── */}
            {phase === "form" && (
              <motion.div
                key="form-step"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <button onClick={() => setPhase("role")} className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground hover:text-foreground cursor-pointer mb-5 transition-colors">
                  <ArrowLeft className="size-3.5" /> Back
                </button>

                <h1 className="text-2xl font-extrabold tracking-tight">
                  {role === "student" ? "Student Details" : "Company Details"}
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  {role === "student" ? "Tell us about yourself and your studies." : "Tell us about your company and role."}
                </p>

                {/* OAuth shortcuts */}
                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  <OAuthButton provider="Google" onClick={() => toast.info("Google OAuth — coming soon!")} />
                  <OAuthButton provider="LinkedIn" onClick={() => toast.info("LinkedIn OAuth — coming soon!")} />
                </div>
                <div className="my-4 flex items-center gap-3">
                  <div className="h-px flex-1 bg-border" />
                  <span className="text-xs text-muted-foreground font-semibold">or fill in details</span>
                  <div className="h-px flex-1 bg-border" />
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <Field label="Full name" placeholder={role === "student" ? "Aarav Mehta" : "Priya Sharma"} value={name} onChange={(e) => setName(e.target.value)} error={errors.name} />

                  <Field
                    label={role === "student" ? "College email" : "Work email"}
                    type="email"
                    placeholder={role === "student" ? "you@college.edu" : "you@company.com"}
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: undefined })); }}
                    error={errors.email}
                  />

                  {role === "student" ? (
                    <>
                      <div className="relative">
                        <Field
                          label="College / University"
                          placeholder="Start typing your college name…"
                          value={college}
                          onChange={(e) => handleCollegeInput(e.target.value)}
                          onFocus={() => college.length > 1 && setShowSuggestions(true)}
                          onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                          error={errors.college}
                        />
                        <AnimatePresence>
                          {showSuggestions && collegeSuggestions.length > 0 && (
                            <motion.div
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              className="absolute top-full left-0 right-0 z-20 mt-1 rounded-xl border border-border bg-card shadow-card overflow-hidden"
                            >
                              {collegeSuggestions.slice(0, 5).map((c) => (
                                <button
                                  key={c}
                                  type="button"
                                  onMouseDown={() => { setCollege(c); setShowSuggestions(false); }}
                                  className="w-full px-4 py-2.5 text-left text-xs font-semibold hover:bg-secondary transition-colors cursor-pointer"
                                >
                                  {c}
                                </button>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      <Field label="Course / Degree" placeholder="B.Tech Computer Science" value={degree} onChange={(e) => setDegree(e.target.value)} />

                      <SelectField label="Graduation Year" value={gradYear} onChange={(e) => setGradYear(e.target.value)}>
                        <option value="">Select year…</option>
                        {[2025, 2026, 2027, 2028, 2029].map((y) => (
                          <option key={y} value={y}>{y}</option>
                        ))}
                      </SelectField>
                    </>
                  ) : (
                    <>
                      <Field label="Company name" placeholder="Razorpay" value={company} onChange={(e) => setCompany(e.target.value)} />
                      <Field label="Your designation" placeholder="Head of Engineering" value={designation} onChange={(e) => setDesignation(e.target.value)} />
                    </>
                  )}

                  <Field
                    label="Password"
                    type={showPw ? "text" : "password"}
                    placeholder="At least 8 characters"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setErrors((p) => ({ ...p, password: undefined })); }}
                    error={errors.password}
                    suffix={
                      <button type="button" onClick={() => setShowPw(!showPw)} className="text-muted-foreground hover:text-foreground cursor-pointer">
                        {showPw ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                      </button>
                    }
                  />

                  <Field
                    label="Confirm password"
                    type={showCpw ? "text" : "password"}
                    placeholder="Re-enter your password"
                    value={confirmPw}
                    onChange={(e) => { setConfirmPw(e.target.value); setErrors((p) => ({ ...p, confirmPw: undefined })); }}
                    error={errors.confirmPw}
                    suffix={
                      <button type="button" onClick={() => setShowCpw(!showCpw)} className="text-muted-foreground hover:text-foreground cursor-pointer">
                        {showCpw ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                      </button>
                    }
                  />

                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={terms}
                      onChange={(e) => { setTerms(e.target.checked); setErrors((p) => ({ ...p, terms: undefined })); }}
                      className="mt-0.5 accent-primary cursor-pointer rounded"
                    />
                    <span className="text-xs text-muted-foreground leading-relaxed">
                      I agree to the{" "}
                      <span className="font-bold text-primary cursor-pointer hover:underline">Terms of Service</span>{" "}
                      and{" "}
                      <span className="font-bold text-primary cursor-pointer hover:underline">Privacy Policy</span>.
                    </span>
                  </label>
                  {errors.terms && <p className="text-xs font-semibold text-red-500">{errors.terms}</p>}

                  <motion.button
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.99 }}
                    disabled={submitting}
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground shadow-md shadow-primary/25 disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <motion.span animate={{ rotate: 360 }} transition={{ duration: 0.7, repeat: Infinity, ease: "linear" }} className="size-4 rounded-full border-2 border-white/40 border-t-white" />
                        Creating account…
                      </>
                    ) : (
                      <>Create {role} account <ArrowRight className="size-4" /></>
                    )}
                  </motion.button>
                </form>

                <p className="mt-5 text-center text-xs text-muted-foreground">
                  Already have an account?{" "}
                  <Link to="/login" className="font-bold text-primary hover:underline">Log in</Link>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
