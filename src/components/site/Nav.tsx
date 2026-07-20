import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";

export function Nav() {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="grid size-8 place-items-center rounded-lg bg-primary font-mono text-sm font-bold text-primary-foreground">
            iH
          </div>
          <span className="text-lg font-bold tracking-tight">InternHub</span>
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          <Link to="/internships" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary" activeProps={{ className: "text-primary" }}>
            Find Internships
          </Link>
          <Link to="/practice" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary" activeProps={{ className: "text-primary" }}>
            Practice Interviews
          </Link>
          <Link to="/employer" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary" activeProps={{ className: "text-primary" }}>
            For Employers
          </Link>
          <Link to="/dashboard" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary" activeProps={{ className: "text-primary" }}>
            Dashboard
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/login" className="hidden rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground sm:inline-block">
            Log in
          </Link>
          <Link
            to="/signup"
            className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-sm ring-1 ring-primary/20 transition-all hover:-translate-y-px hover:shadow-md active:translate-y-0"
          >
            Sign up
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
