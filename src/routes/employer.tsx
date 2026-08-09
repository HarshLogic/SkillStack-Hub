import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { applicants, type Applicant, type Status } from "@/lib/mock-data";
import { toast } from "sonner";
import {
  Plus,
  Users,
  Eye,
  Edit3,
  ChevronDown,
  ChevronUp,
  X,
  Shield,
  Download,
  CheckCircle2,
  XCircle,
  MessageSquare,
  TrendingUp,
  Clock,
  Briefcase,
  BarChart3,
  AlertCircle,
  ArrowUpDown,
} from "lucide-react";

export const Route = createFileRoute("/employer")({
  head: () => ({
    meta: [
      { title: "Employer Dashboard — SANKALP" },
      {
        name: "description",
        content:
          "Post internships, review AI-screened candidates, and shortlist talent with transparent rubric scorecards.",
      },
    ],
  }),
  component: EmployerPage,
});

// ── Types ────────────────────────────────────────────────────────────────────
type SortKey = "score" | "name" | "date";
type SortDir = "asc" | "desc";
type FilterStatus = "all" | Status;
type ListingStatus = "active" | "draft" | "closed";

interface Listing {
  id: string;
  role: string;
  applicantCount: number;
  views: number;
  daysLeft: number;
  status: ListingStatus;
}

// ── Mock Listings ────────────────────────────────────────────────────────────
const LISTINGS: Listing[] = [
  { id: "razorpay-fe", role: "Frontend Developer Intern", applicantCount: 16, views: 842, daysLeft: 8, status: "active" },
  { id: "swiggy-uiux", role: "UI/UX Designer Intern", applicantCount: 34, views: 1240, daysLeft: 14, status: "active" },
  { id: "zomato-be", role: "Backend Developer Intern", applicantCount: 0, views: 67, daysLeft: 21, status: "draft" },
];

const SCORE_COLOR = (s: number) =>
  s >= 85 ? "text-emerald-600 dark:text-emerald-400" : s >= 70 ? "text-blue-600 dark:text-blue-400" : "text-amber-600 dark:text-amber-400";

const STATUS_STYLES: Record<Status, string> = {
  applied:     "bg-secondary text-muted-foreground border-border/60",
  shortlisted: "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-200/50",
  interview:   "bg-violet-500/10 text-violet-700 dark:text-violet-400 border-violet-200/50",
  selected:    "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-200/50",
  rejected:    "bg-red-500/10 text-red-700 dark:text-red-400 border-red-200/50",
};

const STATUS_LABELS: Record<Status, string> = {
  applied: "Applied", shortlisted: "Shortlisted", interview: "Interviewing",
  selected: "Selected", rejected: "Rejected",
};

// ── Sub-components ────────────────────────────────────────────────────────────
function RubricBar({ label, value }: { label: string; value: number }) {
  const color = value >= 8 ? "bg-emerald-500" : value >= 7 ? "bg-primary" : "bg-amber-500";
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-muted-foreground font-semibold">{label}</span>
        <span className="font-mono font-bold text-foreground">{value.toFixed(1)}</span>
      </div>
      <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${(value / 10) * 100}%` }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={`h-full rounded-full ${color}`}
        />
      </div>
    </div>
  );
}

function MiniRubricPip({ label, value }: { label: string; value: number }) {
  const color = value >= 8 ? "bg-emerald-500" : value >= 7 ? "bg-primary" : "bg-amber-500";
  return (
    <div className="group relative flex items-center gap-1.5 rounded-md bg-secondary/60 px-1.5 py-1" title={`${label}: ${value.toFixed(1)}`}>
      <span className="font-mono text-[9px] font-bold text-muted-foreground">{label[0]}</span>
      <div className="h-1 w-10 rounded-full bg-muted overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${(value / 10) * 100}%` }} />
      </div>
      <span className="font-mono text-[9px] font-bold text-foreground">{value.toFixed(1)}</span>
    </div>
  );
}

function StatCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const totalFrames = Math.round(1.4 * 60);
          let frame = 0;
          const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
          const tick = () => {
            frame++;
            setCount(Math.round(easeOut(frame / totalFrames) * value));
            if (frame < totalFrames) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return <span ref={ref}>{count}{suffix}</span>;
}

// ── Applicant Detail Drawer ───────────────────────────────────────────────────
function ApplicantDrawer({
  applicant,
  onClose,
  onAction,
}: {
  applicant: Applicant;
  onClose: () => void;
  onAction: (id: string, action: "shortlist" | "reject" | "message", note: string) => void;
}) {
  const [note, setNote] = useState("");
  const [showTranscript, setShowTranscript] = useState(false);

  const overall = Math.round((applicant.rubric.communication + applicant.rubric.domain + applicant.rubric.problemSolving) / 3 * 10);

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.45 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black backdrop-blur-sm"
      />
      {/* Drawer */}
      <motion.aside
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 28, stiffness: 240 }}
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xl flex-col bg-card border-l border-border shadow-2xl overflow-y-auto"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-card/95 backdrop-blur-sm px-6 py-4">
          <div>
            <h2 className="text-base font-extrabold">{applicant.name}</h2>
            <p className="text-xs text-muted-foreground mt-0.5">{applicant.headline}</p>
          </div>
          <button onClick={onClose} className="rounded-lg p-2 hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
            <X className="size-5" />
          </button>
        </div>

        <div className="flex-1 p-6 space-y-6">
          {/* Score hero */}
          <div className="flex items-center gap-4 rounded-2xl border border-border bg-secondary/30 p-5">
            <div className="text-center shrink-0">
              <p className={`font-mono text-4xl font-black ${SCORE_COLOR(applicant.aiScore)}`}>{applicant.aiScore}</p>
              <p className="font-mono text-[9px] font-bold text-muted-foreground uppercase tracking-wider mt-0.5">AI Score / 100</p>
            </div>
            <div className="flex-1 space-y-3">
              <RubricBar label="Communication" value={applicant.rubric.communication} />
              <RubricBar label="Domain Knowledge" value={applicant.rubric.domain} />
              <RubricBar label="Problem Solving" value={applicant.rubric.problemSolving} />
            </div>
          </div>

          {/* Advisory disclosure */}
          <div className="flex gap-3 items-start rounded-xl border border-primary/20 bg-primary/5 p-3">
            <Shield className="size-4 text-primary shrink-0 mt-0.5" />
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              <span className="font-bold text-foreground">Advisory only.</span> AI scores help surface candidates worth reviewing. All hire/reject decisions remain entirely with your team.
            </p>
          </div>

          {/* Resume summary */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Candidate Summary</h3>
            <div className="rounded-xl border border-border bg-secondary/20 p-4 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground font-semibold">Institution</span>
                <span className="font-bold">{applicant.college}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground font-semibold">Applied</span>
                <span className="font-bold">{applicant.appliedDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground font-semibold">AI Screen</span>
                <span className={`font-bold ${applicant.aiScreenCompleted ? "text-emerald-600" : "text-amber-600"}`}>
                  {applicant.aiScreenCompleted ? "Completed" : "Pending"}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground font-semibold block mb-1.5">Skills</span>
                <div className="flex flex-wrap gap-1.5">
                  {applicant.skills.map((s) => (
                    <span key={s} className="rounded-md border border-border/50 bg-secondary px-2 py-0.5 text-xs font-semibold text-foreground">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Transcript */}
          {applicant.transcript.length > 0 && (
            <div>
              <button
                onClick={() => setShowTranscript(!showTranscript)}
                className="flex items-center justify-between w-full text-xs font-bold text-muted-foreground hover:text-foreground cursor-pointer py-1"
              >
                <span>Interview Transcript ({applicant.transcript.length} questions)</span>
                {showTranscript ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
              </button>
              <AnimatePresence>
                {showTranscript && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 space-y-3 overflow-hidden"
                  >
                    {applicant.transcript.map((item, idx) => (
                      <div key={idx} className="rounded-xl border border-border bg-secondary/20 p-4 text-xs space-y-2">
                        <p className="font-bold text-foreground">Q{idx + 1}: {item.question}</p>
                        <p className="text-muted-foreground italic leading-relaxed border-l-2 border-primary/40 pl-3">"{item.answer}"</p>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Recruiter Actions */}
          <div className="border-t border-border/40 pt-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Recruiter Decision</h3>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add a note (optional) — e.g. 'Strong domain depth, soft skills need review'..."
              rows={3}
              className="w-full rounded-xl border border-border bg-secondary/20 p-3 text-xs outline-none resize-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
            />
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => { onAction(applicant.id, "shortlist", note); onClose(); }}
                className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-primary py-2.5 text-xs font-bold text-primary-foreground shadow-sm hover:opacity-95 cursor-pointer transition-opacity"
              >
                <CheckCircle2 className="size-3.5" /> Shortlist
              </button>
              <button
                onClick={() => { onAction(applicant.id, "message", note); onClose(); }}
                className="flex-1 flex items-center justify-center gap-1.5 rounded-xl border border-border bg-secondary/50 py-2.5 text-xs font-bold hover:bg-secondary cursor-pointer transition-colors"
              >
                <MessageSquare className="size-3.5" /> Message
              </button>
              <button
                onClick={() => { onAction(applicant.id, "reject", note); onClose(); }}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-red-200/50 bg-red-500/5 text-red-600 dark:text-red-400 px-3 py-2.5 text-xs font-bold hover:bg-red-500/10 cursor-pointer transition-colors"
              >
                <XCircle className="size-3.5" />
              </button>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
function EmployerPage() {
  const [selectedListing, setSelectedListing] = useState<string>("razorpay-fe");
  const [sortKey, setSortKey] = useState<SortKey>("score");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [filterStatus, setFilterStatus] = useState<FilterStatus>("all");
  const [filterScreened, setFilterScreened] = useState<"all" | "completed" | "pending">("all");
  const [minScore, setMinScore] = useState<number>(0);
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [drawerApplicant, setDrawerApplicant] = useState<Applicant | null>(null);
  const [localStatuses, setLocalStatuses] = useState<Record<string, Status>>({});

  const listings = LISTINGS;

  // Toggle sort
  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortKey(key); setSortDir("desc"); }
  };

  // Derived status for a candidate (local override)
  const getStatus = (a: Applicant): Status => localStatuses[a.id] ?? a.status;

  // Filtered + sorted applicants
  const rows = useMemo(() => {
    let list = [...applicants];
    if (filterStatus !== "all") list = list.filter((a) => getStatus(a) === filterStatus);
    if (filterScreened === "completed") list = list.filter((a) => a.aiScreenCompleted);
    if (filterScreened === "pending") list = list.filter((a) => !a.aiScreenCompleted);
    if (minScore > 0) list = list.filter((a) => a.aiScore >= minScore);

    list.sort((a, b) => {
      let cmp = 0;
      if (sortKey === "score") cmp = a.aiScore - b.aiScore;
      else if (sortKey === "name") cmp = a.name.localeCompare(b.name);
      else if (sortKey === "date") cmp = a.appliedDate.localeCompare(b.appliedDate);
      return sortDir === "asc" ? cmp : -cmp;
    });
    return list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterStatus, filterScreened, minScore, sortKey, sortDir, localStatuses]);

  const toggleRow = (id: string) => {
    setSelectedRows((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (selectedRows.size === rows.length) setSelectedRows(new Set());
    else setSelectedRows(new Set(rows.map((r) => r.id)));
  };

  const handleAction = (id: string, action: "shortlist" | "reject" | "message", note: string) => {
    if (action === "shortlist") {
      setLocalStatuses((prev) => ({ ...prev, [id]: "shortlisted" }));
      toast.success("Candidate shortlisted", { description: note || "No note added." });
    } else if (action === "reject") {
      setLocalStatuses((prev) => ({ ...prev, [id]: "rejected" }));
      toast.error("Candidate rejected", { description: note || "No note added." });
    } else {
      toast.info("Message sent to candidate.");
    }
  };

  const bulkAction = (action: "shortlist" | "reject") => {
    const updates: Record<string, Status> = {};
    selectedRows.forEach((id) => { updates[id] = action === "shortlist" ? "shortlisted" : "rejected"; });
    setLocalStatuses((prev) => ({ ...prev, ...updates }));
    toast.success(`${selectedRows.size} candidates ${action === "shortlist" ? "shortlisted" : "rejected"}.`);
    setSelectedRows(new Set());
  };

  const exportCSV = () => {
    const header = "Name,College,AI Score,Communication,Domain,Problem Solving,Status,Applied Date";
    const selected = rows.filter((r) => selectedRows.has(r.id));
    const csvRows = selected.map((r) =>
      `"${r.name}","${r.college}",${r.aiScore},${r.rubric.communication},${r.rubric.domain},${r.rubric.problemSolving},"${getStatus(r)}","${r.appliedDate}"`
    );
    const blob = new Blob([header + "\n" + csvRows.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "applicants-export.csv"; a.click();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${selected.length} rows as CSV.`);
  };

  const screenedCount = applicants.filter((a) => a.aiScreenCompleted).length;
  const avgScore = Math.round(applicants.filter((a) => a.aiScreenCompleted).reduce((s, a) => s + a.aiScore, 0) / screenedCount);
  const shortlistedCount = applicants.filter((a) => getStatus(a) === "shortlisted" || getStatus(a) === "interview" || getStatus(a) === "selected").length;

  const SortIcon = ({ k }: { k: SortKey }) =>
    sortKey === k ? (sortDir === "desc" ? <ChevronDown className="size-3" /> : <ChevronUp className="size-3" />) : <ArrowUpDown className="size-3 opacity-40" />;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between">
      <div>
        <Nav />
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-10 pt-10 pb-16">

          {/* ── Header ── */}
          <div className="border-b border-border/40 pb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-primary">Employer Portal</span>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">Razorpay Hiring Dashboard</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                3 active listings · {applicants.length} total applicants · {screenedCount} AI-screened reviews
              </p>
            </div>
            <Link
              to="/post-job"
              className="flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground shadow-md shadow-primary/20 hover:opacity-95 cursor-pointer"
            >
              <Plus className="size-4" /> Post New Internship
            </Link>
          </div>

          {/* ── Analytics Strip ── */}
          <div className="mt-8 grid gap-4 grid-cols-2 md:grid-cols-4">
            {[
              { label: "Total Applicants", val: applicants.length, icon: Users },
              { label: "AI Screens Done", val: screenedCount, icon: BarChart3 },
              { label: "Avg. AI Score", val: avgScore, icon: TrendingUp, suffix: "%" },
              { label: "Shortlisted", val: shortlistedCount, icon: CheckCircle2 },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl border border-border bg-card p-5 flex items-center justify-between shadow-sm">
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{s.label}</p>
                  <p className="mt-2 font-mono text-3xl font-black text-primary leading-none">
                    <StatCounter value={s.val} />{s.suffix}
                  </p>
                </div>
                <div className="grid size-9 place-items-center rounded-xl bg-secondary border border-border/60 text-muted-foreground">
                  <s.icon className="size-4.5" />
                </div>
              </div>
            ))}
          </div>

          {/* ── Listings Grid ── */}
          <div className="mt-10">
            <h2 className="text-xl font-extrabold tracking-tight mb-4">Posted Listings</h2>
            <div className="grid gap-4 md:grid-cols-3">
              {listings.map((l) => (
                <button
                  key={l.id}
                  onClick={() => setSelectedListing(l.id)}
                  className={`rounded-2xl border p-5 text-left transition-all cursor-pointer ${
                    selectedListing === l.id
                      ? "border-primary bg-primary/5 shadow-sm"
                      : "border-border bg-card hover:border-primary/40 hover:bg-secondary/20"
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className={`rounded-full border px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                      l.status === "active" ? "border-emerald-200/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                      : l.status === "draft" ? "border-amber-200/50 bg-amber-500/10 text-amber-700 dark:text-amber-400"
                      : "border-border bg-secondary text-muted-foreground"
                    }`}>
                      {l.status}
                    </span>
                    {l.status === "active" && (
                      <span className="font-mono text-[10px] text-muted-foreground">
                        {l.daysLeft}d left
                      </span>
                    )}
                  </div>
                  <h3 className="font-extrabold text-sm leading-tight">{l.role}</h3>
                  <div className="mt-3 flex gap-4 text-xs text-muted-foreground font-semibold">
                    <span className="flex items-center gap-1"><Users className="size-3.5" /> {l.applicantCount}</span>
                    <span className="flex items-center gap-1"><Eye className="size-3.5" /> {l.views}</span>
                  </div>
                  <div className="mt-3 flex gap-1.5">
                    <button
                      onClick={(e) => { e.stopPropagation(); toast.info("Applicant view already active."); }}
                      className="text-[10px] font-bold text-primary hover:underline"
                    >View applicants</button>
                    <span className="text-muted-foreground">·</span>
                    <button
                      onClick={(e) => { e.stopPropagation(); toast.info("Listing editor coming soon!"); }}
                      className="text-[10px] font-bold text-muted-foreground hover:text-foreground"
                    >Edit</button>
                    <span className="text-muted-foreground">·</span>
                    <button
                      onClick={(e) => { e.stopPropagation(); toast.info("Listing closed."); }}
                      className="text-[10px] font-bold text-muted-foreground hover:text-red-500"
                    >Close</button>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* ── Applicant Table Section ── */}
          <div className="mt-10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5 border-b border-border/40 pb-4">
              <div>
                <h2 className="text-xl font-extrabold tracking-tight">Applicant Review Table</h2>
                <p className="text-xs text-muted-foreground mt-0.5">{rows.length} candidates · {selectedRows.size > 0 ? `${selectedRows.size} selected` : "Click a row to open detailed view"}</p>
              </div>
              {/* Filters */}
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value as FilterStatus)}
                  className="rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-bold outline-none appearance-none cursor-pointer"
                >
                  <option value="all">All Statuses</option>
                  <option value="applied">Applied</option>
                  <option value="shortlisted">Shortlisted</option>
                  <option value="interview">Interviewing</option>
                  <option value="selected">Selected</option>
                  <option value="rejected">Rejected</option>
                </select>
                <select
                  value={filterScreened}
                  onChange={(e) => setFilterScreened(e.target.value as "all" | "completed" | "pending")}
                  className="rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-bold outline-none appearance-none cursor-pointer"
                >
                  <option value="all">All Screens</option>
                  <option value="completed">AI Screen Done</option>
                  <option value="pending">Screen Pending</option>
                </select>
                <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5">
                  <span className="text-xs font-bold text-muted-foreground">Score ≥</span>
                  <input
                    type="number"
                    min={0} max={100}
                    value={minScore}
                    onChange={(e) => setMinScore(Number(e.target.value))}
                    className="w-12 bg-transparent text-xs font-bold outline-none text-foreground"
                  />
                </div>
              </div>
            </div>

            {rows.length === 0 ? (
              <div className="rounded-3xl border-2 border-dashed border-border p-16 text-center flex flex-col items-center">
                <AlertCircle className="size-10 text-muted-foreground mb-4" />
                <h3 className="text-base font-bold">No applicants match your filters</h3>
                <p className="text-xs text-muted-foreground mt-1 max-w-xs">Try widening the score range or changing the status filter to show more results.</p>
                <button onClick={() => { setFilterStatus("all"); setFilterScreened("all"); setMinScore(0); }}
                  className="mt-5 rounded-lg bg-primary px-4 py-2 text-xs font-bold text-primary-foreground">
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
              <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm" style={{ minWidth: 640 }}>
                <table className="w-full text-sm">
                  <thead className="border-b border-border bg-secondary/40">
                    <tr className="text-left">
                      <th className="px-4 py-3 w-10">
                        <input
                          type="checkbox"
                          checked={selectedRows.size === rows.length && rows.length > 0}
                          onChange={toggleAll}
                          className="accent-primary cursor-pointer rounded"
                        />
                      </th>
                      <th className="px-4 py-3">
                        <button onClick={() => handleSort("name")} className="flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground cursor-pointer">
                          Candidate <SortIcon k="name" />
                        </button>
                      </th>
                      <th className="px-4 py-3">
                        <button onClick={() => handleSort("score")} className="flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground cursor-pointer">
                          AI Score <SortIcon k="score" />
                        </button>
                      </th>
                      <th className="px-4 py-3 hidden md:table-cell">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Rubric (C/D/P)</span>
                      </th>
                      <th className="px-4 py-3 hidden lg:table-cell">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Skills</span>
                      </th>
                      <th className="px-4 py-3">
                        <button onClick={() => handleSort("date")} className="flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground cursor-pointer">
                          Applied <SortIcon k="date" />
                        </button>
                      </th>
                      <th className="px-4 py-3">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Status</span>
                      </th>
                      <th className="px-4 py-3 text-right">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Actions</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <AnimatePresence initial={false}>
                      {rows.map((a, i) => (
                        <motion.tr
                          key={a.id}
                          layout
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.25, delay: i * 0.03 }}
                          onClick={() => setDrawerApplicant(a)}
                          className={`border-b border-border/60 last:border-0 hover:bg-secondary/30 cursor-pointer transition-colors ${selectedRows.has(a.id) ? "bg-primary/5" : ""}`}
                        >
                          <td className="px-4 py-3.5" onClick={(e) => e.stopPropagation()}>
                            <input
                              type="checkbox"
                              checked={selectedRows.has(a.id)}
                              onChange={() => toggleRow(a.id)}
                              className="accent-primary cursor-pointer rounded"
                            />
                          </td>
                          <td className="px-4 py-3.5">
                            <p className="font-bold text-sm text-foreground">{a.name}</p>
                            <p className="text-xs text-muted-foreground">{a.headline}</p>
                          </td>
                          <td className="px-4 py-3.5">
                            {a.aiScreenCompleted ? (
                              <div className="flex items-baseline gap-1">
                                <span className={`font-mono text-xl font-black ${SCORE_COLOR(a.aiScore)}`}>{a.aiScore}</span>
                                <span className="font-mono text-[10px] text-muted-foreground">/100</span>
                              </div>
                            ) : (
                              <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">Pending</span>
                            )}
                          </td>
                          <td className="px-4 py-3.5 hidden md:table-cell">
                            {a.aiScreenCompleted ? (
                              <div className="flex gap-1 flex-wrap">
                                <MiniRubricPip label="Comm" value={a.rubric.communication} />
                                <MiniRubricPip label="Domain" value={a.rubric.domain} />
                                <MiniRubricPip label="Problem" value={a.rubric.problemSolving} />
                              </div>
                            ) : <span className="text-muted-foreground text-xs">—</span>}
                          </td>
                          <td className="px-4 py-3.5 hidden lg:table-cell">
                            <div className="flex flex-wrap gap-1">
                              {a.skills.slice(0, 3).map((s) => (
                                <span key={s} className="rounded-md bg-secondary border border-border/50 px-1.5 py-0.5 text-[10px] font-semibold text-muted-foreground">{s}</span>
                              ))}
                            </div>
                          </td>
                          <td className="px-4 py-3.5">
                            <span className="text-xs text-muted-foreground font-semibold">{a.appliedDate}</span>
                          </td>
                          <td className="px-4 py-3.5">
                            <span className={`rounded-full border px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider whitespace-nowrap ${STATUS_STYLES[getStatus(a)]}`}>
                              {STATUS_LABELS[getStatus(a)]}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 text-right" onClick={(e) => e.stopPropagation()}>
                            <div className="flex items-center justify-end gap-1">
                              <button
                                onClick={() => { handleAction(a.id, "shortlist", ""); }}
                                className="rounded-lg bg-primary/10 text-primary border border-primary/20 px-2.5 py-1 text-[10px] font-bold hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
                              >
                                Shortlist
                              </button>
                              <button
                                onClick={() => setDrawerApplicant(a)}
                                className="rounded-lg border border-border bg-secondary/50 px-2.5 py-1 text-[10px] font-bold text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
                              >
                                View
                              </button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
              </div>
            )}

          </div>

          {/* ── Advisory Footer ── */}
          <div className="mt-6 flex gap-3 items-start rounded-2xl border border-primary/20 bg-primary/5 p-4">
            <Shield className="size-5 text-primary shrink-0 mt-0.5" />
            <p className="text-[12px] leading-relaxed text-muted-foreground">
              <span className="font-bold text-foreground">AI scores are advisory, not deterministic.</span> Every score comes with a full interview transcript and category rubric breakdown so your team can verify the reasoning. Final hire/reject decisions always remain with your organisation.
            </p>
          </div>
        </div>
      </div>

      <Footer />

      {/* ── Bulk Action Bar ── */}
      <AnimatePresence>
        {selectedRows.size > 0 && (
          <motion.div
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 260 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 rounded-2xl border border-border bg-card px-5 py-3.5 shadow-2xl"
          >
            <span className="font-mono text-xs font-bold text-muted-foreground">
              {selectedRows.size} selected
            </span>
            <div className="h-4 w-px bg-border" />
            <button
              onClick={() => bulkAction("shortlist")}
              className="rounded-lg bg-primary px-4 py-2 text-xs font-bold text-primary-foreground hover:opacity-90 cursor-pointer"
            >
              Bulk Shortlist
            </button>
            <button
              onClick={() => bulkAction("reject")}
              className="rounded-lg border border-red-200/50 bg-red-500/10 text-red-600 dark:text-red-400 px-4 py-2 text-xs font-bold hover:bg-red-500/20 cursor-pointer"
            >
              Bulk Reject
            </button>
            <button
              onClick={exportCSV}
              className="flex items-center gap-1.5 rounded-lg border border-border bg-secondary/50 px-4 py-2 text-xs font-bold text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <Download className="size-3.5" /> Export CSV
            </button>
            <button
              onClick={() => setSelectedRows(new Set())}
              className="rounded-lg p-2 hover:bg-secondary text-muted-foreground cursor-pointer"
            >
              <X className="size-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Applicant Detail Drawer ── */}
      <AnimatePresence>
        {drawerApplicant && (
          <ApplicantDrawer
            applicant={drawerApplicant}
            onClose={() => setDrawerApplicant(null)}
            onAction={handleAction}
          />
        )}
      </AnimatePresence>
    </div>
  );
}


