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
  {
    id: "swiggy-uiux",
    role: "UI/UX Designer Intern",
    company: "Swiggy",
    location: "Bengaluru",
    remote: false,
    stipend: "₹30,000/mo",
    stipendMin: 30000,
    duration: "6 Months",
    category: "Design",
    posted: "12h ago",
    aiRequired: true,
    skills: ["Figma", "UI Design", "Prototyping", "Design Systems"],
    about: "Join the Food Delivery team crafting premium visual experiences for Swiggy users.",
    responsibilities: ["Help define the new rewards dashboard UI", "Prepare developer handoffs"],
    requirements: ["Figma proficiency", "Strong typography & layout skills"],
  },
  {
    id: "zomato-be",
    role: "Backend Developer Intern",
    company: "Zomato",
    location: "Gurugram",
    remote: false,
    stipend: "₹35,000/mo",
    stipendMin: 35000,
    duration: "6 Months",
    category: "Engineering",
    posted: "3h ago",
    aiRequired: true,
    skills: ["Node.js", "PostgreSQL", "Redis", "REST APIs"],
    about: "Work on scaling backend order matching systems serving thousands of food orders per minute.",
    responsibilities: ["Optimize SQL queries", "Write scalable Node.js microservices"],
    requirements: ["Comfortable with SQL", "Understand asynchronous programming"],
  },
  {
    id: "phonepe-qa",
    role: "QA Automation Intern",
    company: "PhonePe",
    location: "Bengaluru",
    remote: true,
    stipend: "₹20,000/mo",
    stipendMin: 20000,
    duration: "3 Months",
    category: "Engineering",
    posted: "3d ago",
    aiRequired: false,
    skills: ["Python", "Selenium", "Jest", "Test Automation"],
    about: "Help PhonePe keep its core merchant transaction pipelines bulletproof.",
    responsibilities: ["Automate end-to-end regression tests", "Document bug replication paths"],
    requirements: ["Familiar with basic Python scripting", "Detail-oriented mindset"],
  },
  {
    id: "paytm-mktg",
    role: "Digital Marketing Intern",
    company: "Paytm",
    location: "Noida",
    remote: false,
    stipend: "₹12,000/mo",
    stipendMin: 12000,
    duration: "2 Months",
    category: "Marketing",
    posted: "2d ago",
    aiRequired: false,
    skills: ["Social Media", "Canva", "SEO", "Copywriting"],
    about: "Assist Paytm's online acquisition pod with social branding campaigns and search optimizations.",
    responsibilities: ["Curate posts for social handles", "Analyze keyword rankings daily"],
    requirements: ["Strong creative copywriting", "Basic design familiarity"],
  },
  {
    id: "browserstack-sys",
    role: "Systems Engineer Intern",
    company: "BrowserStack",
    location: "Mumbai",
    remote: true,
    stipend: "₹45,000/mo",
    stipendMin: 45000,
    duration: "6 Months",
    category: "Engineering",
    posted: "1d ago",
    aiRequired: true,
    skills: ["Go", "Linux", "Docker", "Networking"],
    about: "Develop high-performance systems utilities to support remote browser virtualization sessions.",
    responsibilities: ["Contribute to CLI tools in Go", "Optimize build script configurations"],
    requirements: ["Familiarity with systems programming", "Linux kernel/networking basics"],
  },
  {
    id: "unacademy-seo",
    role: "SEO & Growth Associate",
    company: "Unacademy",
    location: "Bengaluru",
    remote: true,
    stipend: "₹15,000/mo",
    stipendMin: 15000,
    duration: "3 Months",
    category: "Marketing",
    posted: "4d ago",
    aiRequired: false,
    skills: ["SEO", "Google Analytics", "Content Writing"],
    about: "Own organic traffic acquisition pages for standard school syllabus prep courses.",
    responsibilities: ["Optimize meta titles and headings", "Identify trending target keywords"],
    requirements: ["Excellent written communication", "Self-starter attitude"],
  },
  {
    id: "zepto-ops",
    role: "Logistics Operations Intern",
    company: "Zepto",
    location: "Mumbai",
    remote: false,
    stipend: "₹18,000/mo",
    stipendMin: 18000,
    duration: "3 Months",
    category: "Marketing",
    posted: "1d ago",
    aiRequired: false,
    skills: ["Excel", "Operations Management", "Data Entry"],
    about: "Ensure smooth operations in dark stores across Western Mumbai regions.",
    responsibilities: ["Monitor rider dispatch status dashboards", "Optimize dark store layouts"],
    requirements: ["Advanced Excel formulas", "Available for physical field shifts"],
  },
  {
    id: "flipkart-ds",
    role: "Data Science Intern",
    company: "Flipkart",
    location: "Bengaluru",
    remote: false,
    stipend: "₹35,000/mo",
    stipendMin: 35000,
    duration: "6 Months",
    category: "Data",
    posted: "5d ago",
    aiRequired: true,
    skills: ["Python", "PyTorch", "SQL", "Machine Learning"],
    about: "Develop recommendations models powering personalized landing screens for millions of users.",
    responsibilities: ["Clean training corpora", "Test embeddings retrieval latency"],
    requirements: ["PyTorch core knowledge", "Basic database query writing"],
  },
  {
    id: "nykaa-growth",
    role: "Growth Analytics Intern",
    company: "Nykaa",
    location: "Mumbai",
    remote: false,
    stipend: "₹15,000/mo",
    stipendMin: 15000,
    duration: "3 Months",
    category: "Data",
    posted: "2d ago",
    aiRequired: false,
    skills: ["Google Analytics", "Excel", "SQL"],
    about: "Support customer acquisition attribution models and funnel drop-off analytics.",
    responsibilities: ["Compile attribution reports", "Flag underperforming funnel steps"],
    requirements: ["Good reporting logic", "Familiarity with SQL"],
  },
  {
    id: "ola-autonomy",
    role: "Autonomous Systems Intern",
    company: "Ola",
    location: "Bengaluru",
    remote: false,
    stipend: "₹50,000/mo",
    stipendMin: 50000,
    duration: "6 Months",
    category: "Engineering",
    posted: "1w ago",
    aiRequired: true,
    skills: ["C++", "ROS", "Python", "Computer Vision"],
    about: "Implement sensor fusion filters for next-gen electric vehicle telemetry platforms.",
    responsibilities: ["Debug vehicle localization scripts", "Simulate camera telemetry feeds"],
    requirements: ["Proficiency in C++", "Knowledge of ROS constructs"],
  },
  {
    id: "inmobi-fe",
    role: "UI Engineer Intern",
    company: "InMobi",
    location: "Bengaluru",
    remote: true,
    stipend: "₹30,000/mo",
    stipendMin: 30000,
    duration: "6 Months",
    category: "Engineering",
    posted: "2d ago",
    aiRequired: true,
    skills: ["React", "CSS", "HTML", "Storybook"],
    about: "Contribute to design system libraries backing our international mobile ads console.",
    responsibilities: ["Develop isolated Storybook states", "Audit components for accessibility"],
    requirements: ["Strong CSS selectors", "Basic React skills"],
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
  appliedDate: string;
  aiScreenCompleted: boolean;
  transcript: { question: string; answer: string }[];
};

export const applicants: Applicant[] = [
  {
    id: "u1", name: "Aarav Mehta", headline: "3rd year CS · BITS Pilani", college: "BITS Pilani",
    aiScore: 87, rubric: { communication: 8.4, domain: 8.9, problemSolving: 8.6 },
    skills: ["React", "TypeScript", "Next.js"], status: "interview",
    appliedDate: "Oct 12, 2026", aiScreenCompleted: true,
    transcript: [
      { question: "Walk me through a React component you're proud of.", answer: "I built a virtualized infinite-scroll feed at scale using react-window. The key challenge was syncing scroll position with real-time API polling without causing layout shifts — I solved this with a stabilized scroll anchor approach." },
      { question: "How would you decide between useMemo and React.memo?", answer: "useMemo memoizes a computed value within a component, React.memo memoizes a whole component's render. I reach for React.memo when a pure child re-renders frequently due to parent updates, and useMemo when expensive derivations (like filtered/sorted arrays) are recalculated on every render." },
    ],
  },
  {
    id: "u2", name: "Diya Sharma", headline: "Final year IT · VIT Vellore", college: "VIT Vellore",
    aiScore: 79, rubric: { communication: 7.9, domain: 7.5, problemSolving: 8.1 },
    skills: ["React", "Tailwind", "CSS"], status: "shortlisted",
    appliedDate: "Oct 13, 2026", aiScreenCompleted: true,
    transcript: [
      { question: "Walk me through a React component you're proud of.", answer: "I designed a multi-step form wizard that persisted state across browser refreshes using sessionStorage. The challenge was validating each step asynchronously without blocking navigation — I used a reducer pattern and debounced API calls." },
      { question: "Describe a time you debugged a slow-rendering page.", answer: "I used Chrome's Performance tab to identify a list component re-rendering on every keystroke. The fix was memoizing the list items and lifting the search state up to avoid cascading re-renders." },
    ],
  },
  {
    id: "u3", name: "Rohan Iyer", headline: "3rd year CSE · IIT Madras", college: "IIT Madras",
    aiScore: 92, rubric: { communication: 9.1, domain: 9.4, problemSolving: 9.0 },
    skills: ["React", "TypeScript", "Node.js", "GraphQL"], status: "shortlisted",
    appliedDate: "Oct 10, 2026", aiScreenCompleted: true,
    transcript: [
      { question: "Walk me through a React component you're proud of.", answer: "I built a custom drag-and-drop Kanban board from scratch using the Pointer Events API — no library. The trickiest part was calculating drop target zones with getBoundingClientRect across dynamic column heights. The result was silky smooth and accessible via keyboard." },
      { question: "How would you decide between useMemo and React.memo?", answer: "I follow a measurement-first approach: I profile with React DevTools before adding any memoization. useMemo makes sense for expensive pure computations; React.memo fits stable child components that receive the same props frequently. Over-memoizing creates its own overhead from cache comparison." },
    ],
  },
  {
    id: "u4", name: "Kavya Reddy", headline: "2nd year CS · IIIT Hyderabad", college: "IIIT Hyderabad",
    aiScore: 71, rubric: { communication: 6.8, domain: 7.5, problemSolving: 7.0 },
    skills: ["React", "JavaScript"], status: "applied",
    appliedDate: "Oct 15, 2026", aiScreenCompleted: true,
    transcript: [
      { question: "Walk me through a React component you're proud of.", answer: "I built an image carousel with lazy loading and keyboard navigation. I used IntersectionObserver to load images as they enter the viewport and managed focus trapping for accessibility." },
      { question: "Describe a time you debugged a slow-rendering page.", answer: "I noticed a dashboard was slow to load. I found the issue was fetching all data upfront instead of paginating. I refactored to use cursor-based pagination which improved initial load time by 60%." },
    ],
  },
  {
    id: "u5", name: "Ishaan Kapoor", headline: "Final year CS · DTU", college: "DTU",
    aiScore: 65, rubric: { communication: 7.2, domain: 5.9, problemSolving: 6.5 },
    skills: ["JavaScript", "HTML", "CSS"], status: "applied",
    appliedDate: "Oct 16, 2026", aiScreenCompleted: true,
    transcript: [
      { question: "Walk me through a React component you're proud of.", answer: "I made a weather widget that shows animated icons based on conditions. I used SVG animations and the OpenWeather API with a 5-minute polling interval." },
      { question: "How would you decide between useMemo and React.memo?", answer: "I would use useMemo when I need to avoid re-computing a value, and React.memo when I want to prevent a component from re-rendering. I'd profile first to see which one is needed." },
    ],
  },
  {
    id: "u6", name: "Priya Nair", headline: "3rd year CSE · NIT Trichy", college: "NIT Trichy",
    aiScore: 83, rubric: { communication: 8.2, domain: 8.5, problemSolving: 8.1 },
    skills: ["React", "TypeScript", "Redux"], status: "shortlisted",
    appliedDate: "Oct 11, 2026", aiScreenCompleted: true,
    transcript: [
      { question: "Walk me through a React component you're proud of.", answer: "I built a real-time collaborative markdown editor using Yjs for CRDT-based conflict resolution. Managing cursor positions across multiple users while keeping undo stacks consistent was the hardest part." },
      { question: "Describe a time you debugged a slow-rendering page.", answer: "A Redux-heavy admin panel was causing full re-renders on minor state changes. I used the Redux DevTools to trace unnecessary dispatch calls and restructured the state to be more normalized, reducing re-renders by 70%." },
    ],
  },
  {
    id: "u7", name: "Arjun Bose", headline: "Final year ECE · IIT Kharagpur", college: "IIT Kharagpur",
    aiScore: 76, rubric: { communication: 7.4, domain: 7.9, problemSolving: 7.5 },
    skills: ["React", "Python", "Flask"], status: "applied",
    appliedDate: "Oct 14, 2026", aiScreenCompleted: true,
    transcript: [
      { question: "Walk me through a React component you're proud of.", answer: "I built a data visualization dashboard with D3.js integrated into React. Managing the D3 lifecycle within useEffect hooks while keeping React in control of the DOM was the main challenge." },
      { question: "How would you decide between useMemo and React.memo?", answer: "I'd measure first using React Profiler. Generally, useMemo for computed values derived from props or state, and React.memo for leaf components that receive stable props but live deep in the tree." },
    ],
  },
  {
    id: "u8", name: "Sneha Kulkarni", headline: "3rd year CS · Pune University", college: "Pune University",
    aiScore: 58, rubric: { communication: 6.2, domain: 5.5, problemSolving: 5.8 },
    skills: ["HTML", "CSS", "JavaScript"], status: "rejected",
    appliedDate: "Oct 09, 2026", aiScreenCompleted: true,
    transcript: [
      { question: "Walk me through a React component you're proud of.", answer: "I made a to-do list app with local storage persistence. I used useState and useEffect to save tasks to localStorage whenever the list changes." },
      { question: "Describe a time you debugged a slow-rendering page.", answer: "My portfolio site was slow. I compressed the images using TinyPNG and that fixed most of the performance issues." },
    ],
  },
  {
    id: "u9", name: "Vikram Singh", headline: "Final year CS · Manipal University", college: "Manipal University",
    aiScore: 74, rubric: { communication: 7.8, domain: 7.1, problemSolving: 7.3 },
    skills: ["React", "JavaScript", "Tailwind"], status: "applied",
    appliedDate: "Oct 15, 2026", aiScreenCompleted: false,
    transcript: [],
  },
  {
    id: "u10", name: "Ananya Joshi", headline: "2nd year CSE · IIT Bombay", college: "IIT Bombay",
    aiScore: 95, rubric: { communication: 9.4, domain: 9.6, problemSolving: 9.5 },
    skills: ["React", "TypeScript", "Rust", "WebAssembly"], status: "selected",
    appliedDate: "Oct 08, 2026", aiScreenCompleted: true,
    transcript: [
      { question: "Walk me through a React component you're proud of.", answer: "I built a high-performance code editor component using CodeMirror 6 with custom language extensions and a WebAssembly-powered linter. The challenge was threading WASM execution off the main thread using SharedArrayBuffer while keeping the UI responsive." },
      { question: "How would you decide between useMemo and React.memo?", answer: "I treat memoization as a last resort after structural fixes. First I'd colocate state closer to where it's used, split large components, and use composition over prop drilling. Only then would I reach for useMemo for expensive pure computations or React.memo for components with referentially stable props." },
    ],
  },
  {
    id: "u11", name: "Rahul Gupta", headline: "Final year CS · Jadavpur University", college: "Jadavpur University",
    aiScore: 69, rubric: { communication: 7.0, domain: 6.5, problemSolving: 7.1 },
    skills: ["React", "Redux", "MongoDB"], status: "applied",
    appliedDate: "Oct 16, 2026", aiScreenCompleted: false,
    transcript: [],
  },
  {
    id: "u12", name: "Meera Iyer", headline: "3rd year IT · Anna University", college: "Anna University",
    aiScore: 81, rubric: { communication: 8.0, domain: 8.3, problemSolving: 7.9 },
    skills: ["React", "TypeScript", "GraphQL", "AWS"], status: "interview",
    appliedDate: "Oct 12, 2026", aiScreenCompleted: true,
    transcript: [
      { question: "Walk me through a React component you're proud of.", answer: "I built an offline-first data sync component using Service Workers and IndexedDB. When connectivity restored, it would reconcile local changes with the server using a timestamp-based conflict resolution strategy." },
      { question: "Describe a time you debugged a slow-rendering page.", answer: "An analytics dashboard was slow due to rendering 1000+ chart points every second. I batched updates using requestAnimationFrame and switched from SVG to Canvas for the chart renderer, improving FPS from 12 to 60." },
    ],
  },
  {
    id: "u13", name: "Kiran Verma", headline: "Final year CS · NSUT Delhi", college: "NSUT Delhi",
    aiScore: 62, rubric: { communication: 6.5, domain: 6.0, problemSolving: 6.1 },
    skills: ["JavaScript", "Vue.js"], status: "rejected",
    appliedDate: "Oct 10, 2026", aiScreenCompleted: true,
    transcript: [
      { question: "Walk me through a React component you're proud of.", answer: "I built a simple blog with React and styled-components. I'm more familiar with Vue but React seemed similar enough." },
      { question: "How would you decide between useMemo and React.memo?", answer: "I would Google it and check the React documentation to understand the difference before deciding." },
    ],
  },
  {
    id: "u14", name: "Shreya Pillai", headline: "3rd year CSE · SRM Chennai", college: "SRM Chennai",
    aiScore: 77, rubric: { communication: 7.6, domain: 7.8, problemSolving: 7.5 },
    skills: ["React", "Node.js", "PostgreSQL"], status: "shortlisted",
    appliedDate: "Oct 13, 2026", aiScreenCompleted: true,
    transcript: [
      { question: "Walk me through a React component you're proud of.", answer: "I built a multi-tenant authentication component with role-based UI rendering. Different user roles see different navigation items and feature flags, all controlled by a context provider at the app root." },
      { question: "Describe a time you debugged a slow-rendering page.", answer: "A product listing page with 200+ items was lagging. I implemented windowing with react-virtual and memoized the item renderer. Load time dropped from 3.2 seconds to under 400ms." },
    ],
  },
  {
    id: "u15", name: "Dev Malhotra", headline: "Final year CSE · IIT Delhi", college: "IIT Delhi",
    aiScore: 89, rubric: { communication: 8.8, domain: 9.0, problemSolving: 8.9 },
    skills: ["React", "TypeScript", "Go", "Kubernetes"], status: "interview",
    appliedDate: "Oct 11, 2026", aiScreenCompleted: true,
    transcript: [
      { question: "Walk me through a React component you're proud of.", answer: "I built a real-time monitoring dashboard consuming server-sent events. The challenge was graceful reconnection logic with exponential backoff and preserving scroll position while new data streamed in at the top of the list." },
      { question: "How would you decide between useMemo and React.memo?", answer: "I profile first with React DevTools Profiler and Chrome Performance tab to confirm there's an actual render problem. useMemo for referentially stable derived data, React.memo for pure presentational components. I avoid premature optimization because memoization adds its own comparison cost." },
    ],
  },
  {
    id: "u16", name: "Pooja Menon", headline: "3rd year CS · PESIT Bengaluru", college: "PESIT Bengaluru",
    aiScore: 73, rubric: { communication: 7.3, domain: 7.2, problemSolving: 7.4 },
    skills: ["React", "JavaScript", "Firebase"], status: "applied",
    appliedDate: "Oct 16, 2026", aiScreenCompleted: false,
    transcript: [],
  },
];

export const interviewQuestions = [
  "Walk me through a React component you're proud of. What made it hard, and how did you approach it?",
  "Describe a time you had to debug a slow-rendering page. What tools did you reach for first?",
  "How would you decide between useMemo, React.memo, and lifting state up?",
  "Tell me about a project where you collaborated with a designer. Where did the handoff work well, and where did it break?",
];

export type Course = {
  id: string;
  title: string;
  instructor: string;
  instructorTitle: string;
  duration: string;
  lessonsCount: number;
  level: "Beginner" | "Intermediate" | "Advanced";
  rating: number;
  enrolled: number;
  description: string;
  category: "Engineering" | "Design" | "AI / ML";
  image: string;
  price: string;
  syllabus: string[];
  skills: string[];
};

export const courses: Course[] = [
  {
    id: "course-fullstack-nasscom",
    title: "NASSCOM Accredited Full Stack Developer",
    instructor: "SANKALP CoE IT Experts",
    instructorTitle: "In Partnership with NASSCOM – FutureSkills Prime",
    duration: "12 Weeks (Online + Campus Support)",
    lessonsCount: 36,
    level: "Intermediate",
    rating: 4.98,
    enrolled: 3000,
    description: "Specialized high-end IT/software development training under SANKALP Group's Centre of Excellence. Master Client & Server Development (HTML, CSS, JavaScript, React, Node.js, Express, Django/Flask, MySQL, MongoDB, PostgreSQL) with 98% placement track record (Avg ₹8.5 LPA).",
    category: "Engineering",
    image: "/course-frontend.png",
    price: "Govt Sponsored / Paid",
    skills: ["React", "Node.js", "Express", "Python/Django", "MySQL", "MongoDB", "PostgreSQL"],
    syllabus: [
      "Client-side Development: HTML5, CSS3, JavaScript ES6+",
      "Frontend Frameworks: React.js, Tailwind CSS & State Management",
      "Backend Technologies: Node.js, Express.js, Django & Flask APIs",
      "Database Systems: Relational (MySQL/PostgreSQL) & NoSQL (MongoDB)",
      "Version Control (Git/GitHub) & Cloud Hosting Deployment",
      "Mock/QT/Technical Test Preparation with Dedicated Experts",
      "US-based Foundation Communication & Interpersonal Skill Module",
      "Domestic Placement Drives & On-the-Job Training (OJT)"
    ]
  },
  {
    id: "course-digital-marketing-nasscom",
    title: "NASSCOM Accredited Digital Marketer",
    instructor: "SANKALP Marketing Strategists",
    instructorTitle: "In Partnership with NASSCOM – FutureSkills Prime",
    duration: "8 Weeks",
    lessonsCount: 24,
    level: "Beginner",
    rating: 4.92,
    enrolled: 1850,
    description: "Industry-aligned digital marketing program covering search engine strategies, social media channels, brand awareness tactics, lead generation, and performance analytics. Average salary package ₹7.0 LPA for business analytics & marketing graduates.",
    category: "Design",
    image: "/course-design.png",
    price: "Govt Sponsored / Paid",
    skills: ["SEO & SEM", "Social Media Ads", "Content Strategy", "Google Analytics", "Lead Generation"],
    syllabus: [
      "Digital Marketing Landscape & Target Audience Profiling",
      "Search Engine Optimization (SEO) & Keyword Strategy",
      "Pay-Per-Click Advertising (PPC) & Google Search Ads",
      "Social Media Marketing & Brand Building (Meta, LinkedIn, X)",
      "Email Marketing & Lifecycle Campaign Automation",
      "Web Analytics, Conversion Rate Optimization (CRO)",
      "Content Strategy & Copywriting for High ROI",
      "Placement Drive Matching with 500+ Hiring Partners"
    ]
  },
  {
    id: "course-banking-finance",
    title: "Banking & Financial Management Certification",
    instructor: "SANKALP Banking Advisory Panel",
    instructorTitle: "Associated with HDFC Bank, ICICI Bank, Axis Bank, IDFC First Bank",
    duration: "3 to 6 Months",
    lessonsCount: 30,
    level: "Beginner",
    rating: 4.94,
    enrolled: 2400,
    description: "100% job-oriented domain training in Banking & Financial Services. Includes financial accounting, quantitative methods, international banking, risk management, and self-development communication program with 1-year post-placement support.",
    category: "Engineering",
    image: "/course-ai.png",
    price: "OJT Included",
    skills: ["Financial Accounting", "Quantitative Methods", "Banking Operations", "Customer Service", "Credit Analysis"],
    syllabus: [
      "Foundations of Financial Accounting & Quantitative Methods",
      "Banking & Financial Services Operations",
      "International Banking, Credit & Risk Management",
      "Relationship Officer & Teller Operations Mastery",
      "US-Based Foundation Communication Training",
      "Organized Pre-Placement Drives & Mock Interviews",
      "On-the-Job Training (OJT) with Partner Banks & NBFCs"
    ]
  },
  {
    id: "course-fe",
    title: "AI-Powered Frontend Engineering",
    instructor: "Siddharth Ramachandran",
    instructorTitle: "Principal Architect, Razorpay",
    duration: "8 Weeks",
    lessonsCount: 24,
    level: "Intermediate",
    rating: 4.9,
    enrolled: 1240,
    description: "Learn how to build production-grade, highly responsive web interfaces with React, TypeScript, and Tailwind CSS. Elevate your development workflow by integrating state-of-the-art AI code assistants, creating custom AI-driven component generation pipelines, and optimizing load times for millions of users.",
    category: "Engineering",
    image: "/course-frontend.png",
    price: "Free",
    skills: ["React", "TypeScript", "Tailwind CSS", "AI Coding", "Next.js"],
    syllabus: [
      "Introduction to Modern Declarative UI Development",
      "Advanced TypeScript Typings & React Component Patterns",
      "Tailwind CSS v4 Foundations & Fluid Responsive Systems",
      "Leveraging AI Copilots & Prompts for Accelerated Coding",
      "State Management Architecture (Zustand, React Query)",
      "Vite & Build Tooling Optimizations",
      "Web Performance, Hydration & Lighthouse Audit Mastering",
      "Final Project: Deploying a Multi-tenant AI Dashboard"
    ]
  },
  {
    id: "course-uiux",
    title: "Next-Gen Product Design (UI/UX)",
    instructor: "Ananya Deshmukh",
    instructorTitle: "Senior Product Designer, GrowthSchool",
    duration: "6 Weeks",
    lessonsCount: 18,
    level: "Beginner",
    rating: 4.8,
    enrolled: 950,
    description: "Master the complete lifecycle of product design from user research and wireframing to high-fidelity interactive prototyping in Figma. Learn design systems architecture, micro-animations, usability testing principles, and how to effectively collaborate with frontend engineering pods.",
    category: "Design",
    image: "/course-design.png",
    price: "Free",
    skills: ["Figma", "User Research", "Wireframing", "Design Systems", "Prototyping"],
    syllabus: [
      "Foundations of Human-Computer Interaction (HCI)",
      "Conducting Effective User Research & Persona Creation",
      "Information Architecture & High-fidelity Wireframing",
      "Mastering Figma: Auto-layout, Variants & Variables",
      "Building Scalable Design Systems & Component Libraries",
      "Interactive Prototyping & Micro-animations in Figma",
      "Usability Testing & Iterative Design Cycles",
      "Developer Handoff Best Practices & Collaboration"
    ]
  },
  {
    id: "course-ai",
    title: "Advanced Machine Learning & LLM Integration",
    instructor: "Prof. Kabir Sen",
    instructorTitle: "AI Researcher & ex-Google Brain",
    duration: "10 Weeks",
    lessonsCount: 30,
    level: "Advanced",
    rating: 4.95,
    enrolled: 1820,
    description: "Dive deep into modern machine learning architectures and the integration of Large Language Models (LLMs) into production software applications. Learn prompt engineering design patterns, vector databases, Retrieval-Augmented Generation (RAG) orchestration, and fine-tuning open-source models.",
    category: "AI / ML",
    image: "/course-ai.png",
    price: "Free",
    skills: ["Python", "PyTorch", "LLMs", "Vector DBs", "RAG Orchestration"],
    syllabus: [
      "Mathematics for Machine Learning & Neural Networks",
      "Introduction to PyTorch & Deep Learning Models",
      "Transformer Architectures & Self-Attention Mechanisms",
      "Prompt Engineering, Few-shot Learning & Chain of Thought",
      "Orchestration Frameworks: LangChain & LlamaIndex",
      "Vector Databases (Pinecone, Chroma) & Embeddings",
      "Designing Production-Ready RAG pipelines",
      "Fine-tuning Open-Source Models (Llama, Mistral)"
    ]
  }
];
