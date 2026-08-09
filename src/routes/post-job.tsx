import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { MagneticButton } from "@/components/site/MagneticButton";
import { toast } from "sonner";
import confetti from "canvas-confetti";
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Check,
  Plus,
  X,
  Shield,
  HelpCircle,
  Briefcase,
  FileText,
  Video,
  Eye,
  AlertCircle,
  Bold,
  Italic,
  List,
} from "lucide-react";

export const Route = createFileRoute("/post-job")({
  head: () => ({
    meta: [
      { title: "Post a New Opportunity — SANKALP" },
      { name: "description", content: "Post an internship or job, configure AI-powered screening interviews, and filter candidates automatically." },
    ],
  }),
  component: PostJobPage,
});

// ── Types & Autocomplete ─────────────────────────────────────────────────────
const CATEGORIES = ["Engineering", "Design", "Marketing", "Data", "Operations", "Finance"];
const CITIES = ["Bengaluru", "Mumbai", "Noida", "Gurugram", "Hyderabad", "Delhi", "Chennai", "Pune"];

// ── Motion Variants ──────────────────────────────────────────────────────────
const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 80 : -80,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as const },
  },
  exit: (dir: number) => ({
    x: dir < 0 ? 80 : -80,
    opacity: 0,
    transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

const shakeVariants = {
  shake: {
    x: [0, -6, 6, -6, 6, 0],
    transition: { duration: 0.35 },
  },
  normal: { x: 0 },
};

// ── Input Field Component with Shake ──────────────────────────────────────────
function FormField({
  label,
  required,
  error,
  shake,
  children,
  ...props
}: {
  label: string;
  required?: boolean;
  error?: string;
  shake?: boolean;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      animate={shake ? "shake" : "normal"}
      variants={shakeVariants}
      className="space-y-1.5"
    >
      <label className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {error && <p className="text-xs font-semibold text-red-500 mt-1 flex items-center gap-1"><AlertCircle className="size-3" /> {error}</p>}
    </motion.div>
  );
}

// ── Simple Custom Rich-Text Mock ──────────────────────────────────────────────
function MockRichTextEditor({
  value,
  onChange,
  onBlur,
  error,
}: {
  value: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  error?: string;
}) {
  const [editorVal, setEditorVal] = useState(value);
  const editorRef = useRef<HTMLTextAreaElement>(null);

  const applyFormat = (tag: "bold" | "italic" | "bullet") => {
    const txt = editorRef.current;
    if (!txt) return;

    const start = txt.selectionStart;
    const end = txt.selectionEnd;
    const selection = txt.value.substring(start, end);

    let replacement = "";
    if (tag === "bold") replacement = `**${selection || "bold text"}**`;
    else if (tag === "italic") replacement = `*${selection || "italic text"}*`;
    else if (tag === "bullet") replacement = `\n- ${selection || "list item"}`;

    const newVal = txt.value.substring(0, start) + replacement + txt.value.substring(end);
    setEditorVal(newVal);
    onChange(newVal);
    txt.focus();
  };

  return (
    <div className={`rounded-xl border bg-secondary/20 overflow-hidden transition-all ${error ? "border-red-400" : "border-border focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/20"}`}>
      {/* Editor toolbar */}
      <div className="flex items-center gap-1 border-b border-border bg-secondary/40 px-3 py-1.5">
        <button
          type="button"
          onClick={() => applyFormat("bold")}
          className="p-1 rounded hover:bg-secondary text-muted-foreground hover:text-foreground cursor-pointer"
          title="Bold"
        >
          <Bold className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => applyFormat("italic")}
          className="p-1 rounded hover:bg-secondary text-muted-foreground hover:text-foreground cursor-pointer"
          title="Italic"
        >
          <Italic className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => applyFormat("bullet")}
          className="p-1 rounded hover:bg-secondary text-muted-foreground hover:text-foreground cursor-pointer"
          title="Bullet List"
        >
          <List className="size-4" />
        </button>
      </div>
      <textarea
        ref={editorRef}
        rows={6}
        value={editorVal}
        onBlur={onBlur}
        onChange={(e) => {
          setEditorVal(e.target.value);
          onChange(e.target.value);
        }}
        placeholder="Enter role responsibilities, ideal candidate path..."
        className="w-full bg-transparent px-4 py-3 text-sm outline-none resize-none"
      />
    </div>
  );
}

// ── Tag Based Input ───────────────────────────────────────────────────────────
function TagInput({
  tags,
  onChange,
  placeholder,
}: {
  tags: string[];
  onChange: (t: string[]) => void;
  placeholder: string;
}) {
  const [val, setVal] = useState("");

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const clean = val.trim();
      if (clean && !tags.includes(clean)) {
        onChange([...tags, clean]);
        setVal("");
      }
    }
  };

  const removeTag = (index: number) => {
    onChange(tags.filter((_, i) => i !== index));
  };

  return (
    <div className="rounded-xl border border-border bg-secondary/20 p-2.5 space-y-2">
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          <AnimatePresence>
            {tags.map((t, idx) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="inline-flex items-center gap-1 rounded-md border border-border/50 bg-card px-2 py-0.5 text-xs font-semibold text-foreground"
              >
                {t}
                <button
                  type="button"
                  onClick={() => removeTag(idx)}
                  className="rounded-full hover:bg-secondary text-muted-foreground hover:text-foreground p-0.5 cursor-pointer"
                >
                  <X className="size-3" />
                </button>
              </motion.span>
            ))}
          </AnimatePresence>
        </div>
      )}
      <input
        type="text"
        value={val}
        onChange={(e) => setVal(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm outline-none px-1.5 py-1"
      />
    </div>
  );
}

// ── Tooltip Component ─────────────────────────────────────────────────────────
function Tooltip({ content }: { content: string }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative inline-block ml-1">
      <button
        type="button"
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
        onClick={() => setShow(!show)}
        className="text-muted-foreground hover:text-foreground cursor-pointer focus:outline-none"
      >
        <HelpCircle className="size-3.5" />
      </button>
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 z-30 mb-2 w-48 rounded-lg border border-border bg-card p-2 text-[10px] font-semibold text-foreground shadow-lg leading-relaxed text-center"
          >
            {content}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Main Page Component ───────────────────────────────────────────────────────
function PostJobPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2 | 3 | "review">(1);
  const [direction, setDirection] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form States
  const [roleTitle, setRoleTitle] = useState("");
  const [category, setCategory] = useState("");
  const [workType, setWorkType] = useState<"full-time" | "part-time">("full-time");
  const [locationType, setLocationType] = useState<"remote" | "on-site" | "hybrid">("remote");
  const [city, setCity] = useState("");
  const [openings, setOpenings] = useState("");
  const [deadline, setDeadline] = useState("");

  const [stipendType, setStipendType] = useState<"paid" | "unpaid">("paid");
  const [stipendMin, setStipendMin] = useState("");
  const [stipendMax, setStipendMax] = useState("");
  const [duration, setDuration] = useState("");
  const [description, setDescription] = useState("");
  const [requirements, setRequirements] = useState<string[]>([]);
  const [niceToHave, setNiceToHave] = useState<string[]>([]);
  const [aboutCompany, setAboutCompany] = useState(
    "Razorpay is a leading fintech platform in India, enabling businesses to accept, process and disburse payments."
  );

  const [requireAIScreening, setRequireAIScreening] = useState(true);
  const [customQuestions, setCustomQuestions] = useState<string[]>([""]);
  const [antiCheatingTab, setAntiCheatingTab] = useState(true);
  const [antiCheatingPresence, setAntiCheatingPresence] = useState(true);
  const [publishStatus, setPublishStatus] = useState<"active" | "draft">("active");

  // Autocomplete suggestions
  const [citySuggestions, setCitySuggestions] = useState<string[]>([]);
  const [showCitySuggestions, setShowCitySuggestions] = useState(false);

  // Errors & Shaking
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [shakingFields, setShakingFields] = useState<Record<string, boolean>>({});

  // Handle City Input
  const handleCityInput = (v: string) => {
    setCity(v);
    if (v.length > 1) {
      const matches = CITIES.filter((c) => c.toLowerCase().includes(v.toLowerCase()));
      setCitySuggestions(matches);
      setShowCitySuggestions(true);
    } else {
      setShowCitySuggestions(false);
    }
  };

  // Inline Validation on Blur
  const validateField = (field: string, val: any) => {
    const errs = { ...errors };
    if (field === "roleTitle" && !val?.trim()) errs.roleTitle = "Role title is required";
    else if (field === "roleTitle") delete errs.roleTitle;

    if (field === "category" && !val) errs.category = "Please select a category";
    else if (field === "category") delete errs.category;

    if (field === "city" && (locationType === "on-site" || locationType === "hybrid") && !val?.trim()) {
      errs.city = "Location city is required";
    } else if (field === "city") {
      delete errs.city;
    }

    if (field === "openings" && (!val || Number(val) <= 0)) errs.openings = "Must be greater than 0";
    else if (field === "openings") delete errs.openings;

    if (field === "deadline" && !val) errs.deadline = "Application deadline is required";
    else if (field === "deadline") delete errs.deadline;

    if (field === "stipend" && stipendType === "paid" && (!stipendMin || !stipendMax || Number(stipendMin) > Number(stipendMax))) {
      errs.stipend = "Enter a valid stipend range";
    } else if (field === "stipend") {
      delete errs.stipend;
    }

    if (field === "duration" && !val) errs.duration = "Select duration";
    else if (field === "duration") delete errs.duration;

    if (field === "description" && !val?.trim()) errs.description = "Role description is required";
    else if (field === "description") delete errs.description;

    setErrors(errs);
  };

  // Trigger shake on field
  const triggerShake = (field: string) => {
    setShakingFields((prev) => ({ ...prev, [field]: true }));
    setTimeout(() => {
      setShakingFields((prev) => ({ ...prev, [field]: false }));
    }, 400);
  };

  // Step 1 Next validation
  const handleStep1Next = () => {
    let valid = true;
    const errs: Record<string, string> = {};

    if (!roleTitle.trim()) { errs.roleTitle = "Role title is required"; triggerShake("roleTitle"); valid = false; }
    if (!category) { errs.category = "Please select a category"; triggerShake("category"); valid = false; }
    if ((locationType === "on-site" || locationType === "hybrid") && !city.trim()) {
      errs.city = "Location city is required"; triggerShake("city"); valid = false;
    }
    if (!openings || Number(openings) <= 0) { errs.openings = "Must be greater than 0"; triggerShake("openings"); valid = false; }
    if (!deadline) { errs.deadline = "Application deadline is required"; triggerShake("deadline"); valid = false; }

    setErrors(errs);
    if (valid) {
      setDirection(1);
      setStep(2);
    }
  };

  // Step 2 Next validation
  const handleStep2Next = () => {
    let valid = true;
    const errs: Record<string, string> = {};

    if (stipendType === "paid") {
      if (!stipendMin || !stipendMax || Number(stipendMin) > Number(stipendMax)) {
        errs.stipend = "Enter a valid stipend range"; triggerShake("stipend"); valid = false;
      }
    }
    if (!duration) { errs.duration = "Select duration"; triggerShake("duration"); valid = false; }
    if (!description.trim()) { errs.description = "Description is required"; triggerShake("description"); valid = false; }

    setErrors(errs);
    if (valid) {
      setDirection(1);
      setStep(3);
    }
  };

  const handlePublish = () => {
    setDirection(1);
    setStep("review");
  };

  const confirmPublish = async () => {
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsSubmitting(false);

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    toast.success("Your listing is live!", {
      description: "You can track applicants on the Employer Dashboard."
    });

    setTimeout(() => {
      navigate({ to: "/employer" });
    }, 1200);
  };

  // Custom question helpers
  const handleAddQuestion = () => {
    if (customQuestions.length < 3) {
      setCustomQuestions([...customQuestions, ""]);
    }
  };

  const handleRemoveQuestion = (idx: number) => {
    setCustomQuestions(customQuestions.filter((_, i) => i !== idx));
  };

  const handleQuestionChange = (v: string, idx: number) => {
    const list = [...customQuestions];
    list[idx] = v;
    setCustomQuestions(list);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between">
      <div>
        <Nav />
        <div className="mx-auto max-w-3xl px-6 py-12">
          {/* Header */}
          <div className="border-b border-border/40 pb-6 flex items-center justify-between">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-primary">Opportunity Composer</span>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Post a new opportunity</h1>
            </div>
            <Link to="/employer" className="text-xs font-bold text-muted-foreground hover:text-foreground cursor-pointer transition-colors">
              Cancel
            </Link>
          </div>

          {/* Step Progress Tracker */}
          {step !== "review" && (
            <div className="mt-8 grid grid-cols-3 gap-2 relative">
              {[
                { s: 1, label: "Basic Details", icon: Briefcase },
                { s: 2, label: "Role Details", icon: FileText },
                { s: 3, label: "Screening Settings", icon: Video },
              ].map(({ s, label, icon: Icon }) => {
                const active = step === s;
                const completed = step > s;
                return (
                  <div
                    key={s}
                    className={`flex flex-col gap-2 rounded-2xl border p-4 transition-all ${
                      active ? "border-primary bg-primary/5 shadow-sm" : completed ? "border-emerald-500/20 bg-emerald-500/5 text-emerald-700 dark:text-emerald-400" : "border-border bg-card text-muted-foreground"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className={`grid size-7 place-items-center rounded-lg border text-xs font-bold ${
                        active ? "bg-primary border-primary/20 text-white" : completed ? "bg-emerald-500 border-emerald-500 text-white" : "bg-secondary border-border"
                      }`}>
                        {completed ? <Check className="size-4" /> : s}
                      </div>
                      <Icon className="size-4 opacity-60" />
                    </div>
                    <span className="text-xs font-extrabold tracking-tight mt-1">{label}</span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Form Wizard Viewport */}
          <div className="mt-8 overflow-hidden relative min-h-[480px]">
            <AnimatePresence mode="wait" custom={direction}>
              {step === 1 && (
                <motion.div
                  key="step-1"
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="space-y-6"
                >
                  <FormField label="Role Title" required error={errors.roleTitle} shake={shakingFields.roleTitle}>
                    <input
                      type="text"
                      placeholder="e.g. Software Engineer Intern"
                      value={roleTitle}
                      onBlur={() => validateField("roleTitle", roleTitle)}
                      onChange={(e) => setRoleTitle(e.target.value)}
                      className={`w-full rounded-xl border bg-secondary/30 px-4 py-2.5 text-sm outline-none transition-all focus:ring-2 focus:ring-primary/20 ${errors.roleTitle ? "border-red-400" : "border-border focus:border-primary/50"}`}
                    />
                  </FormField>

                  <FormField label="Category / Domain" required error={errors.category} shake={shakingFields.category}>
                    <select
                      value={category}
                      onBlur={() => validateField("category", category)}
                      onChange={(e) => setCategory(e.target.value)}
                      className={`w-full rounded-xl border bg-secondary/30 px-4 py-2.5 text-sm outline-none appearance-none cursor-pointer focus:ring-2 focus:ring-primary/20 ${errors.category ? "border-red-400" : "border-border focus:border-primary/50"}`}
                    >
                      <option value="">Select Domain…</option>
                      {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </FormField>

                  <FormField label="Work Type">
                    <div className="grid grid-cols-2 gap-1 rounded-xl bg-secondary p-1 relative max-w-xs">
                      {(["full-time", "part-time"] as const).map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setWorkType(t)}
                          className={`relative z-10 rounded-lg py-1.5 text-xs font-bold capitalize transition-colors cursor-pointer ${workType === t ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </FormField>

                  <FormField label="Location Type">
                    <div className="flex gap-2">
                      {(["remote", "on-site", "hybrid"] as const).map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => {
                            setLocationType(t);
                            if (t === "remote") setCity("");
                          }}
                          className={`rounded-xl border px-4 py-2 text-xs font-bold capitalize transition-all cursor-pointer ${
                            locationType === t ? "border-primary bg-primary/5 text-primary" : "border-border bg-card hover:bg-secondary/40 text-muted-foreground"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </FormField>

                  {(locationType === "on-site" || locationType === "hybrid") && (
                    <FormField label="City / Location" required error={errors.city} shake={shakingFields.city}>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="Start typing city name…"
                          value={city}
                          onBlur={() => validateField("city", city)}
                          onChange={(e) => handleCityInput(e.target.value)}
                          onFocus={() => city.length > 1 && setShowCitySuggestions(true)}
                          className={`w-full rounded-xl border bg-secondary/30 px-4 py-2.5 text-sm outline-none transition-all focus:ring-2 focus:ring-primary/20 ${errors.city ? "border-red-400" : "border-border focus:border-primary/50"}`}
                        />
                        <AnimatePresence>
                          {showCitySuggestions && citySuggestions.length > 0 && (
                            <motion.div
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              className="absolute top-full left-0 right-0 z-20 mt-1 rounded-xl border border-border bg-card shadow-card overflow-hidden"
                            >
                              {citySuggestions.map((c) => (
                                <button
                                  key={c}
                                  type="button"
                                  onMouseDown={() => { setCity(c); setShowCitySuggestions(false); }}
                                  className="w-full px-4 py-2.5 text-left text-xs font-semibold hover:bg-secondary transition-colors cursor-pointer"
                                >
                                  {c}
                                </button>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </FormField>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <FormField label="Number of Openings" required error={errors.openings} shake={shakingFields.openings}>
                      <input
                        type="number"
                        min={1}
                        placeholder="e.g. 3"
                        value={openings}
                        onBlur={() => validateField("openings", openings)}
                        onChange={(e) => setOpenings(e.target.value)}
                        className={`w-full rounded-xl border bg-secondary/30 px-4 py-2.5 text-sm outline-none transition-all focus:ring-2 focus:ring-primary/20 ${errors.openings ? "border-red-400" : "border-border focus:border-primary/50"}`}
                      />
                    </FormField>

                    <FormField label="Application Deadline" required error={errors.deadline} shake={shakingFields.deadline}>
                      <input
                        type="date"
                        value={deadline}
                        onBlur={() => validateField("deadline", deadline)}
                        onChange={(e) => setDeadline(e.target.value)}
                        className={`w-full rounded-xl border bg-secondary/30 px-4 py-2.5 text-sm outline-none transition-all focus:ring-2 focus:ring-primary/20 ${errors.deadline ? "border-red-400" : "border-border focus:border-primary/50"}`}
                      />
                    </FormField>
                  </div>

                  <div className="flex justify-end pt-4 border-t border-border/40">
                    <button
                      onClick={handleStep1Next}
                      className="flex items-center gap-1.5 rounded-xl bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground hover:opacity-95 shadow-sm shadow-primary/25 cursor-pointer"
                    >
                      Next step <ArrowRight className="size-3.5" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step-2"
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Stipend Range</label>
                      <label className="flex items-center gap-1.5 cursor-pointer text-xs font-bold text-muted-foreground select-none">
                        <input
                          type="checkbox"
                          checked={stipendType === "unpaid"}
                          onChange={(e) => setStipendType(e.target.checked ? "unpaid" : "paid")}
                          className="accent-primary rounded cursor-pointer"
                        />
                        Unpaid
                      </label>
                    </div>
                    {stipendType === "paid" ? (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="grid grid-cols-2 gap-4"
                      >
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground">₹</span>
                          <input
                            type="number"
                            placeholder="Min stipend"
                            value={stipendMin}
                            onBlur={() => validateField("stipend", null)}
                            onChange={(e) => setStipendMin(e.target.value)}
                            className={`w-full rounded-xl border bg-secondary/30 pl-8 pr-4 py-2.5 text-sm outline-none transition-all focus:ring-2 focus:ring-primary/20 ${errors.stipend ? "border-red-400" : "border-border focus:border-primary/50"}`}
                          />
                        </div>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground">₹</span>
                          <input
                            type="number"
                            placeholder="Max stipend"
                            value={stipendMax}
                            onBlur={() => validateField("stipend", null)}
                            onChange={(e) => setStipendMax(e.target.value)}
                            className={`w-full rounded-xl border bg-secondary/30 pl-8 pr-4 py-2.5 text-sm outline-none transition-all focus:ring-2 focus:ring-primary/20 ${errors.stipend ? "border-red-400" : "border-border focus:border-primary/50"}`}
                          />
                        </div>
                      </motion.div>
                    ) : (
                      <div className="rounded-xl border border-border bg-secondary/20 p-3 text-xs font-semibold text-muted-foreground">
                        This opportunity is unpaid. Unpaid roles will be disclosed directly.
                      </div>
                    )}
                    {errors.stipend && <p className="text-xs font-semibold text-red-500 mt-1 flex items-center gap-1"><AlertCircle className="size-3" /> {errors.stipend}</p>}
                  </div>

                  <FormField label="Duration" required error={errors.duration} shake={shakingFields.duration}>
                    <select
                      value={duration}
                      onBlur={() => validateField("duration", duration)}
                      onChange={(e) => setDuration(e.target.value)}
                      className={`w-full rounded-xl border bg-secondary/30 px-4 py-2.5 text-sm outline-none appearance-none cursor-pointer focus:ring-2 focus:ring-primary/20 ${errors.duration ? "border-red-400" : "border-border focus:border-primary/50"}`}
                    >
                      <option value="">Select duration…</option>
                      {["1 month", "2 months", "3 months", "6 months", "1 year"].map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </FormField>

                  <FormField label="Job Description (Markdown format support)" required error={errors.description} shake={shakingFields.description}>
                    <MockRichTextEditor
                      value={description}
                      onChange={(v) => setDescription(v)}
                      onBlur={() => validateField("description", description)}
                      error={errors.description}
                    />
                  </FormField>

                  <FormField label="Requirements / Skills Needed">
                    <TagInput
                      tags={requirements}
                      onChange={(t) => setRequirements(t)}
                      placeholder="Add tech skill or requirement, e.g. React, and press Enter…"
                    />
                  </FormField>

                  <FormField label="Nice-to-Have Skills">
                    <TagInput
                      tags={niceToHave}
                      onChange={(t) => setNiceToHave(t)}
                      placeholder="Add preference, e.g. Figma, and press Enter…"
                    />
                  </FormField>

                  <FormField label="About the Company">
                    <textarea
                      rows={3}
                      value={aboutCompany}
                      onChange={(e) => setAboutCompany(e.target.value)}
                      className="w-full rounded-xl border border-border bg-secondary/30 px-4 py-2.5 text-sm outline-none resize-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20"
                    />
                  </FormField>

                  <div className="flex justify-between pt-4 border-t border-border/40">
                    <button
                      onClick={() => { setDirection(-1); setStep(1); }}
                      className="flex items-center gap-1.5 rounded-xl border border-border bg-secondary/50 px-5 py-2.5 text-xs font-bold text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
                    >
                      <ArrowLeft className="size-3.5" /> Back
                    </button>
                    <button
                      onClick={handleStep2Next}
                      className="flex items-center gap-1.5 rounded-xl bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground hover:opacity-95 shadow-sm shadow-primary/25 cursor-pointer"
                    >
                      Next step <ArrowRight className="size-3.5" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step-3"
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="space-y-6"
                >
                  {/* AI Interview Toggle Container */}
                  <div className="rounded-2xl border border-border bg-card p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-sm font-bold flex items-center gap-1.5">
                          Require AI Interview as first-round screening
                        </h3>
                        <p className="text-xs text-muted-foreground mt-0.5">Filter candidates automatically using an advisory screening rubric.</p>
                      </div>
                      {/* Large prominent spring toggle */}
                      <button
                        type="button"
                        onClick={() => setRequireAIScreening(!requireAIScreening)}
                        className={`w-12 h-6.5 rounded-full p-1 relative flex items-center cursor-pointer transition-colors ${requireAIScreening ? "bg-primary" : "bg-muted"}`}
                      >
                        <motion.div
                          layout
                          transition={{ type: "spring", stiffness: 450, damping: 25 }}
                          className="size-4.5 rounded-full bg-card shadow"
                          style={{ marginLeft: requireAIScreening ? "auto" : "0" }}
                        />
                      </button>
                    </div>

                    <AnimatePresence>
                      {requireAIScreening ? (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden space-y-4 pt-4 border-t border-border/60"
                        >
                          <div className="grid grid-cols-2 gap-4">
                            <div className="rounded-xl border border-border bg-secondary/20 p-3.5 text-xs leading-relaxed space-y-1">
                              <p className="font-bold text-foreground">⏱ Candidate Effort</p>
                              <p className="text-muted-foreground">~15 minutes duration</p>
                            </div>
                            <div className="rounded-xl border border-border bg-secondary/20 p-3.5 text-xs leading-relaxed space-y-1">
                              <p className="font-bold text-foreground">📋 Interview Content</p>
                              <p className="text-muted-foreground">8 structured domain questions</p>
                            </div>
                          </div>

                          {/* Custom Screening Questions */}
                          <div className="space-y-3">
                            <div className="flex justify-between items-center">
                              <label className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Custom questions (Optional, max 3)</label>
                              {customQuestions.length < 3 && (
                                <button
                                  type="button"
                                  onClick={handleAddQuestion}
                                  className="flex items-center gap-1 text-[10px] font-bold text-primary hover:underline cursor-pointer"
                                >
                                  <Plus className="size-3" /> Add question
                                </button>
                              )}
                            </div>
                            <div className="space-y-2">
                              {customQuestions.map((q, idx) => (
                                <motion.div
                                  key={idx}
                                  initial={{ opacity: 0, y: -4 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  className="flex gap-2"
                                >
                                  <input
                                    type="text"
                                    placeholder={`e.g. Tell us about a database structure you optimized...`}
                                    value={q}
                                    onChange={(e) => handleQuestionChange(e.target.value, idx)}
                                    className="flex-1 rounded-xl border border-border bg-secondary/30 px-4 py-2 text-xs outline-none focus:border-primary/50"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveQuestion(idx)}
                                    className="rounded-lg border border-border hover:border-red-400 p-2 text-muted-foreground hover:text-red-500 cursor-pointer"
                                  >
                                    <X className="size-4" />
                                  </button>
                                </motion.div>
                              ))}
                            </div>
                          </div>

                          {/* Anti Cheating Panel */}
                          <div className="space-y-2.5">
                            <label className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Anti-Cheating Guardrails</label>
                            <div className="grid gap-2.5">
                              <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-semibold">
                                <input
                                  type="checkbox"
                                  checked={antiCheatingTab}
                                  onChange={(e) => setAntiCheatingTab(e.target.checked)}
                                  className="accent-primary rounded cursor-pointer"
                                />
                                Tab-switch detection
                                <Tooltip content="Flags the candidate scorecard if they switch browser tabs or application windows during the screening session." />
                              </label>

                              <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-semibold">
                                <input
                                  type="checkbox"
                                  checked={antiCheatingPresence}
                                  onChange={(e) => setAntiCheatingPresence(e.target.checked)}
                                  className="accent-primary rounded cursor-pointer"
                                />
                                Focus presence monitoring
                                <Tooltip content="Requires continuous page focus and tracks idle focus durations to log potential distractions." />
                              </label>
                            </div>
                          </div>

                          {/* Responsible AI Notice */}
                          <div className="flex gap-3 items-start rounded-xl border border-primary/20 bg-primary/5 p-3.5">
                            <Shield className="size-4.5 text-primary shrink-0 mt-0.5" />
                            <p className="text-[11px] leading-relaxed text-muted-foreground">
                              <span className="font-bold text-foreground">Mandatory disclosure.</span> Candidates will be informed this is an AI-conducted interview. Results are advisory — your team makes the final hiring decision.
                            </p>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="rounded-xl border border-border bg-secondary/10 p-3 text-xs font-semibold text-muted-foreground"
                        >
                          Candidates apply directly, no screening step.
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Posting Mode Radio */}
                  <div className="rounded-2xl border border-border bg-card p-5 space-y-3">
                    <label className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Posting Status</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2.5 cursor-pointer text-xs font-semibold">
                        <input
                          type="radio"
                          name="pub-status"
                          checked={publishStatus === "active"}
                          onChange={() => setPublishStatus("active")}
                          className="accent-primary cursor-pointer"
                        />
                        Active immediately after posting
                      </label>
                      <label className="flex items-center gap-2.5 cursor-pointer text-xs font-semibold">
                        <input
                          type="radio"
                          name="pub-status"
                          checked={publishStatus === "draft"}
                          onChange={() => setPublishStatus("draft")}
                          className="accent-primary cursor-pointer"
                        />
                        Save as draft
                      </label>
                    </div>
                  </div>

                  <div className="flex justify-between pt-4 border-t border-border/40">
                    <button
                      onClick={() => { setDirection(-1); setStep(2); }}
                      className="flex items-center gap-1.5 rounded-xl border border-border bg-secondary/50 px-5 py-2.5 text-xs font-bold text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
                    >
                      <ArrowLeft className="size-3.5" /> Back
                    </button>
                    <button
                      onClick={handlePublish}
                      className="flex items-center gap-1.5 rounded-xl bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground hover:opacity-95 shadow-sm shadow-primary/25 cursor-pointer"
                    >
                      Publish Listing <ArrowRight className="size-3.5" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === "review" && (
                <motion.div
                  key="review-step"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="space-y-6"
                >
                  <div className="rounded-3xl border border-border bg-card p-6 shadow-elevated space-y-6">
                    <div>
                      <h2 className="text-xl font-extrabold tracking-tight">Review Listing Summary</h2>
                      <p className="text-xs text-muted-foreground mt-0.5">Please confirm the details below before publishing.</p>
                    </div>

                    {/* Section 1: Basics */}
                    <div className="border-t border-border/60 pt-4 space-y-2">
                      <div className="flex justify-between items-baseline">
                        <h3 className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">1. Basic Details</h3>
                        <button onClick={() => setStep(1)} className="text-xs font-bold text-primary hover:underline">Edit</button>
                      </div>
                      <div className="grid grid-cols-2 gap-y-1.5 text-xs font-semibold text-foreground">
                        <div className="text-muted-foreground font-medium">Role Title</div>
                        <div>{roleTitle}</div>
                        <div className="text-muted-foreground font-medium">Category</div>
                        <div>{category}</div>
                        <div className="text-muted-foreground font-medium">Work Type</div>
                        <div className="capitalize">{workType}</div>
                        <div className="text-muted-foreground font-medium">Location</div>
                        <div className="capitalize">{locationType} {city ? `(${city})` : ""}</div>
                        <div className="text-muted-foreground font-medium">Openings</div>
                        <div>{openings}</div>
                        <div className="text-muted-foreground font-medium">Deadline</div>
                        <div>{deadline}</div>
                      </div>
                    </div>

                    {/* Section 2: Role Details */}
                    <div className="border-t border-border/60 pt-4 space-y-2">
                      <div className="flex justify-between items-baseline">
                        <h3 className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">2. Role Details</h3>
                        <button onClick={() => setStep(2)} className="text-xs font-bold text-primary hover:underline">Edit</button>
                      </div>
                      <div className="grid grid-cols-2 gap-y-1.5 text-xs font-semibold text-foreground">
                        <div className="text-muted-foreground font-medium">Stipend</div>
                        <div>{stipendType === "unpaid" ? "Unpaid" : `₹${Number(stipendMin).toLocaleString()} - ₹${Number(stipendMax).toLocaleString()} /mo`}</div>
                        <div className="text-muted-foreground font-medium">Duration</div>
                        <div>{duration}</div>
                        <div className="text-muted-foreground font-medium">Requirements</div>
                        <div>{requirements.join(", ") || "None"}</div>
                      </div>
                    </div>

                    {/* Section 3: Screening Details */}
                    <div className="border-t border-border/60 pt-4 space-y-2">
                      <div className="flex justify-between items-baseline">
                        <h3 className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">3. Screening & Status</h3>
                        <button onClick={() => setStep(3)} className="text-xs font-bold text-primary hover:underline">Edit</button>
                      </div>
                      <div className="grid grid-cols-2 gap-y-1.5 text-xs font-semibold text-foreground">
                        <div className="text-muted-foreground font-medium">AI Screening</div>
                        <div>{requireAIScreening ? "Required (~15 min, 8 questions)" : "Disabled (Direct application)"}</div>
                        <div className="text-muted-foreground font-medium">Anti-Cheating</div>
                        <div>{requireAIScreening ? `${antiCheatingTab ? "Tab-switch" : ""} ${antiCheatingPresence ? "Focus-presence" : ""}` : "N/A"}</div>
                        <div className="text-muted-foreground font-medium">Publish Status</div>
                        <div className="capitalize">{publishStatus}</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-border/40">
                    <button
                      onClick={() => setStep(3)}
                      className="flex items-center gap-1.5 rounded-xl border border-border bg-secondary/50 px-5 py-2.5 text-xs font-bold text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
                    >
                      <ArrowLeft className="size-3.5" /> Back to Edit
                    </button>
                    <MagneticButton>
                      <button
                        onClick={confirmPublish}
                        disabled={isSubmitting}
                        className="flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 hover:opacity-95 disabled:opacity-60 cursor-pointer"
                      >
                        {isSubmitting ? (
                          <>
                            <motion.span
                              animate={{ rotate: 360 }}
                              transition={{ duration: 0.7, repeat: Infinity, ease: "linear" }}
                              className="size-4 rounded-full border-2 border-white/40 border-t-white"
                            />
                            Publishing Listing…
                          </>
                        ) : (
                          <>Confirm & Publish <Check className="size-4" /></>
                        )}
                      </button>
                    </MagneticButton>
                  </div>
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


