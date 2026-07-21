import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Eye,
  EyeOff,
  Sparkles,
  GraduationCap,
  Building2,
  ArrowRight,
  Chrome,
  Linkedin,
} from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Log in — SkillSparkHub" },
      { name: "description", content: "Log in to SkillSparkHub to track applications, practice AI interviews, and accelerate your career." },
    ],
  }),
  component: LoginPage,
});

// ── Shared input component ────────────────────────────────────────────────────
function Field({
  label,
  error,
  suffix,
  ...props
}: {
  label: string;
  error?: string;
  suffix?: React.ReactNode;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted-foreground block mb-1.5">
        {label}
      </label>
      <div className="relative">
        <input
          {...props}
          className={`w-full rounded-xl border bg-secondary/30 px-4 py-2.5 text-sm outline-none transition-all
            focus:ring-2 focus:ring-primary/20 ${error ? "border-red-400 focus:border-red-400" : "border-border focus:border-primary/50"}
            ${suffix ? "pr-11" : ""}`}
        />
        {suffix && <div className="absolute right-3 top-1/2 -translate-y-1/2">{suffix}</div>}
      </div>
      {error && (
        <motion.p
          initial={{ opacity: 0, x: -4 }}
          animate={{ opacity: 1, x: 0 }}
          className="mt-1 text-xs font-semibold text-red-500"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}

// ── Branded Left Panel ────────────────────────────────────────────────────────
function BrandPanel() {
  return (
    <div className="relative hidden lg:flex flex-col justify-between h-full p-12 overflow-hidden bg-[oklch(0.13_0.04_260)]">
      {/* Animated blobs */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 -left-24 size-96 rounded-full bg-primary/20 blur-[80px]"
        />
        <motion.div
          animate={{ x: [0, -25, 0], y: [0, 30, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute -bottom-32 -right-20 size-80 rounded-full bg-violet-500/15 blur-[70px]"
        />
        <motion.div
          animate={{ x: [0, 20, 0], y: [0, 15, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 6 }}
          className="absolute top-1/2 left-1/3 size-64 rounded-full bg-blue-500/10 blur-[60px]"
        />
      </div>

      {/* Logo */}
      <div className="relative z-10">
        <div className="flex items-center gap-2.5">
          <div className="grid size-9 place-items-center rounded-xl bg-primary shadow-lg shadow-primary/40">
            <Sparkles className="size-5 text-white" />
          </div>
          <span className="text-lg font-extrabold text-white tracking-tight">SkillSparkHub</span>
        </div>
      </div>

      {/* Middle quote */}
      <div className="relative z-10 space-y-6">
        <h2 className="text-3xl font-extrabold text-white leading-tight">
          Your next opportunity<br />starts here.
        </h2>
        <p className="text-sm text-white/60 leading-relaxed max-w-xs">
          AI-powered screening, real-time application tracking, and personalised career coaching — all in one place.
        </p>

        {/* Testimonial card */}
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-5 max-w-xs">
          <p className="text-xs text-white/70 italic leading-relaxed">
            "I went from 0 responses to 3 shortlists in 2 weeks after using the AI practice interviews."
          </p>
          <div className="mt-3 flex items-center gap-2">
            <div className="grid size-7 place-items-center rounded-full bg-primary/30 text-[10px] font-bold text-white">RM</div>
            <div>
              <p className="text-xs font-bold text-white">Rohan Mehta</p>
              <p className="text-[10px] text-white/50">Software Intern · Razorpay</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="relative z-10 flex gap-8">
        {[["2,491+", "Verified listings"], ["142k+", "Students placed"], ["94%", "AI match accuracy"]].map(([val, label]) => (
          <div key={label}>
            <p className="font-mono text-xl font-black text-white">{val}</p>
            <p className="text-[10px] text-white/50 mt-0.5">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── OAuth Button ──────────────────────────────────────────────────────────────
function OAuthButton({ provider, onClick }: { provider: "Google" | "LinkedIn"; onClick: () => void }) {
  const isGoogle = provider === "Google";
  return (
    <motion.button
      whileHover={{ y: -2, boxShadow: "0 8px 24px -8px rgba(0,0,0,0.15)" }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      type="button"
      className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-border bg-card py-2.5 text-xs font-bold text-foreground transition-colors hover:bg-secondary/60 cursor-pointer"
    >
      {isGoogle ? (
        <svg className="size-4" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
        </svg>
      ) : (
        <Linkedin className="size-4 text-[#0A66C2]" />
      )}
      Continue with {provider}
    </motion.button>
  );
}

// ── Main Login Page ───────────────────────────────────────────────────────────
function LoginPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState<"student" | "employer">("student");
  const [showPw, setShowPw] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const shakeRef = useRef(false);

  const validate = () => {
    const e: typeof errors = {};
    if (!email.includes("@")) e.email = "Enter a valid email address";
    if (password.length < 8) e.password = "Password must be at least 8 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) {
      // shake effect via re-animation
      shakeRef.current = true;
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSubmitting(false);
    toast.success(`Welcome back! Redirecting to your ${role} dashboard…`);
    setTimeout(() => navigate({ to: role === "student" ? "/dashboard" : "/employer" }), 800);
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Branded Panel */}
      <div className="lg:w-[52%]">
        <BrandPanel />
      </div>

      {/* Right Form Panel */}
      <div className="flex flex-1 flex-col justify-center px-6 py-12 lg:px-16">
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

          <h1 className="text-2xl font-extrabold tracking-tight">Welcome back</h1>
          <p className="mt-1 text-sm text-muted-foreground">Sign in to your account to continue.</p>

          {/* Role Tab Switcher */}
          <div className="relative mt-6 grid grid-cols-2 gap-1 rounded-xl bg-secondary p-1">
            <motion.div
              layout
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className={`absolute inset-y-1 w-[calc(50%-2px)] rounded-lg bg-card shadow-sm ${role === "employer" ? "left-[calc(50%+1px)]" : "left-1"}`}
            />
            {(["student", "employer"] as const).map((r) => (
              <button
                key={r}
                onClick={() => { setRole(r); setErrors({}); }}
                className={`relative z-10 flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-bold capitalize transition-colors cursor-pointer ${role === r ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {r === "student" ? <GraduationCap className="size-3.5" /> : <Building2 className="size-3.5" />}
                {r}
              </button>
            ))}
          </div>

          {/* OAuth shortcuts */}
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            <OAuthButton provider="Google" onClick={() => toast.info("Google OAuth — coming soon!")} />
            <OAuthButton provider="LinkedIn" onClick={() => toast.info("LinkedIn OAuth — coming soon!")} />
          </div>

          {/* Divider */}
          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground font-semibold">or continue with email</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          {/* Form */}
          <AnimatePresence mode="wait">
            <motion.form
              key={role}
              initial={{ opacity: 0, x: role === "student" ? -12 : 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
                <Field
                  label={role === "student" ? "College email" : "Work email"}
                  type="email"
                  placeholder={role === "student" ? "you@college.edu" : "you@company.com"}
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: undefined })); }}
                  error={errors.email}
                  autoComplete="email"
                />
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <Field
                  label="Password"
                  type={showPw ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setErrors((p) => ({ ...p, password: undefined })); }}
                  error={errors.password}
                  autoComplete="current-password"
                  suffix={
                    <button type="button" onClick={() => setShowPw(!showPw)} className="text-muted-foreground hover:text-foreground cursor-pointer transition-colors">
                      {showPw ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  }
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="flex items-center justify-between"
              >
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="accent-primary rounded cursor-pointer"
                  />
                  <span className="text-xs font-semibold text-muted-foreground">Remember me</span>
                </label>
                <Link to="/forgot-password" className="text-xs font-bold text-primary hover:underline">
                  Forgot password?
                </Link>
              </motion.div>

              <motion.button
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.99 }}
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground shadow-md shadow-primary/25 hover:opacity-95 disabled:opacity-60 cursor-pointer transition-all"
              >
                {submitting ? (
                  <>
                    <motion.span animate={{ rotate: 360 }} transition={{ duration: 0.7, repeat: Infinity, ease: "linear" }} className="size-4 rounded-full border-2 border-white/40 border-t-white" />
                    Signing in…
                  </>
                ) : (
                  <>Log in as {role} <ArrowRight className="size-4" /></>
                )}
              </motion.button>
            </motion.form>
          </AnimatePresence>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            New to SkillSparkHub?{" "}
            <Link to="/signup" className="font-bold text-primary hover:underline">
              Create a free account
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
