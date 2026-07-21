import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, ArrowLeft, CheckCircle2, Sparkles } from "lucide-react";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [
      { title: "Forgot Password — SkillSparkHub" },
      { name: "description", content: "Reset your SkillSparkHub account password." },
    ],
  }),
  component: ForgotPasswordPage,
});

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitting(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col justify-between">
      {/* Decorative top header / logo */}
      <div className="mx-auto max-w-7xl w-full px-6 py-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="grid size-9 place-items-center rounded-xl bg-primary shadow-lg shadow-primary/20">
            <Sparkles className="size-5 text-white" />
          </div>
          <span className="text-lg font-extrabold text-foreground tracking-tight">SkillSparkHub</span>
        </Link>
        <Link to="/login" className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="size-3.5" /> Back to Login
        </Link>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-md"
        >
          <div className="rounded-3xl border border-border bg-card p-8 shadow-elevated">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div
                  key="request-form"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                >
                  <h1 className="text-2xl font-extrabold tracking-tight">Forgot password?</h1>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Enter your email address and we'll send you a link to reset your password.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div>
                      <label className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted-foreground block mb-1.5">
                        Email Address
                      </label>
                      <div className="relative">
                        <input
                          type="email"
                          required
                          placeholder="you@example.com"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            setError("");
                          }}
                          className={`w-full rounded-xl border bg-secondary/30 px-4 py-2.5 text-sm outline-none transition-all focus:ring-2 focus:ring-primary/20 ${
                            error ? "border-red-400 focus:border-red-400" : "border-border focus:border-primary/50"
                          }`}
                        />
                      </div>
                      {error && (
                        <p className="mt-1 text-xs font-semibold text-red-500">
                          {error}
                        </p>
                      )}
                    </div>

                    <motion.button
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.99 }}
                      disabled={submitting}
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground shadow-md shadow-primary/25 disabled:opacity-60 cursor-pointer transition-all"
                    >
                      {submitting ? (
                        <>
                          <motion.span
                            animate={{ rotate: 360 }}
                            transition={{ duration: 0.7, repeat: Infinity, ease: "linear" }}
                            className="size-4 rounded-full border-2 border-white/40 border-t-white"
                          />
                          Sending reset link…
                        </>
                      ) : (
                        "Send reset link"
                      )}
                    </motion.button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success-message"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                  className="text-center py-4"
                >
                  <div className="mx-auto grid size-16 place-items-center rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 mb-5">
                    <CheckCircle2 className="size-8" />
                  </div>

                  <h2 className="text-2xl font-extrabold tracking-tight">Check your inbox</h2>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    We've sent a password reset link to <span className="font-semibold text-foreground">{email}</span>.
                  </p>

                  <div className="mt-6 rounded-xl bg-secondary/30 p-4 border border-border/50 text-xs text-muted-foreground text-left space-y-1">
                    <p className="font-bold text-foreground">Next steps:</p>
                    <p>1. Open the email message from SkillSparkHub.</p>
                    <p>2. Click the link in the message to set a new password.</p>
                    <p className="text-[11px] mt-1 pt-1 border-t border-border/50">
                      Didn't get the email? Check your spam folder or try again in a few minutes.
                    </p>
                  </div>

                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-xs font-bold text-primary hover:underline cursor-pointer"
                  >
                    Try another email address
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      <div className="py-6 text-center text-xs text-muted-foreground">
        © 2026 SkillSparkHub. All rights reserved.
      </div>
    </div>
  );
}
