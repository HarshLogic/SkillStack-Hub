export type Status = "applied" | "shortlisted" | "interview" | "selected" | "rejected";

export type Internship = {
  id: string;
  role: string;
  company: string;
  location: string;
  remote: boolean;
  stipend: string;
  stipendMin: number;
  duration: string;
  category: string;
  posted: string;
  aiRequired: boolean;
  skills: string[];
  about: string;
  responsibilities: string[];
  requirements: string[];
};

export const internships: Internship[] = [
  {
    id: "razorpay-fe",
    role: "Frontend Developer Intern",
    company: "Razorpay",
    location: "Bengaluru",
    remote: true,
    stipend: "₹25,000/mo",
    stipendMin: 25000,
    duration: "6 Months",
    category: "Engineering",
    posted: "2d ago",
    aiRequired: true,
    skills: ["React", "TypeScript", "Tailwind"],
    about: "Work with the Payments experience team on flows used by millions of Indian merchants every day.",
    responsibilities: [
      "Ship customer-facing features across the checkout surface",
      "Collaborate with design on interaction and motion",
      "Write component tests and instrument for observability",
    ],
    requirements: [
      "Comfort with React and TypeScript",
      "A public portfolio, GitHub or a shipped side-project",
      "Available for 6 months full-time",
    ],
  },
  {
    id: "growthschool-design",
    role: "Product Design Intern",
    company: "GrowthSchool",
    location: "Mumbai",
    remote: false,
    stipend: "₹15,000/mo",
    stipendMin: 15000,
    duration: "3 Months",
    category: "Design",
    posted: "4d ago",
    aiRequired: false,
    skills: ["Figma", "User research", "Prototyping"],
    about: "Join the learning experience team designing cohort-based courses used by 100k+ learners.",
    responsibilities: [
      "Own end-to-end design of onboarding flows",
      "Run 3 user interviews per week and synthesize findings",
      "Prototype in Figma and hand off to engineering",
    ],
    requirements: ["Portfolio with 2+ shipped case studies", "On-site in Mumbai"],
  },
  {
    id: "zolve-sre",
    role: "SRE Intern",
    company: "Zolve",
    location: "Bengaluru",
    remote: true,
    stipend: "₹40,000/mo",
    stipendMin: 40000,
    duration: "6 Months",
    category: "Engineering",
    posted: "1d ago",
    aiRequired: true,
    skills: ["Linux", "Kubernetes", "Observability"],
    about: "Help the platform team keep our cross-border banking infrastructure fast and safe.",
    responsibilities: ["On-call shadowing", "Write runbooks", "Improve deployment automation"],
    requirements: ["OS + networking fundamentals", "Comfort in the terminal"],
  },
  {
    id: "meesho-growth",
    role: "Growth Marketing Intern",
    company: "Meesho",
    location: "Bengaluru",
    remote: false,
    stipend: "₹20,000/mo",
    stipendMin: 20000,
    duration: "4 Months",
    category: "Marketing",
    posted: "5d ago",
    aiRequired: false,
    skills: ["SQL", "Analytics", "Copywriting"],
    about: "Support the reseller growth pod on retention experiments across WhatsApp and push.",
    responsibilities: ["Design and analyze A/B tests", "Write copy for lifecycle campaigns"],
    requirements: ["Comfort with basic SQL", "Strong written communication"],
  },
  {
    id: "cred-ios",
    role: "iOS Engineering Intern",
    company: "CRED",
    location: "Bengaluru",
    remote: false,
    stipend: "₹50,000/mo",
    stipendMin: 50000,
    duration: "6 Months",
    category: "Engineering",
    posted: "6h ago",
    aiRequired: true,
    skills: ["Swift", "SwiftUI", "Combine"],
    about: "Build parts of the CRED app used by India's most creditworthy consumers.",
    responsibilities: ["Ship features in the rewards surface", "Write UI tests"],
    requirements: ["1 shipped iOS app or equivalent coursework"],
  },
  {
    id: "zerodha-data",
    role: "Data Analyst Intern",
    company: "Zerodha",
    location: "Bengaluru",
    remote: true,
    stipend: "₹30,000/mo",
    stipendMin: 30000,
    duration: "3 Months",
    category: "Data",
    posted: "1w ago",
    aiRequired: false,
    skills: ["SQL", "Python", "Dashboards"],
    about: "Work with the analytics team on broking product usage.",
    responsibilities: ["Build recurring dashboards", "Write investigation memos"],
    requirements: ["Strong SQL", "Basic Python"],
  },
];

export type Application = {
  id: string;
  internshipId: string;
  status: Status;
  appliedOn: string;
  updatedOn: string;
  aiScore?: number;
};

export const applications: Application[] = [
  { id: "a1", internshipId: "razorpay-fe", status: "interview", appliedOn: "Oct 12", updatedOn: "Oct 14", aiScore: 82 },
  { id: "a2", internshipId: "growthschool-design", status: "shortlisted", appliedOn: "Oct 08", updatedOn: "Oct 11" },
  { id: "a3", internshipId: "meesho-growth", status: "applied", appliedOn: "Oct 15", updatedOn: "Oct 15" },
  { id: "a4", internshipId: "cred-ios", status: "selected", appliedOn: "Sep 28", updatedOn: "Oct 09", aiScore: 91 },
  { id: "a5", internshipId: "zerodha-data", status: "rejected", appliedOn: "Sep 20", updatedOn: "Oct 02", aiScore: 54 },
];

export const statusLabel: Record<Status, string> = {
  applied: "Applied",
  shortlisted: "Shortlisted",
  interview: "Interview",
  selected: "Selected",
  rejected: "Not selected",
};

export const statusToken: Record<Status, string> = {
  applied: "applied",
  shortlisted: "shortlisted",
  interview: "interview",
  selected: "selected",
  rejected: "rejected",
};

export const pipelineOrder: Status[] = ["applied", "shortlisted", "interview", "selected"];

export type Applicant = {
  id: string;
  name: string;
  headline: string;
  college: string;
  aiScore: number;
  rubric: { communication: number; domain: number; problemSolving: number };
  skills: string[];
  status: Status;
};

export const applicants: Applicant[] = [
  { id: "u1", name: "Aarav Mehta", headline: "3rd year CS · BITS Pilani", college: "BITS Pilani", aiScore: 87, rubric: { communication: 8.4, domain: 8.9, problemSolving: 8.6 }, skills: ["React", "TypeScript"], status: "interview" },
  { id: "u2", name: "Diya Sharma", headline: "Final year IT · VIT Vellore", college: "VIT Vellore", aiScore: 79, rubric: { communication: 7.9, domain: 7.5, problemSolving: 8.1 }, skills: ["React", "Tailwind"], status: "shortlisted" },
  { id: "u3", name: "Rohan Iyer", headline: "3rd year CSE · IIT Madras", college: "IIT Madras", aiScore: 92, rubric: { communication: 9.1, domain: 9.4, problemSolving: 9.0 }, skills: ["React", "TypeScript", "Node"], status: "shortlisted" },
  { id: "u4", name: "Kavya Reddy", headline: "2nd year CS · IIIT Hyderabad", college: "IIIT Hyderabad", aiScore: 71, rubric: { communication: 6.8, domain: 7.5, problemSolving: 7.0 }, skills: ["React"], status: "applied" },
  { id: "u5", name: "Ishaan Kapoor", headline: "Final year CS · DTU", college: "DTU", aiScore: 65, rubric: { communication: 7.2, domain: 5.9, problemSolving: 6.5 }, skills: ["JavaScript"], status: "applied" },
];

export const interviewQuestions = [
  "Walk me through a React component you're proud of. What made it hard, and how did you approach it?",
  "Describe a time you had to debug a slow-rendering page. What tools did you reach for first?",
  "How would you decide between useMemo, React.memo, and lifting state up?",
  "Tell me about a project where you collaborated with a designer. Where did the handoff work well, and where did it break?",
];
