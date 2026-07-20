import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-16">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <div className="flex items-center gap-2">
            <div className="grid size-8 place-items-center rounded-lg bg-primary font-mono text-sm font-bold text-primary-foreground">iH</div>
            <span className="text-lg font-bold tracking-tight">InternHub</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Skill-first hiring for India's most ambitious students and startups — powered by advisory AI screening.
          </p>
        </div>
        <FooterCol title="Students" links={[["Browse internships", "/internships"], ["Practice interviews", "/practice"], ["My dashboard", "/dashboard"]]} />
        <FooterCol title="Employers" links={[["Post a job", "/employer"], ["Employer dashboard", "/employer"], ["Pricing", "/employer"]]} />
        <FooterCol title="Company" links={[["About", "/"], ["Privacy", "/"], ["Terms", "/"]]} />
      </div>
      <div className="mx-auto mt-14 flex max-w-7xl items-center justify-between border-t border-border px-6 pt-6">
        <p className="font-mono text-[11px] text-muted-foreground">© 2026 InternHub Platform</p>
        <p className="font-mono text-[11px] text-muted-foreground">Made in India</p>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div className="flex flex-col gap-3">
      <h4 className="font-mono text-[11px] font-bold uppercase tracking-widest text-foreground">{title}</h4>
      {links.map(([label, href]) => (
        <Link key={label} to={href} className="text-sm text-muted-foreground transition-colors hover:text-primary">
          {label}
        </Link>
      ))}
    </div>
  );
}
