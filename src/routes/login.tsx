import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Nav } from "@/components/site/Nav";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Log in — InternHub" }, { name: "description", content: "Log in to InternHub." }] }),
  component: Login,
});

function Login() {
  const [role, setRole] = useState<"student" | "employer">("student");
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <div className="mx-auto grid max-w-md px-6 py-16">
        <div className="rounded-3xl border border-border bg-card p-8 shadow-card">
          <h1 className="text-2xl font-extrabold tracking-tight">Welcome back</h1>
          <p className="mt-1 text-sm text-muted-foreground">Log in to track applications and interviews.</p>

          <div className="mt-6 grid grid-cols-2 gap-1 rounded-xl bg-secondary p-1">
            {(["student", "employer"] as const).map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`rounded-lg py-2 text-sm font-semibold capitalize ${role === r ? "bg-card shadow-sm" : "text-muted-foreground"}`}
              >
                {r}
              </button>
            ))}
          </div>

          <form className="mt-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
            <Field label="Email" type="email" placeholder="you@college.edu" />
            <Field label="Password" type="password" placeholder="••••••••" />
            <button className="w-full rounded-xl bg-primary py-2.5 text-sm font-semibold text-primary-foreground shadow-md transition-transform hover:-translate-y-px">
              Log in as {role}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            New here?{" "}
            <Link to="/signup" className="font-semibold text-primary hover:underline">Create an account</Link>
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
