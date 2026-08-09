import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Sparkles, Search, Menu, X, ChevronDown } from "lucide-react";
import { MagneticButton } from "@/components/site/MagneticButton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Nav() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const scrollToFooter = () => {
    const footerEl = document.getElementById("footer");
    if (footerEl) {
      footerEl.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");

    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    if (theme === "light") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setTheme("dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setTheme("light");
    }
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-border/80 bg-background/70 backdrop-blur-md shadow-sm"
          : "border-b border-border/40 bg-background/90 backdrop-blur-xl"
      }`}
    >
      <div className={`mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-6 md:px-8 gap-3 lg:gap-6 transition-all duration-300 ${scrolled ? "h-14" : "h-16"}`}>
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0 z-50">
          <img src="/sankalp-logo.png" alt="SANKALP" className="h-9 w-9 md:h-10 md:w-10 object-contain" />
          <span className="text-lg md:text-xl font-extrabold tracking-tight whitespace-nowrap text-primary">
            SANKALP
          </span>
        </Link>
        
        {/* Desktop Nav Links */}
        <div className="hidden items-center gap-3 lg:flex lg:gap-4 xl:gap-6 shrink-0">
          <DropdownMenu>
            <DropdownMenuTrigger className="group flex items-center gap-1 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground focus:outline-none cursor-pointer data-[state=open]:text-primary whitespace-nowrap">
              <span>About Us</span>
              <ChevronDown className="size-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-64 p-2 shadow-xl border-border/60 bg-popover/95 backdrop-blur-md">
              <DropdownMenuItem onClick={scrollToFooter} className="cursor-pointer py-2.5 px-3 text-sm font-semibold hover:text-primary">
                About us
              </DropdownMenuItem>
              <DropdownMenuItem onClick={scrollToFooter} className="cursor-pointer py-2.5 px-3 text-sm text-muted-foreground hover:text-foreground">
                Why SANKALP
              </DropdownMenuItem>
              <DropdownMenuItem onClick={scrollToFooter} className="cursor-pointer py-2.5 px-3 text-sm text-muted-foreground hover:text-foreground">
                Bridging the industry skill gap
              </DropdownMenuItem>
              <DropdownMenuItem onClick={scrollToFooter} className="cursor-pointer py-2.5 px-3 text-sm text-muted-foreground hover:text-foreground">
                What do you get?
              </DropdownMenuItem>
              <DropdownMenuItem onClick={scrollToFooter} className="cursor-pointer py-2.5 px-3 text-sm text-muted-foreground hover:text-foreground">
                Who is this for?
              </DropdownMenuItem>
              <DropdownMenuItem onClick={scrollToFooter} className="cursor-pointer py-2.5 px-3 text-sm text-muted-foreground hover:text-foreground">
                What can you learn?
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link 
            to="/internships" 
            className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground whitespace-nowrap" 
            activeProps={{ className: "text-primary!" }}
          >
            Find Internships
          </Link>
          <Link 
            to="/courses" 
            className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground whitespace-nowrap" 
            activeProps={{ className: "text-primary!" }}
          >
            Courses
          </Link>
          <Link 
            to="/practice" 
            className="relative inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground whitespace-nowrap" 
            activeProps={{ className: "text-primary!" }}
          >
            Practice Interviews
            <span className="inline-flex items-center rounded-full bg-primary px-1.5 py-0.5 text-[8px] font-extrabold uppercase tracking-wider text-primary-foreground leading-none shrink-0">
              NEW
            </span>
          </Link>
          <Link 
            to="/employer" 
            className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground whitespace-nowrap" 
            activeProps={{ className: "text-primary!" }}
          >
            For Employers
          </Link>
          <Link 
            to="/pricing" 
            className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground whitespace-nowrap" 
            activeProps={{ className: "text-primary!" }}
          >
            Pricing
          </Link>
          <Link 
            to="/dashboard" 
            className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground whitespace-nowrap" 
            activeProps={{ className: "text-primary!" }}
          >
            Dashboard
          </Link>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0 z-50">
          {/* Search Button - Icon-only on lg screens, expanded on xl screens */}
          <button
            onClick={() => {
              const event = new KeyboardEvent("keydown", { key: "k", ctrlKey: true, metaKey: true } as KeyboardEventInit);
              window.dispatchEvent(event);
            }}
            className="hidden items-center justify-center rounded-[10px] border border-border/60 bg-secondary/20 hover:bg-secondary hover:text-foreground lg:flex cursor-pointer transition-all h-10 w-10 xl:w-auto xl:px-3 xl:py-1.5 xl:gap-2 text-xs text-muted-foreground"
            title="Search (⌘K)"
          >
            <Search className="size-4 xl:size-3.5 text-muted-foreground" />
            <span className="font-semibold hidden xl:inline">Search...</span>
            <kbd className="pointer-events-none hidden xl:inline-flex h-4.5 select-none items-center gap-0.5 rounded border border-border bg-card px-1 font-mono text-[8px] font-bold text-muted-foreground leading-none shadow-sm">
              <span>⌘</span><span>K</span>
            </kbd>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="rounded-[10px] border border-border/80 bg-secondary/30 p-2.5 text-muted-foreground hover:text-foreground hover:bg-secondary transition-all cursor-pointer h-10 w-10 flex items-center justify-center shrink-0"
            aria-label="Toggle Theme"
          >
            {theme === "light" ? (
              <Moon className="size-4.5 transition-transform hover:rotate-12" />
            ) : (
              <Sun className="size-4.5 transition-transform hover:rotate-45" />
            )}
          </button>

          {/* Auth buttons - Desktop */}
          <Link 
            to="/login" 
            className="hidden lg:inline-block rounded-[10px] px-4 py-2 text-[15px] font-medium text-muted-foreground transition-all hover:bg-secondary hover:text-foreground whitespace-nowrap"
          >
            Log in
          </Link>
          <div className="hidden lg:block shrink-0">
            <MagneticButton>
              <Link
                to="/signup"
                className="rounded-[10px] bg-primary px-5 py-2.5 text-[15px] font-bold text-primary-foreground shadow-md shadow-primary/20 transition-all hover:-translate-y-px hover:shadow-lg active:translate-y-0 whitespace-nowrap"
              >
                Sign up
              </Link>
            </MagneticButton>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-[10px] border border-border/80 bg-secondary/30 p-2.5 text-muted-foreground hover:text-foreground lg:hidden cursor-pointer h-10 w-10 flex items-center justify-center shrink-0"
            aria-label="Toggle Mobile Menu"
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-border/40 bg-background/95 backdrop-blur-xl lg:hidden overflow-hidden"
          >
            <div className="flex flex-col gap-4 px-6 py-6 border-b border-border/20">
              {/* Mobile Search Input Button */}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setTimeout(() => {
                    const event = new KeyboardEvent("keydown", { key: "k", ctrlKey: true, metaKey: true } as KeyboardEventInit);
                    window.dispatchEvent(event);
                  }, 100);
                }}
                className="flex items-center gap-3 rounded-[10px] border border-border bg-secondary/30 px-4 py-3 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground cursor-pointer transition-all w-full text-left"
              >
                <Search className="size-4" />
                <span className="font-semibold flex-1">Search internships, courses...</span>
                <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-0.5 rounded border border-border bg-card px-1.5 font-mono text-[9px] font-bold text-muted-foreground leading-none shadow-sm">
                  <span>⌘</span><span>K</span>
                </kbd>
              </button>

              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  scrollToFooter();
                }}
                className="text-left text-base font-semibold text-muted-foreground py-1 transition-colors hover:text-foreground cursor-pointer"
              >
                About Us
              </button>
              <Link 
                to="/internships" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-muted-foreground py-1 transition-colors hover:text-foreground"
                activeProps={{ className: "text-primary!" }}
              >
                Find Internships
              </Link>
              <Link 
                to="/courses" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-muted-foreground py-1 transition-colors hover:text-foreground"
                activeProps={{ className: "text-primary!" }}
              >
                Courses
              </Link>
              <Link 
                to="/practice" 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 text-base font-semibold text-muted-foreground py-1 transition-colors hover:text-foreground"
                activeProps={{ className: "text-primary!" }}
              >
                Practice Interviews
                <span className="inline-flex items-center rounded-full bg-primary px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-primary-foreground leading-none">
                  NEW
                </span>
              </Link>
              <Link 
                to="/employer" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-muted-foreground py-1 transition-colors hover:text-foreground"
                activeProps={{ className: "text-primary!" }}
              >
                For Employers
              </Link>
              <Link 
                to="/dashboard" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-muted-foreground py-1 transition-colors hover:text-foreground"
                activeProps={{ className: "text-primary!" }}
              >
                Dashboard
              </Link>

              <div className="h-px bg-border/40 my-2" />

              {/* Mobile Auth Actions */}
              <div className="flex gap-4">
                <Link 
                  to="/login" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 rounded-[10px] border border-border text-center py-2.5 text-[15px] font-bold text-foreground transition-all hover:bg-secondary"
                >
                  Log in
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 rounded-[10px] bg-primary text-center py-2.5 text-[15px] font-bold text-primary-foreground shadow-md shadow-primary/20 transition-all hover:opacity-95"
                >
                  Sign up
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}


