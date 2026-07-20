import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Nav } from "@/components/site/Nav";

export const Route = createFileRoute("/signup")({
  head: () => ({ meta: [{ title: "Sign up — InternHub" }, { name: "description", content: "Create your InternHub account." }] }),
  component: Signup,
});

function Signup() {
  const [role, setRole] = useState<"student" | "employer">("student");
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <div className="mx-auto grid max-w-md px-6 py-16">
        <div className="rounded-3xl border border-border bg-card p-8 shadow-card">
          <h1 className="text-2xl font-extrabold tracking-tight">Create your account</h1>
          <p className="mt-1 text-sm text-muted-foreground">Free forever for students. 14-day trial for employers.</p>

          <div className="mt-6 grid grid-cols-2 gap-1 rounded-xl bg-secondary p-1">
            {(["student", "employer"] as const).map((r) => (
              <button key={r} onClick={() => setRole(r)} className={`rounded-lg py-2 text-sm font-semibold capitalize ${role === r ? "bg-card shadow-sm" : "text-muted-foreground"}`}>
                {r}
              </button>
            ))}
          </div>

          <form className="mt-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
            <Field label={role === "student" ? "Full name" : "Company name"} placeholder={role === "student" ? "Aarav Mehta" : "Razorpay"} />
            <Field label="Email" type="email" placeholder={role === "student" ? "you@college.edu" : "you@company.com"} />
            <Field label="Password" type="password" placeholder="At least 8 characters" />
            <button className="w-full rounded-xl bg-primary py-2.5 text-sm font-semibold text-primary-foreground shadow-md transition-transform hover:-translate-y-px">
              Create {role} account
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-primary hover:underline">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted-foreground">{label}</span>
      <input {...props} className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none ring-primary/20 focus:border-primary focus:ring-2" />
    </label>
  );
}
