import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Sparkles, Github, Twitter, Linkedin, Mail, Phone, User, MapPin } from "lucide-react";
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
    <footer id="footer" className="border-t border-border/40 bg-card/60 py-16 transition-colors duration-300">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr_1.4fr] border-b border-border/40 pb-12">
          {/* Logo & Brand Info */}
          <div className="max-w-sm flex flex-col items-start justify-between">
            <div>
              <div className="flex items-center gap-2.5">
                <img src="/sankalp-logo.png" alt="SANKALP" className="h-10 w-10 object-contain" />
                <div>
                  <span className="text-xl font-extrabold tracking-tight text-primary">
                    SANKALP
                  </span>
                  <p className="text-[10px] text-muted-foreground leading-tight">Training & Entrepreneurship Projects Pvt. Ltd.</p>
                </div>
              </div>
              <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">
                <em>'Give Wings to Dreams'</em> — Skill-first career preparation and placement for India's most ambitious tech talent and startups.
              </p>
            </div>
            {/* Social Links with Hover Transition */}
            <div className="mt-6 flex gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="group p-2 rounded-xl bg-secondary/50 border border-border/60 text-muted-foreground hover:text-foreground hover:bg-[#24292e]/10 dark:hover:bg-[#24292e]/30 transition-all duration-300"
                aria-label="GitHub"
              >
                <Github className="size-4 group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="group p-2 rounded-xl bg-secondary/50 border border-border/60 text-muted-foreground hover:text-[#1da1f2] hover:bg-[#1da1f2]/10 transition-all duration-300"
                aria-label="Twitter"
              >
                <Twitter className="size-4 group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="group p-2 rounded-xl bg-secondary/50 border border-border/60 text-muted-foreground hover:text-[#0077b5] hover:bg-[#0077b5]/10 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="size-4 group-hover:scale-110 transition-transform" />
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

          {/* Contact Details Column */}
          <div className="flex flex-col gap-3">
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-widest text-foreground">
              Contact Us
            </h4>
            <div className="flex flex-col gap-2.5 text-[13px] text-muted-foreground mt-1">
              <div className="flex items-center gap-2 font-semibold text-foreground">
                <User className="size-3.5 text-primary shrink-0" />
                <span>Sankalp</span>
              </div>
              <a 
                href="mailto:skillprojects.bharat@gmail.com" 
                className="flex items-center gap-2 hover:text-primary transition-colors break-all"
              >
                <Mail className="size-3.5 text-primary shrink-0" />
                <span>skillprojects.bharat@gmail.com</span>
              </a>
              <a 
                href="tel:+918219160633" 
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Phone className="size-3.5 text-primary shrink-0" />
                <span>+91 821 916 0633</span>
              </a>
              <div className="flex flex-col gap-1 mt-1">
                <p className="flex items-start gap-1.5">
                  <MapPin className="size-3.5 text-primary shrink-0 mt-0.5" />
                  <span className="leading-snug">
                    KALA AMB • Gurugram • Jamshedpur • Bengaluru • Pune
                  </span>
                </p>
              </div>
            </div>
          </div>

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
            <span>© 2026 SANKALP Training and Entrepreneurship Projects Pvt. Ltd.</span>
            <span className="text-foreground/90 font-medium">Created by <span className="font-bold text-primary">Sankalp</span></span>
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


