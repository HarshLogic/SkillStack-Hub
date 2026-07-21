import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Sparkles, Github, Twitter, Linkedin, Mail } from "lucide-react";
import { toast } from "sonner";
import { MagneticButton } from "@/components/site/MagneticButton";

export function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    toast.success("🎉 Subscribed!", {
      description: "You will now receive weekly internship alerts in your inbox.",
      duration: 4000,
    });
    setEmail("");
  };

  return (
    <footer className="border-t border-border/40 bg-card/60 py-16 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.5fr] border-b border-border/40 pb-12">
          {/* Logo & Brand Info */}
          <div className="max-w-sm flex flex-col items-start justify-between">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="grid size-9 place-items-center rounded-full bg-gradient-to-tr from-violet-600 via-indigo-600 to-fuchsia-500 font-mono text-xs font-bold text-white shadow-md shadow-indigo-500/20">
                  <Sparkles className="size-4.5 text-white" />
                </div>
                <span className="text-xl font-extrabold tracking-tight">
                  SkillSpark<span className="text-primary font-bold">Hub</span>
                </span>
              </div>
              <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">
                Skill-first career preparation and placement marketplace for India's most ambitious tech talent and startups.
              </p>
            </div>
            {/* Social Links with Hover Transition */}
            <div className="mt-6 flex gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="group p-2 rounded-xl bg-secondary/50 border border-border/60 text-muted-foreground hover:text-foreground hover:bg-[#24292e]/10 dark:hover:bg-[#24292e]/30 transition-all duration-300"
                aria-label="GitHub"
              >
                <Github className="size-4.5 group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="group p-2 rounded-xl bg-secondary/50 border border-border/60 text-muted-foreground hover:text-[#1da1f2] hover:bg-[#1da1f2]/10 transition-all duration-300"
                aria-label="Twitter"
              >
                <Twitter className="size-4.5 group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="group p-2 rounded-xl bg-secondary/50 border border-border/60 text-muted-foreground hover:text-[#0077b5] hover:bg-[#0077b5]/10 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="size-4.5 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* Product links */}
          <FooterCol 
            title="Product" 
            links={[
              ["Browse Internships", "/internships"], 
              ["Explore Courses", "/courses"], 
              ["Practice Interviews", "/practice"], 
              ["Skill scorecards", "/dashboard"]
            ]} 
          />

          {/* For Students links */}
          <FooterCol 
            title="For Students" 
            links={[
              ["Student Dashboard", "/dashboard"], 
              ["AI Mock Interviewer", "/practice"], 
              ["Certification Paths", "/courses"], 
              ["Resume Feedback", "/"]
            ]} 
          />

          {/* For Employers links */}
          <FooterCol 
            title="For Employers" 
            links={[
              ["Post a job", "/employer"], 
              ["Pricing plans", "/employer"], 
              ["Shortlist screening", "/employer"],
              ["Partner companies", "/"]
            ]} 
          />

          {/* Newsletter subscription form */}
          <div className="flex flex-col gap-4">
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-widest text-foreground">
              Get internship alerts
            </h4>
            <p className="text-[13px] text-muted-foreground leading-snug">
              Weekly handpicked tech opportunities in India sent straight to your inbox.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-[10px] border border-border bg-background px-3.5 py-2.5 pl-9 text-[13px] outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
                />
                <Mail className="absolute left-3 top-3.5 size-4 text-muted-foreground" />
              </div>
              <MagneticButton strength={0.15}>
                <button
                  type="submit"
                  className="w-full rounded-[10px] bg-primary py-2.5 text-center text-[13px] font-bold text-primary-foreground transition-all hover:opacity-95 shadow-md shadow-primary/10 cursor-pointer"
                >
                  Subscribe
                </button>
              </MagneticButton>
            </form>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-muted-foreground">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 justify-center sm:justify-start">
            <span>© 2026 SkillSpark Hub Platform</span>
            <Link to="/" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link to="/" className="hover:text-foreground transition-colors">Terms of Service</Link>
          </div>
          <p className="flex items-center gap-1 shrink-0">
            Made with ❤️ in India
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div className="flex flex-col gap-3">
      <h4 className="font-mono text-[11px] font-bold uppercase tracking-widest text-foreground">{title}</h4>
      {links.map(([label, href]) => (
        <Link key={label} to={href} className="text-[13px] text-muted-foreground transition-colors hover:text-primary">
          {label}
        </Link>
      ))}
    </div>
  );
}
