import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { courses, Course } from "@/lib/mock-data";
import { toast } from "sonner";
import { 
  BookOpen, 
  Clock, 
  Star, 
  User, 
  CheckCircle, 
  X, 
  ChevronRight, 
  GraduationCap, 
  Play, 
  Users 
} from "lucide-react";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Explore Premium Courses — SANKALP Group" },
      { name: "description", content: "Accelerate your career with premium, industry-vetted certification courses. Learn from experts, build real-world projects, and get placement ready." },
    ],
  }),
  component: Courses,
});

function Courses() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedLevel, setSelectedLevel] = useState<string>("All");
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);
  const [enrolledCourses, setEnrolledCourses] = useState<string[]>([]);

  const googleFormLink = import.meta.env.VITE_GOOGLE_FORM_LINK as string | undefined;

  // Filter logic
  const filteredCourses = courses.filter((course) => {
    const categoryMatch = selectedCategory === "All" || course.category === selectedCategory;
    const levelMatch = selectedLevel === "All" || course.level === selectedLevel;
    return categoryMatch && levelMatch;
  });

  const handleEnroll = (courseId: string, courseTitle: string) => {
    if (!googleFormLink) {
      toast.error("Enroll link is not configured.");
      return;
    }

    window.open(googleFormLink, "_blank");

    if (enrolledCourses.includes(courseId)) {
      toast.info(`You are already enrolled in ${courseTitle}.`);
      return;
    }
    setEnrolledCourses((prev) => [...prev, courseId]);
    toast.success(`Successfully enrolled in ${courseTitle}!`, {
      description: "Check your Dashboard to start your learning journey.",
    });
  };

  const categories = ["All", "Engineering", "Web Development", "Digital Marketing"];
  const levels = ["All", "Beginner", "Intermediate", "Advanced"];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Nav />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 md:py-24 border-b border-border/40">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,var(--color-primary-soft)_0%,transparent_70%)] opacity-70" />
        <div className="absolute top-20 right-10 -z-10 size-[320px] rounded-full bg-accent/5 blur-3xl" />
        
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
              <GraduationCap className="size-3.5" /> High-Performance Learning
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-balance"
          >
            Master In-Demand Skills. <br />
            <span className="premium-text-gradient">Elevate Your Career.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty"
          >
            Learn from seasoned architects and lead designers at top-tier organizations. Get free, structured, hand-vetted certifications to accelerate your transition from student to professional.
          </motion.p>
        </div>
      </section>

      {/* Catalog & Filtering Section */}
      <section className="mx-auto w-full max-w-[1440px] flex-grow px-4 sm:px-6 md:px-8 lg:px-10 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between border-b border-border/40 pb-8 mb-10">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                    : "bg-secondary/60 text-muted-foreground hover:bg-secondary hover:text-foreground border border-transparent hover:border-border/60"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Level Filter Dropdown */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">Difficulty:</span>
            <div className="flex gap-1.5 bg-secondary/40 p-1 rounded-xl border border-border/60">
              {levels.map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setSelectedLevel(lvl)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                    selectedLevel === lvl
                      ? "bg-card text-foreground shadow-sm border border-border/20"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {lvl === "All" ? "All Levels" : lvl}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Courses Grid */}
        <AnimatePresence mode="popLayout">
          {filteredCourses.length > 0 ? (
            <motion.div 
              layout
              className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredCourses.map((course) => {
                const isEnrolled = enrolledCourses.includes(course.id);
                return (
                  <motion.div
                    key={course.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card hover-premium hover:shadow-glow-violet"
                  >
                    {/* Course Banner */}
                    <div className="relative aspect-video w-full overflow-hidden bg-secondary/20">
                      <img
                        src={course.image}
                        alt={course.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                      <span className="absolute bottom-3 left-3 rounded-lg bg-black/60 backdrop-blur-md px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white border border-white/10">
                        {course.category}
                      </span>
                      <span className="absolute bottom-3 right-3 rounded-lg bg-primary/95 backdrop-blur-md px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
                        {course.price}
                      </span>
                    </div>

                    {/* Course Content */}
                    <div className="flex flex-grow flex-col p-6">
                      <div className="flex items-center justify-between gap-2 text-xs font-medium text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="size-3.5 text-primary" /> {course.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <BookOpen className="size-3.5 text-primary" /> {course.lessonsCount} Modules
                        </span>
                      </div>

                      <h3 className="mt-3 text-lg font-bold leading-snug transition-colors group-hover:text-primary">
                        {course.title}
                      </h3>

                      <p className="mt-2 text-xs text-muted-foreground flex-grow line-clamp-2">
                        {course.description}
                      </p>

                      {/* Instructor & Rating */}
                      <div className="mt-5 border-t border-border/40 pt-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="grid size-7 place-items-center rounded-full bg-primary/10 text-primary">
                            <User className="size-3.5" />
                          </div>
                          <div>
                            <p className="text-xs font-bold leading-none">{course.instructor}</p>
                            <p className="mt-0.5 text-[10px] text-muted-foreground font-medium">{course.instructorTitle.split(",")[0]}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 rounded-lg bg-secondary/60 px-2 py-1">
                          <Star className="size-3 text-amber-500 fill-amber-500" />
                          <span className="text-xs font-bold">{course.rating}</span>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="mt-6 grid grid-cols-2 gap-2">
                        <button
                          onClick={() => setActiveCourse(course)}
                          className="rounded-xl border border-border bg-secondary/20 py-2.5 text-xs font-bold hover:bg-secondary transition-all"
                        >
                          View Syllabus
                        </button>
                        <button
                          onClick={() => handleEnroll(course.id, course.title)}
                          className={`rounded-xl py-2.5 text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-sm ${
                            isEnrolled
                              ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"
                              : "bg-primary text-primary-foreground hover:opacity-90"
                          }`}
                        >
                          {isEnrolled ? (
                            <>
                              <CheckCircle className="size-3.5" /> Enrolled
                            </>
                          ) : (
                            "Enroll Now"
                          )}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="inline-grid size-16 place-items-center rounded-2xl bg-secondary text-muted-foreground mb-4">
                <BookOpen className="size-8" />
              </div>
              <h3 className="text-xl font-bold">No courses match your filters</h3>
              <p className="mt-1 text-sm text-muted-foreground">Try adjusting your category or difficulty settings.</p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedLevel("All");
                }}
                className="mt-6 rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground"
              >
                Reset Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Course Details Drawer Overlay */}
      <AnimatePresence>
        {activeCourse && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCourse(null)}
              className="fixed inset-0 z-50 bg-black"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xl flex-col bg-card shadow-2xl border-l border-border"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-border/40 p-6">
                <div>
                  <span className="rounded-lg bg-primary/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                    {activeCourse.category}
                  </span>
                  <span className="ml-2 rounded-lg bg-secondary/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    {activeCourse.level}
                  </span>
                </div>
                <button
                  onClick={() => setActiveCourse(null)}
                  className="rounded-lg p-2 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                >
                  <X className="size-5" />
                </button>
              </div>

              {/* Drawer Scrollable Content */}
              <div className="flex-grow overflow-y-auto p-6">
                <h2 className="text-2xl font-extrabold tracking-tight leading-tight">
                  {activeCourse.title}
                </h2>
                
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {activeCourse.description}
                </p>

                {/* Course Metadata Cards */}
                <div className="mt-6 grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-border/60 bg-secondary/20 p-3.5 text-center">
                    <Clock className="size-5 mx-auto text-primary" />
                    <p className="mt-2 text-xs font-mono font-bold text-foreground">{activeCourse.duration}</p>
                    <p className="mt-0.5 text-[9px] font-bold text-muted-foreground uppercase tracking-wider">Duration</p>
                  </div>
                  <div className="rounded-xl border border-border/60 bg-secondary/20 p-3.5 text-center">
                    <BookOpen className="size-5 mx-auto text-primary" />
                    <p className="mt-2 text-xs font-mono font-bold text-foreground">{activeCourse.lessonsCount} Modules</p>
                    <p className="mt-0.5 text-[9px] font-bold text-muted-foreground uppercase tracking-wider">Syllabus</p>
                  </div>
                  <div className="rounded-xl border border-border/60 bg-secondary/20 p-3.5 text-center">
                    <Users className="size-5 mx-auto text-primary" />
                    <p className="mt-2 text-xs font-mono font-bold text-foreground">{activeCourse.enrolled}+</p>
                    <p className="mt-0.5 text-[9px] font-bold text-muted-foreground uppercase tracking-wider">Learners</p>
                  </div>
                </div>

                {/* Skills Tags */}
                <div className="mt-8">
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">Skills you will acquire:</h4>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {activeCourse.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg bg-secondary px-3 py-1.5 text-xs font-semibold text-foreground border border-border/40"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Syllabus Modules */}
                <div className="mt-8">
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">Syllabus overview:</h4>
                  <div className="mt-4 flex flex-col gap-2.5">
                    {activeCourse.syllabus.map((topic, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3.5 rounded-xl border border-border/40 bg-secondary/10 p-3.5 hover:bg-secondary/20 transition-all group"
                      >
                        <div className="grid size-7 place-items-center rounded-lg bg-primary/10 text-xs font-mono font-bold text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                          {index + 1}
                        </div>
                        <p className="text-xs font-semibold leading-normal">{topic}</p>
                        <Play className="size-3 ml-auto text-muted-foreground/0 group-hover:text-primary/70 transition-all" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Instructor Spotlight */}
                <div className="mt-8 rounded-2xl border border-border/60 bg-secondary/30 p-5">
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Instructor:</h4>
                  <div className="flex items-start gap-4">
                    <div className="grid size-12 place-items-center rounded-xl bg-primary text-primary-foreground font-mono text-lg font-bold shadow-md shadow-primary/20">
                      {activeCourse.instructor.split(" ").map(w => w[0]).join("")}
                    </div>
                    <div>
                      <h5 className="text-sm font-bold leading-tight">{activeCourse.instructor}</h5>
                      <p className="text-xs text-muted-foreground font-semibold mt-0.5">{activeCourse.instructorTitle}</p>
                      <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                        Industry specialist with deep practical experience leading teams and architecture at {activeCourse.instructorTitle.split(", ").slice(-1)[0]}.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Drawer Footer CTA */}
              <div className="border-t border-border/40 p-6 bg-secondary/20 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] font-mono font-bold text-muted-foreground uppercase tracking-widest leading-none">Course Access</p>
                  <p className="mt-1 text-lg font-extrabold text-emerald-500 leading-none">{activeCourse.price}</p>
                </div>
                <button
                  onClick={() => {
                    handleEnroll(activeCourse.id, activeCourse.title);
                    setActiveCourse(null);
                  }}
                  className={`rounded-xl px-8 py-3 text-sm font-bold flex items-center gap-2 shadow-md transition-all ${
                    enrolledCourses.includes(activeCourse.id)
                      ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 cursor-default"
                      : "bg-primary text-primary-foreground hover:opacity-90 active:scale-95"
                  }`}
                >
                  {enrolledCourses.includes(activeCourse.id) ? (
                    <>
                      <CheckCircle className="size-4" /> Enrolled
                    </>
                  ) : (
                    <>
                      Start Course <ChevronRight className="size-4" />
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}


