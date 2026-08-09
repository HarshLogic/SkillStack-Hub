import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence, Reorder } from "framer-motion";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { toast } from "sonner";
import {
  User,
  GraduationCap,
  Layers,
  Briefcase,
  Award,
  Link2,
  Plus,
  Trash2,
  Download,
  Eye,
  X,
  Globe,
  Github,
  Linkedin,
  CheckCircle2,
  AlertCircle,
  GripVertical,
} from "lucide-react";
import { MagneticButton } from "@/components/site/MagneticButton";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "My Profile & Resume Builder — SANKALP" },
      { name: "description", content: "Build your professional profile, showcase skills, and generate interactive resume templates in real-time." },
    ],
  }),
  component: ProfilePage,
});

// ── Types ────────────────────────────────────────────────────────────────────
interface EducationEntry {
  id: string;
  college: string;
  degree: string;
  branch: string;
  startYear: string;
  endYear: string;
  cgpa?: string;
}

interface ProjectEntry {
  id: string;
  title: string;
  desc: string;
  tech: string[];
  github?: string;
  live?: string;
}

interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  duration: string;
  desc: string;
}

interface CertificationEntry {
  id: string;
  name: string;
  issuer: string;
  date: string;
  link?: string;
}

// ── Constants ────────────────────────────────────────────────────────────────
const SUGGESTED_SKILLS = [
  "React", "TypeScript", "Tailwind CSS", "Next.js", "Python", "SQL", "Figma",
  "Node.js", "Go", "PostgreSQL", "Docker", "AWS", "Git", "Java", "C++", "UI Design"
];

const COLLEGES = ["BITS Pilani", "IIT Bombay", "IIT Delhi", "IIT Madras", "NIT Trichy", "VIT Vellore", "IIIT Hyderabad", "DTU Delhi"];

// ── Initial State Mock Data ──────────────────────────────────────────────────
const INITIAL_EDUCATION: EducationEntry[] = [
  {
    id: "edu-1",
    college: "BITS Pilani",
    degree: "B.E. (Hons)",
    branch: "Computer Science",
    startYear: "2023",
    endYear: "2027",
    cgpa: "8.92",
  },
];

const INITIAL_PROJECTS: ProjectEntry[] = [
  {
    id: "proj-1",
    title: "AI Screening Sandbox",
    desc: "Built a fully-sandboxed browser tool simulating technical developer assessments with audio feed analysis and evaluation modules.",
    tech: ["React", "TypeScript", "Framer Motion"],
    github: "https://github.com/aarav/sandbox",
    live: "https://sandbox-ai.dev",
  },
];

const INITIAL_EXPERIENCE: ExperienceEntry[] = [
  {
    id: "exp-1",
    role: "Frontend Developer Intern",
    company: "Swiggy",
    duration: "2 Months (Summer 2026)",
    desc: "Assisted with reward dashboard interface updates, Storybook isolates creation, and asset handoffs.",
  },
];

const INITIAL_CERTIFICATIONS: CertificationEntry[] = [
  {
    id: "cert-1",
    name: "AWS Certified Developer",
    issuer: "Amazon Web Services",
    date: "May 2026",
    link: "https://aws.credential/1928",
  },
];

// ── Main Page ─────────────────────────────────────────────────────────────────
function ProfilePage() {
  const [activeTab, setActiveTab] = useState<"profile" | "resume">("profile");

  // Profile Form States
  const [name, setName] = useState("Aarav Mehta");
  const [phone, setPhone] = useState("+91 98765 43210");
  const [city, setCity] = useState("Bengaluru");
  const [bio, setBio] = useState(
    "Passionate frontend developer interested in reactive user experience systems and robust component optimization models."
  );
  const [photo, setPhoto] = useState("/api/placeholder/120/120"); // Simulation path

  // Lists
  const [education, setEducation] = useState<EducationEntry[]>(INITIAL_EDUCATION);
  const [skills, setSkills] = useState<string[]>(["React", "TypeScript", "Tailwind CSS", "Next.js", "Python", "SQL"]);
  const [projects, setProjects] = useState<ProjectEntry[]>(INITIAL_PROJECTS);
  const [experience, setExperience] = useState<ExperienceEntry[]>(INITIAL_EXPERIENCE);
  const [certifications, setCertifications] = useState<CertificationEntry[]>(INITIAL_CERTIFICATIONS);

  // Links
  const [githubUrl, setGithubUrl] = useState("https://github.com/aarav-mehta");
  const [linkedinUrl, setLinkedinUrl] = useState("https://linkedin.com/in/aarav-mehta");
  const [portfolioUrl, setPortfolioUrl] = useState("https://aarav.dev");

  // Autocomplete & Search states
  const [skillInput, setSkillInput] = useState("");
  const [skillSuggestions, setSkillSuggestions] = useState<string[]>([]);
  const [showSkillSuggestions, setShowSkillSuggestions] = useState(false);

  // Resume builder options
  const [resumeTemplate, setResumeTemplate] = useState<"minimal" | "modern" | "professional">("modern");
  const [sectionOrder, setSectionOrder] = useState<string[]>(["education", "experience", "skills", "projects", "certifications"]);
  const [sectionVisibility, setSectionVisibility] = useState<Record<string, boolean>>({
    education: true,
    experience: true,
    skills: true,
    projects: true,
    certifications: true,
  });

  const [downloading, setDownloading] = useState(false);

  // Completeness items check
  const completenessDetails = useMemo(() => {
    const items = [
      { id: "personal", label: "Personal Info filled", done: !!(name && phone && city && bio), weight: 20 },
      { id: "education", label: "Education entries added", done: education.length > 0, weight: 20 },
      { id: "skills", label: "Skills tags added", done: skills.length > 0, weight: 20 },
      { id: "projects", label: "Projects added", done: projects.length > 0, weight: 20 },
      { id: "experience", label: "Experience added", done: experience.length > 0, weight: 20 },
    ];
    const total = items.reduce((acc, item) => acc + (item.done ? item.weight : 0), 0);
    return { items, total };
  }, [name, phone, city, bio, education, skills, projects, experience]);

  // Skill autocomplete suggestion updates
  useEffect(() => {
    if (skillInput.trim()) {
      const matches = SUGGESTED_SKILLS.filter(
        (s) => s.toLowerCase().includes(skillInput.toLowerCase()) && !skills.includes(s)
      );
      setSkillSuggestions(matches);
    } else {
      setSkillSuggestions([]);
    }
  }, [skillInput, skills]);

  const handleAddSkill = (skill: string) => {
    const clean = skill.trim();
    if (clean && !skills.includes(clean)) {
      setSkills([...skills, clean]);
      setSkillInput("");
      setShowSkillSuggestions(false);
    }
  };

  // Add list item helpers
  const addEducation = () => {
    const entry: EducationEntry = {
      id: `edu-${Date.now()}`,
      college: "",
      degree: "",
      branch: "",
      startYear: "",
      endYear: "",
    };
    setEducation([...education, entry]);
  };

  const addProject = () => {
    const entry: ProjectEntry = {
      id: `proj-${Date.now()}`,
      title: "",
      desc: "",
      tech: [],
    };
    setProjects([...projects, entry]);
  };

  const addExperience = () => {
    const entry: ExperienceEntry = {
      id: `exp-${Date.now()}`,
      role: "",
      company: "",
      duration: "",
      desc: "",
    };
    setExperience([...experience, entry]);
  };

  const addCertification = () => {
    const entry: CertificationEntry = {
      id: `cert-${Date.now()}`,
      name: "",
      issuer: "",
      date: "",
    };
    setCertifications([...certifications, entry]);
  };

  // Smooth scroll
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Photo change simulator
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        if (uploadEvent.target?.result) {
          setPhoto(uploadEvent.target.result as string);
          toast.success("Profile photo uploaded!");
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  // Download PDF simulator
  const handleDownloadPDF = async () => {
    setDownloading(true);
    await new Promise((r) => setTimeout(r, 1600));
    setDownloading(false);
    toast.success("Resume downloaded as PDF!", {
      description: "Saved to your downloads directory."
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between">
      <div>
        <Nav />
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-10 py-12">
          
          {/* Header */}
          <div className="border-b border-border/40 pb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-primary">Student Center</span>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Profile & Resume Workspace</h1>
            </div>
            
            {/* Top Workspace Tab Selector */}
            <div className="flex gap-1.5 rounded-xl bg-secondary p-1 relative">
              {(["profile", "resume"] as const).map((tab) => {
                const active = activeTab === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`relative z-10 rounded-lg px-4 py-2 text-xs font-bold capitalize transition-colors cursor-pointer ${
                      active ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tab === "profile" ? "Profile Builder" : "Resume Exporter"}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Workspace Views */}
          <div className="mt-8">
            <AnimatePresence mode="wait">
              
              {/* ── PROFILE BUILDER VIEW ── */}
              {activeTab === "profile" && (
                <motion.div
                  key="profile-workspace"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="grid gap-8 lg:grid-cols-[280px_1fr]"
                >
                  {/* Left Completeness & Navigation Sidebar */}
                  <aside className="space-y-6 self-start sticky top-24">
                    {/* Completeness Meter */}
                    <div className="rounded-2xl border border-border bg-card p-5 space-y-4">
                      <div className="flex items-center gap-3">
                        {/* Circular ring */}
                        <div className="relative size-12 shrink-0">
                          <svg className="size-full -rotate-90">
                            <circle cx="24" cy="24" r="20" fill="transparent" className="stroke-secondary stroke-3" />
                            <motion.circle
                              cx="24" cy="24" r="20" fill="transparent"
                              className="stroke-primary stroke-3"
                              strokeDasharray={125.6}
                              animate={{ strokeDashoffset: 125.6 - (125.6 * completenessDetails.total) / 100 }}
                              transition={{ duration: 0.8, ease: "easeOut" }}
                            />
                          </svg>
                          <span className="absolute inset-0 flex items-center justify-center font-mono text-xs font-bold text-foreground">
                            {completenessDetails.total}%
                          </span>
                        </div>
                        <div>
                          <h4 className="text-xs font-bold">Completeness</h4>
                          <p className="text-[10px] text-muted-foreground font-semibold mt-0.5">Keep updating fields to reach 100%.</p>
                        </div>
                      </div>
                      
                      {/* Completeness Shortcuts */}
                      {completenessDetails.total < 100 && (
                        <div className="border-t border-border/60 pt-3 space-y-2">
                          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Remaining steps:</p>
                          <div className="space-y-1.5">
                            {completenessDetails.items.filter(i => !i.done).map(item => (
                              <button
                                key={item.id}
                                onClick={() => scrollToSection(item.id)}
                                className="w-full text-left text-xs font-semibold text-primary hover:underline flex items-center gap-1.5 cursor-pointer"
                              >
                                <AlertCircle className="size-3.5 shrink-0" />
                                {item.label.replace(" filled", "").replace(" added", "")}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Quick navigation links */}
                    <div className="rounded-2xl border border-border bg-card p-3.5 space-y-1">
                      {[
                        { id: "personal", label: "Personal Info", icon: User },
                        { id: "education", label: "Education Details", icon: GraduationCap },
                        { id: "skills", label: "Technical Skills", icon: Layers },
                        { id: "experience", label: "Internships & Work", icon: Briefcase },
                        { id: "projects", label: "Featured Projects", icon: Award },
                        { id: "certifications", label: "Certifications", icon: CheckCircle2 },
                        { id: "links", label: "Portfolio Links", icon: Link2 },
                      ].map((item) => (
                        <button
                          key={item.id}
                          onClick={() => scrollToSection(item.id)}
                          className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/40 text-left transition-colors cursor-pointer"
                        >
                          <item.icon className="size-4" />
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </aside>

                  {/* Right Editable Sections */}
                  <main className="space-y-8">
                    {/* Section 1: Personal Info */}
                    <section id="personal" className="rounded-2xl border border-border bg-card p-6 md:p-8 space-y-5">
                      <h3 className="text-base font-extrabold flex items-center gap-2"><User className="size-5 text-primary" /> Personal Information</h3>
                      
                      <div className="flex flex-col md:flex-row gap-6 items-start">
                        {/* Avatar editor */}
                        <div className="flex flex-col items-center gap-3 shrink-0">
                          <img src={photo} alt="Avatar" className="size-24 rounded-2xl object-cover border border-border" />
                          <label className="text-[10px] font-bold bg-secondary hover:bg-secondary/80 border border-border rounded-lg px-2.5 py-1 cursor-pointer transition-colors">
                            Change Photo
                            <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                          </label>
                        </div>

                        {/* Text fields */}
                        <div className="flex-1 w-full grid gap-4 md:grid-cols-2">
                          <div className="space-y-1.5">
                            <label className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Full Name</label>
                            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-border bg-secondary/20 px-4 py-2.5 text-sm outline-none focus:border-primary/50" />
                          </div>
                          <div className="space-y-1.5">
                            <label className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Phone Number</label>
                            <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded-xl border border-border bg-secondary/20 px-4 py-2.5 text-sm outline-none focus:border-primary/50" />
                          </div>
                          <div className="space-y-1.5 md:col-span-2">
                            <label className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Location (City)</label>
                            <input type="text" value={city} onChange={(e) => setCity(e.target.value)} className="w-full rounded-xl border border-border bg-secondary/20 px-4 py-2.5 text-sm outline-none focus:border-primary/50" />
                          </div>
                          <div className="space-y-1.5 md:col-span-2">
                            <div className="flex justify-between items-baseline">
                              <label className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Short Bio / Summary</label>
                              <span className="font-mono text-[9px] font-semibold text-muted-foreground">{bio.length} chars</span>
                            </div>
                            <textarea rows={3} value={bio} onChange={(e) => setBio(e.target.value)} className="w-full rounded-xl border border-border bg-secondary/20 px-4 py-2.5 text-sm outline-none resize-none focus:border-primary/50" />
                          </div>
                        </div>
                      </div>
                    </section>

                    {/* Section 2: Education */}
                    <section id="education" className="rounded-2xl border border-border bg-card p-6 md:p-8 space-y-5">
                      <div className="flex justify-between items-center">
                        <h3 className="text-base font-extrabold flex items-center gap-2"><GraduationCap className="size-5 text-primary" /> Education Details</h3>
                        <button onClick={addEducation} className="flex items-center gap-1 text-[11px] font-bold text-primary hover:underline cursor-pointer">
                          <Plus className="size-3.5" /> Add Education
                        </button>
                      </div>

                      <div className="space-y-4">
                        <AnimatePresence>
                          {education.map((edu, idx) => (
                            <motion.div
                              key={edu.id}
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -6 }}
                              className="rounded-xl border border-border bg-secondary/15 p-5 space-y-4 relative"
                            >
                              <button
                                onClick={() => setEducation(education.filter((_, i) => i !== idx))}
                                className="absolute right-4 top-4 rounded-lg p-1.5 hover:bg-secondary text-muted-foreground hover:text-red-500 cursor-pointer"
                              >
                                <Trash2 className="size-4" />
                              </button>

                              <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-1.5">
                                  <label className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">College / University</label>
                                  <input
                                    type="text"
                                    value={edu.college}
                                    onChange={(e) => {
                                      const arr = [...education];
                                      arr[idx].college = e.target.value;
                                      setEducation(arr);
                                    }}
                                    className="w-full rounded-xl border border-border bg-card px-4 py-2 text-xs outline-none"
                                  />
                                </div>
                                <div className="space-y-1.5">
                                  <label className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Degree Name</label>
                                  <input
                                    type="text"
                                    value={edu.degree}
                                    placeholder="e.g. B.Tech"
                                    onChange={(e) => {
                                      const arr = [...education];
                                      arr[idx].degree = e.target.value;
                                      setEducation(arr);
                                    }}
                                    className="w-full rounded-xl border border-border bg-card px-4 py-2 text-xs outline-none"
                                  />
                                </div>
                                <div className="space-y-1.5">
                                  <label className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Branch / Major</label>
                                  <input
                                    type="text"
                                    value={edu.branch}
                                    placeholder="e.g. Computer Science"
                                    onChange={(e) => {
                                      const arr = [...education];
                                      arr[idx].branch = e.target.value;
                                      setEducation(arr);
                                    }}
                                    className="w-full rounded-xl border border-border bg-card px-4 py-2 text-xs outline-none"
                                  />
                                </div>
                                <div className="space-y-1.5">
                                  <label className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">CGPA / % (Optional)</label>
                                  <input
                                    type="text"
                                    value={edu.cgpa}
                                    onChange={(e) => {
                                      const arr = [...education];
                                      arr[idx].cgpa = e.target.value;
                                      setEducation(arr);
                                    }}
                                    className="w-full rounded-xl border border-border bg-card px-4 py-2 text-xs outline-none"
                                  />
                                </div>
                                <div className="grid grid-cols-2 gap-3 md:col-span-2">
                                  <div className="space-y-1.5">
                                    <label className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Start Year</label>
                                    <input
                                      type="number"
                                      value={edu.startYear}
                                      onChange={(e) => {
                                        const arr = [...education];
                                        arr[idx].startYear = e.target.value;
                                        setEducation(arr);
                                      }}
                                      className="w-full rounded-xl border border-border bg-card px-4 py-2 text-xs outline-none"
                                    />
                                  </div>
                                  <div className="space-y-1.5">
                                    <label className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">End Year</label>
                                    <input
                                      type="number"
                                      value={edu.endYear}
                                      onChange={(e) => {
                                        const arr = [...education];
                                        arr[idx].endYear = e.target.value;
                                        setEducation(arr);
                                      }}
                                      className="w-full rounded-xl border border-border bg-card px-4 py-2 text-xs outline-none"
                                    />
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </div>
                    </section>

                    {/* Section 3: Skills */}
                    <section id="skills" className="rounded-2xl border border-border bg-card p-6 md:p-8 space-y-5">
                      <h3 className="text-base font-extrabold flex items-center gap-2"><Layers className="size-5 text-primary" /> Technical Skills</h3>
                      
                      <div className="space-y-3">
                        <div className="relative">
                          <input
                            type="text"
                            placeholder="Type to search & add technical skills..."
                            value={skillInput}
                            onChange={(e) => setSkillInput(e.target.value)}
                            onFocus={() => setShowSkillSuggestions(true)}
                            onBlur={() => setTimeout(() => setShowSkillSuggestions(false), 200)}
                            className="w-full rounded-xl border border-border bg-secondary/20 px-4 py-2.5 text-sm outline-none focus:border-primary/50"
                          />
                          
                          {/* Autocomplete popup */}
                          <AnimatePresence>
                            {showSkillSuggestions && skillSuggestions.length > 0 && (
                              <motion.div
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                className="absolute top-full left-0 right-0 z-20 mt-1 rounded-xl border border-border bg-card shadow-card overflow-hidden max-h-48 overflow-y-auto"
                              >
                                {skillSuggestions.map((s) => (
                                  <button
                                    key={s}
                                    type="button"
                                    onMouseDown={() => handleAddSkill(s)}
                                    className="w-full px-4 py-2.5 text-left text-xs font-semibold hover:bg-secondary transition-colors cursor-pointer"
                                  >
                                    {s}
                                  </button>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>

                        {/* Skill tags */}
                        <div className="flex flex-wrap gap-2 pt-2">
                          <AnimatePresence>
                            {skills.map((s) => (
                              <motion.span
                                key={s}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-secondary/50 px-3 py-1 text-xs font-bold text-foreground"
                              >
                                {s}
                                <button
                                  type="button"
                                  onClick={() => setSkills(skills.filter(tag => tag !== s))}
                                  className="rounded-full hover:bg-secondary text-muted-foreground hover:text-foreground p-0.5 cursor-pointer"
                                >
                                  <X className="size-3" />
                                </button>
                              </motion.span>
                            ))}
                          </AnimatePresence>
                        </div>
                      </div>
                    </section>

                    {/* Section 4: Experience */}
                    <section id="experience" className="rounded-2xl border border-border bg-card p-6 md:p-8 space-y-5">
                      <div className="flex justify-between items-center">
                        <h3 className="text-base font-extrabold flex items-center gap-2"><Briefcase className="size-5 text-primary" /> Work Experience & Internships</h3>
                        <button onClick={addExperience} className="flex items-center gap-1 text-[11px] font-bold text-primary hover:underline cursor-pointer">
                          <Plus className="size-3.5" /> Add Experience
                        </button>
                      </div>

                      <div className="space-y-4">
                        <AnimatePresence>
                          {experience.map((exp, idx) => (
                            <motion.div
                              key={exp.id}
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -6 }}
                              className="rounded-xl border border-border bg-secondary/15 p-5 space-y-4 relative"
                            >
                              <button
                                onClick={() => setExperience(experience.filter((_, i) => i !== idx))}
                                className="absolute right-4 top-4 rounded-lg p-1.5 hover:bg-secondary text-muted-foreground hover:text-red-500 cursor-pointer"
                              >
                                <Trash2 className="size-4" />
                              </button>

                              <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-1.5">
                                  <label className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Role / Designation</label>
                                  <input
                                    type="text"
                                    value={exp.role}
                                    placeholder="e.g. Frontend Intern"
                                    onChange={(e) => {
                                      const arr = [...experience];
                                      arr[idx].role = e.target.value;
                                      setExperience(arr);
                                    }}
                                    className="w-full rounded-xl border border-border bg-card px-4 py-2 text-xs outline-none"
                                  />
                                </div>
                                <div className="space-y-1.5">
                                  <label className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Company / Employer</label>
                                  <input
                                    type="text"
                                    value={exp.company}
                                    onChange={(e) => {
                                      const arr = [...experience];
                                      arr[idx].company = e.target.value;
                                      setExperience(arr);
                                    }}
                                    className="w-full rounded-xl border border-border bg-card px-4 py-2 text-xs outline-none"
                                  />
                                </div>
                                <div className="space-y-1.5 md:col-span-2">
                                  <label className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Duration</label>
                                  <input
                                    type="text"
                                    value={exp.duration}
                                    placeholder="e.g. June 2026 - Present"
                                    onChange={(e) => {
                                      const arr = [...experience];
                                      arr[idx].duration = e.target.value;
                                      setExperience(arr);
                                    }}
                                    className="w-full rounded-xl border border-border bg-card px-4 py-2 text-xs outline-none"
                                  />
                                </div>
                                <div className="space-y-1.5 md:col-span-2">
                                  <label className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Work Description</label>
                                  <textarea
                                    rows={3}
                                    value={exp.desc}
                                    onChange={(e) => {
                                      const arr = [...experience];
                                      arr[idx].desc = e.target.value;
                                      setExperience(arr);
                                    }}
                                    className="w-full rounded-xl border border-border bg-card px-4 py-2 text-xs outline-none resize-none"
                                  />
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </div>
                    </section>

                    {/* Section 5: Projects */}
                    <section id="projects" className="rounded-2xl border border-border bg-card p-6 md:p-8 space-y-5">
                      <div className="flex justify-between items-center">
                        <h3 className="text-base font-extrabold flex items-center gap-2"><Award className="size-5 text-primary" /> Featured Projects</h3>
                        <button onClick={addProject} className="flex items-center gap-1 text-[11px] font-bold text-primary hover:underline cursor-pointer">
                          <Plus className="size-3.5" /> Add Project
                        </button>
                      </div>

                      <div className="space-y-4">
                        <AnimatePresence>
                          {projects.map((proj, idx) => (
                            <motion.div
                              key={proj.id}
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -6 }}
                              className="rounded-xl border border-border bg-secondary/15 p-5 space-y-4 relative"
                            >
                              <button
                                onClick={() => setProjects(projects.filter((_, i) => i !== idx))}
                                className="absolute right-4 top-4 rounded-lg p-1.5 hover:bg-secondary text-muted-foreground hover:text-red-500 cursor-pointer"
                              >
                                <Trash2 className="size-4" />
                              </button>

                              <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-1.5">
                                  <label className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Project Title</label>
                                  <input
                                    type="text"
                                    value={proj.title}
                                    onChange={(e) => {
                                      const arr = [...projects];
                                      arr[idx].title = e.target.value;
                                      setProjects(arr);
                                    }}
                                    className="w-full rounded-xl border border-border bg-card px-4 py-2 text-xs outline-none"
                                  />
                                </div>
                                <div className="space-y-1.5">
                                  <label className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Tech Stack Tags (Comma separated)</label>
                                  <input
                                    type="text"
                                    value={proj.tech.join(", ")}
                                    placeholder="React, TypeScript, CSS"
                                    onChange={(e) => {
                                      const arr = [...projects];
                                      arr[idx].tech = e.target.value.split(",").map((s) => s.trim()).filter(Boolean);
                                      setProjects(arr);
                                    }}
                                    className="w-full rounded-xl border border-border bg-card px-4 py-2 text-xs outline-none"
                                  />
                                </div>
                                <div className="space-y-1.5 md:col-span-2">
                                  <label className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Description</label>
                                  <textarea
                                    rows={3}
                                    value={proj.desc}
                                    onChange={(e) => {
                                      const arr = [...projects];
                                      arr[idx].desc = e.target.value;
                                      setProjects(arr);
                                    }}
                                    className="w-full rounded-xl border border-border bg-card px-4 py-2 text-xs outline-none resize-none"
                                  />
                                </div>
                                <div className="space-y-1.5">
                                  <label className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">GitHub Link</label>
                                  <input
                                    type="text"
                                    value={proj.github}
                                    onChange={(e) => {
                                      const arr = [...projects];
                                      arr[idx].github = e.target.value;
                                      setProjects(arr);
                                    }}
                                    className="w-full rounded-xl border border-border bg-card px-4 py-2 text-xs outline-none"
                                  />
                                </div>
                                <div className="space-y-1.5">
                                  <label className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Live Link</label>
                                  <input
                                    type="text"
                                    value={proj.live}
                                    onChange={(e) => {
                                      const arr = [...projects];
                                      arr[idx].live = e.target.value;
                                      setProjects(arr);
                                    }}
                                    className="w-full rounded-xl border border-border bg-card px-4 py-2 text-xs outline-none"
                                  />
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </div>
                    </section>

                    {/* Section 6: Certifications */}
                    <section id="certifications" className="rounded-2xl border border-border bg-card p-6 md:p-8 space-y-5">
                      <div className="flex justify-between items-center">
                        <h3 className="text-base font-extrabold flex items-center gap-2"><Award className="size-5 text-primary" /> Certifications</h3>
                        <button onClick={addCertification} className="flex items-center gap-1 text-[11px] font-bold text-primary hover:underline cursor-pointer">
                          <Plus className="size-3.5" /> Add Cert
                        </button>
                      </div>

                      <div className="space-y-4">
                        <AnimatePresence>
                          {certifications.map((cert, idx) => (
                            <motion.div
                              key={cert.id}
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -6 }}
                              className="rounded-xl border border-border bg-secondary/15 p-5 space-y-4 relative"
                            >
                              <button
                                onClick={() => setCertifications(certifications.filter((_, i) => i !== idx))}
                                className="absolute right-4 top-4 rounded-lg p-1.5 hover:bg-secondary text-muted-foreground hover:text-red-500 cursor-pointer"
                              >
                                <Trash2 className="size-4" />
                              </button>

                              <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-1.5">
                                  <label className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Certification Name</label>
                                  <input
                                    type="text"
                                    value={cert.name}
                                    onChange={(e) => {
                                      const arr = [...certifications];
                                      arr[idx].name = e.target.value;
                                      setCertifications(arr);
                                    }}
                                    className="w-full rounded-xl border border-border bg-card px-4 py-2 text-xs outline-none"
                                  />
                                </div>
                                <div className="space-y-1.5">
                                  <label className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Issuer</label>
                                  <input
                                    type="text"
                                    value={cert.issuer}
                                    onChange={(e) => {
                                      const arr = [...certifications];
                                      arr[idx].issuer = e.target.value;
                                      setCertifications(arr);
                                    }}
                                    className="w-full rounded-xl border border-border bg-card px-4 py-2 text-xs outline-none"
                                  />
                                </div>
                                <div className="space-y-1.5">
                                  <label className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Credential Date</label>
                                  <input
                                    type="text"
                                    value={cert.date}
                                    placeholder="e.g. May 2026"
                                    onChange={(e) => {
                                      const arr = [...certifications];
                                      arr[idx].date = e.target.value;
                                      setCertifications(arr);
                                    }}
                                    className="w-full rounded-xl border border-border bg-card px-4 py-2 text-xs outline-none"
                                  />
                                </div>
                                <div className="space-y-1.5">
                                  <label className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Credential Link</label>
                                  <input
                                    type="text"
                                    value={cert.link}
                                    onChange={(e) => {
                                      const arr = [...certifications];
                                      arr[idx].link = e.target.value;
                                      setCertifications(arr);
                                    }}
                                    className="w-full rounded-xl border border-border bg-card px-4 py-2 text-xs outline-none"
                                  />
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </div>
                    </section>

                    {/* Section 7: Links */}
                    <section id="links" className="rounded-2xl border border-border bg-card p-6 md:p-8 space-y-5">
                      <h3 className="text-base font-extrabold flex items-center gap-2"><Link2 className="size-5 text-primary" /> Portfolio Links</h3>
                      
                      <div className="grid gap-4 md:grid-cols-3">
                        <div className="space-y-1.5 border border-border bg-secondary/15 p-4 rounded-xl flex flex-col justify-between">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">GitHub Profile</span>
                            <Github className="size-4 opacity-50" />
                          </div>
                          <input type="text" value={githubUrl} onChange={(e) => setGithubUrl(e.target.value)} className="w-full bg-transparent border-b border-border/80 outline-none text-xs pb-1" />
                        </div>

                        <div className="space-y-1.5 border border-border bg-secondary/15 p-4 rounded-xl flex flex-col justify-between">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">LinkedIn Profile</span>
                            <Linkedin className="size-4 opacity-50" />
                          </div>
                          <input type="text" value={linkedinUrl} onChange={(e) => setLinkedinUrl(e.target.value)} className="w-full bg-transparent border-b border-border/80 outline-none text-xs pb-1" />
                        </div>

                        <div className="space-y-1.5 border border-border bg-secondary/15 p-4 rounded-xl flex flex-col justify-between">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Portfolio Website</span>
                            <Globe className="size-4 opacity-50" />
                          </div>
                          <input type="text" value={portfolioUrl} onChange={(e) => setPortfolioUrl(e.target.value)} className="w-full bg-transparent border-b border-border/80 outline-none text-xs pb-1" />
                        </div>
                      </div>
                    </section>
                  </main>
                </motion.div>
              )}

              {/* ── RESUME BUILDER VIEW ── */}
              {activeTab === "resume" && (
                <motion.div
                  key="resume-workspace"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="grid gap-8 lg:grid-cols-[340px_1fr]"
                >
                  {/* Left controls sidebar */}
                  <aside className="space-y-6">
                    {/* Template selector */}
                    <div className="rounded-2xl border border-border bg-card p-5 space-y-4">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">1. Choose Template</h3>
                      <div className="grid grid-cols-3 gap-2">
                        {([
                          { id: "minimal", label: "Minimal" },
                          { id: "modern", label: "Modern" },
                          { id: "professional", label: "Professional" },
                        ] as const).map((tmpl) => (
                          <button
                            key={tmpl.id}
                            onClick={() => setResumeTemplate(tmpl.id)}
                            className={`rounded-xl border p-3 text-center text-xs font-bold transition-all cursor-pointer ${
                              resumeTemplate === tmpl.id ? "border-primary bg-primary/5 text-primary" : "border-border bg-card hover:bg-secondary/40 text-muted-foreground"
                            }`}
                          >
                            {tmpl.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Section Visibility toggles */}
                    <div className="rounded-2xl border border-border bg-card p-5 space-y-4">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">2. Section Visibility</h3>
                      <div className="space-y-2.5">
                        {Object.keys(sectionVisibility).map((key) => (
                          <label key={key} className="flex items-center justify-between text-xs font-bold text-muted-foreground select-none cursor-pointer">
                            <span className="capitalize">{key}</span>
                            <input
                              type="checkbox"
                              checked={sectionVisibility[key]}
                              onChange={(e) => setSectionVisibility({ ...sectionVisibility, [key]: e.target.checked })}
                              className="accent-primary rounded"
                            />
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Reordering */}
                    <div className="rounded-2xl border border-border bg-card p-5 space-y-4">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">3. Reorder Sections</h3>
                      <p className="text-[10px] text-muted-foreground font-semibold leading-relaxed">Drag to change hierarchy order in the generated template.</p>
                      
                      <Reorder.Group axis="y" values={sectionOrder} onReorder={setSectionOrder} className="space-y-2">
                        {sectionOrder.map((section) => (
                          <Reorder.Item
                            key={section}
                            value={section}
                            className="flex items-center justify-between rounded-xl border border-border bg-secondary/30 px-3 py-2 text-xs font-bold cursor-grab active:cursor-grabbing hover:bg-secondary/60 transition-colors"
                          >
                            <span className="capitalize">{section}</span>
                            <GripVertical className="size-3.5 text-muted-foreground" />
                          </Reorder.Item>
                        ))}
                      </Reorder.Group>
                    </div>

                    {/* Exporter triggers */}
                    <MagneticButton className="w-full">
                      <button
                        onClick={handleDownloadPDF}
                        disabled={downloading}
                        className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground shadow-md shadow-primary/20 disabled:opacity-60 cursor-pointer"
                      >
                        {downloading ? (
                          <>
                            <motion.span animate={{ rotate: 360 }} transition={{ duration: 0.7, repeat: Infinity, ease: "linear" }} className="size-4 rounded-full border-2 border-white/40 border-t-white" />
                            Compiling PDF…
                          </>
                        ) : (
                          <>Download as PDF <Download className="size-4" /></>
                        )}
                      </button>
                    </MagneticButton>
                  </aside>

                  {/* Right Live Preview Canvas */}
                  <main className="rounded-3xl border border-border/80 bg-card p-6 md:p-10 shadow-elevated min-h-[700px] relative overflow-hidden">
                    <div className="absolute top-4 right-4 z-10">
                      <span className="rounded-full bg-secondary/80 border border-border px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                        <Eye className="size-3" /> Live Preview
                      </span>
                    </div>

                    <AnimatePresence mode="wait">
                      {/* Template Renderer */}
                      <motion.div
                        key={resumeTemplate}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.25 }}
                        className="h-full space-y-6"
                      >
                        {/* ──────── MINIMAL TEMPLATE ──────── */}
                        {resumeTemplate === "minimal" && (
                          <div className="space-y-6 text-sm text-slate-800 leading-relaxed font-sans max-w-2xl mx-auto">
                            <div className="text-center space-y-1.5 pb-4 border-b border-slate-200">
                              <h2 className="text-2xl font-extrabold text-slate-900">{name}</h2>
                              <p className="text-xs text-slate-500 font-bold tracking-tight">
                                {phone} · {city} · {portfolioUrl.replace("https://", "")}
                              </p>
                              <p className="text-xs text-slate-600 max-w-md mx-auto italic">"{bio}"</p>
                            </div>

                            {sectionOrder.map((sec) => {
                              if (!sectionVisibility[sec]) return null;
                              if (sec === "education" && education.length > 0) {
                                return (
                                  <div key={sec} className="space-y-2">
                                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">Education</h3>
                                    {education.map(e => (
                                      <div key={e.id} className="flex justify-between items-start text-xs">
                                        <div>
                                          <p className="font-bold text-slate-900">{e.college}</p>
                                          <p className="text-slate-600 font-medium">{e.degree} in {e.branch} {e.cgpa ? `· CGPA: ${e.cgpa}` : ""}</p>
                                        </div>
                                        <p className="font-bold text-slate-500">{e.startYear} - {e.endYear}</p>
                                      </div>
                                    ))}
                                  </div>
                                );
                              }
                              if (sec === "experience" && experience.length > 0) {
                                return (
                                  <div key={sec} className="space-y-2">
                                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">Work Experience</h3>
                                    {experience.map(e => (
                                      <div key={e.id} className="text-xs space-y-1">
                                        <div className="flex justify-between font-bold text-slate-900">
                                          <p>{e.role} at {e.company}</p>
                                          <p className="text-slate-500">{e.duration}</p>
                                        </div>
                                        <p className="text-slate-600 leading-relaxed font-medium">{e.desc}</p>
                                      </div>
                                    ))}
                                  </div>
                                );
                              }
                              if (sec === "skills" && skills.length > 0) {
                                return (
                                  <div key={sec} className="space-y-2">
                                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">Technical Skills</h3>
                                    <p className="text-xs text-slate-700 font-medium">{skills.join(", ")}</p>
                                  </div>
                                );
                              }
                              if (sec === "projects" && projects.length > 0) {
                                return (
                                  <div key={sec} className="space-y-2">
                                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">Featured Projects</h3>
                                    {projects.map(p => (
                                      <div key={p.id} className="text-xs space-y-1">
                                        <p className="font-bold text-slate-900">{p.title} <span className="font-medium text-[10px] text-slate-500">({p.tech.join(", ")})</span></p>
                                        <p className="text-slate-600 font-medium">{p.desc}</p>
                                      </div>
                                    ))}
                                  </div>
                                );
                              }
                              if (sec === "certifications" && certifications.length > 0) {
                                return (
                                  <div key={sec} className="space-y-2">
                                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">Certifications</h3>
                                    {certifications.map(c => (
                                      <div key={c.id} className="flex justify-between text-xs font-medium text-slate-700">
                                        <p><span className="font-bold text-slate-900">{c.name}</span> — {c.issuer}</p>
                                        <p className="text-slate-500">{c.date}</p>
                                      </div>
                                    ))}
                                  </div>
                                );
                              }
                              return null;
                            })}
                          </div>
                        )}

                        {/* ──────── MODERN TEMPLATE ──────── */}
                        {resumeTemplate === "modern" && (
                          <div className="grid grid-cols-[220px_1fr] gap-6 text-sm text-slate-800 leading-relaxed font-sans h-full">
                            {/* Color sidebar */}
                            <div className="bg-slate-900 text-slate-200 p-5 rounded-2xl space-y-6">
                              <div className="space-y-2">
                                <h2 className="text-xl font-extrabold text-white">{name}</h2>
                                <p className="text-[11px] leading-relaxed text-slate-400 font-semibold">{bio}</p>
                              </div>
                              
                              <div className="space-y-3 pt-4 border-t border-slate-800 text-[11px]">
                                <h3 className="font-bold uppercase tracking-wider text-white text-[10px]">Contact Info</h3>
                                <p className="text-slate-300 font-semibold">{phone}</p>
                                <p className="text-slate-300 font-semibold">{city}</p>
                                <p className="text-slate-300 font-semibold truncate">{portfolioUrl.replace("https://", "")}</p>
                              </div>

                              {sectionVisibility.skills && skills.length > 0 && (
                                <div className="space-y-2 pt-4 border-t border-slate-800">
                                  <h3 className="font-bold uppercase tracking-wider text-white text-[10px]">Core Skills</h3>
                                  <div className="flex flex-wrap gap-1.5">
                                    {skills.map(s => (
                                      <span key={s} className="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-slate-300">{s}</span>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>

                            {/* Main content column */}
                            <div className="space-y-6">
                              {sectionOrder.map((sec) => {
                                if (!sectionVisibility[sec]) return null;
                                if (sec === "education" && education.length > 0) {
                                  return (
                                    <div key={sec} className="space-y-2.5">
                                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b-2 border-slate-100 pb-1">Education</h3>
                                      {education.map(e => (
                                        <div key={e.id} className="text-xs">
                                          <div className="flex justify-between font-bold text-slate-900">
                                            <p>{e.college}</p>
                                            <p className="text-slate-500 font-medium">{e.startYear} - {e.endYear}</p>
                                          </div>
                                          <p className="text-slate-600 font-medium">{e.degree} in {e.branch} {e.cgpa ? `· CGPA: ${e.cgpa}` : ""}</p>
                                        </div>
                                      ))}
                                    </div>
                                  );
                                }
                                if (sec === "experience" && experience.length > 0) {
                                  return (
                                    <div key={sec} className="space-y-2.5">
                                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b-2 border-slate-100 pb-1">Work Experience</h3>
                                      {experience.map(e => (
                                        <div key={e.id} className="text-xs space-y-1">
                                          <div className="flex justify-between font-bold text-slate-900">
                                            <p>{e.role} at {e.company}</p>
                                            <p className="text-slate-500 font-medium">{e.duration}</p>
                                          </div>
                                          <p className="text-slate-600 leading-relaxed font-medium">{e.desc}</p>
                                        </div>
                                      ))}
                                    </div>
                                  );
                                }
                                if (sec === "projects" && projects.length > 0) {
                                  return (
                                    <div key={sec} className="space-y-2.5">
                                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b-2 border-slate-100 pb-1">Featured Projects</h3>
                                      {projects.map(p => (
                                        <div key={p.id} className="text-xs space-y-1">
                                          <p className="font-bold text-slate-900">{p.title} <span className="font-medium text-[10px] text-slate-500">({p.tech.join(", ")})</span></p>
                                          <p className="text-slate-600 font-medium">{p.desc}</p>
                                        </div>
                                      ))}
                                    </div>
                                  );
                                }
                                if (sec === "certifications" && certifications.length > 0) {
                                  return (
                                    <div key={sec} className="space-y-2.5">
                                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b-2 border-slate-100 pb-1">Certifications</h3>
                                      {certifications.map(c => (
                                        <div key={c.id} className="flex justify-between text-xs font-medium text-slate-700">
                                          <p><span className="font-bold text-slate-900">{c.name}</span> — {c.issuer}</p>
                                          <p className="text-slate-500">{c.date}</p>
                                        </div>
                                      ))}
                                    </div>
                                  );
                                }
                                return null;
                              })}
                            </div>
                          </div>
                        )}

                        {/* ──────── PROFESSIONAL TEMPLATE ──────── */}
                        {resumeTemplate === "professional" && (
                          <div className="space-y-6 text-xs text-slate-900 leading-relaxed font-sans max-w-2xl mx-auto">
                            <div className="text-center space-y-1 pb-3 border-b-2 border-slate-900">
                              <h2 className="text-xl font-bold uppercase tracking-wider text-slate-900">{name}</h2>
                              <p className="text-slate-600 font-semibold">
                                {phone} &nbsp;|&nbsp; {city} &nbsp;|&nbsp; {portfolioUrl}
                              </p>
                              <p className="text-slate-700 italic max-w-xl mx-auto">"{bio}"</p>
                            </div>

                            {sectionOrder.map((sec) => {
                              if (!sectionVisibility[sec]) return null;
                              if (sec === "education" && education.length > 0) {
                                return (
                                  <div key={sec} className="space-y-2">
                                    <h3 className="font-bold uppercase tracking-wider text-slate-900 border-b border-slate-400 pb-0.5">Education</h3>
                                    {education.map(e => (
                                      <div key={e.id} className="flex justify-between items-start">
                                        <div>
                                          <p className="font-bold">{e.college}</p>
                                          <p className="text-slate-700 font-medium">{e.degree} in {e.branch} {e.cgpa ? `· CGPA: ${e.cgpa}` : ""}</p>
                                        </div>
                                        <p className="font-bold text-slate-600">{e.startYear} - {e.endYear}</p>
                                      </div>
                                    ))}
                                  </div>
                                );
                              }
                              if (sec === "experience" && experience.length > 0) {
                                return (
                                  <div key={sec} className="space-y-2">
                                    <h3 className="font-bold uppercase tracking-wider text-slate-900 border-b border-slate-400 pb-0.5">Professional Experience</h3>
                                    {experience.map(e => (
                                      <div key={e.id} className="space-y-1">
                                        <div className="flex justify-between font-bold">
                                          <p>{e.role} at {e.company}</p>
                                          <p className="text-slate-600">{e.duration}</p>
                                        </div>
                                        <p className="text-slate-700 leading-relaxed font-medium">{e.desc}</p>
                                      </div>
                                    ))}
                                  </div>
                                );
                              }
                              if (sec === "skills" && skills.length > 0) {
                                return (
                                  <div key={sec} className="space-y-1.5">
                                    <h3 className="font-bold uppercase tracking-wider text-slate-900 border-b border-slate-400 pb-0.5">Technical Skills</h3>
                                    <p className="text-slate-800 font-medium"><span className="font-bold">Skills & Frameworks:</span> {skills.join(", ")}</p>
                                  </div>
                                );
                              }
                              if (sec === "projects" && projects.length > 0) {
                                return (
                                  <div key={sec} className="space-y-2">
                                    <h3 className="font-bold uppercase tracking-wider text-slate-900 border-b border-slate-400 pb-0.5">Key Projects</h3>
                                    {projects.map(p => (
                                      <div key={p.id} className="space-y-1">
                                        <p className="font-bold">{p.title} &nbsp;|&nbsp; <span className="font-medium text-slate-600">{p.tech.join(", ")}</span></p>
                                        <p className="text-slate-700 font-medium">{p.desc}</p>
                                      </div>
                                    ))}
                                  </div>
                                );
                              }
                              if (sec === "certifications" && certifications.length > 0) {
                                return (
                                  <div key={sec} className="space-y-2">
                                    <h3 className="font-bold uppercase tracking-wider text-slate-900 border-b border-slate-400 pb-0.5">Certifications</h3>
                                    {certifications.map(c => (
                                      <div key={c.id} className="flex justify-between font-medium text-slate-800">
                                        <p><span className="font-bold text-slate-900">{c.name}</span> — {c.issuer}</p>
                                        <p className="text-slate-600">{c.date}</p>
                                      </div>
                                    ))}
                                  </div>
                                );
                              }
                              return null;
                            })}
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </main>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}


