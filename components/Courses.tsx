import Link from "next/link";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const courses = [
  {
    title: "Complete Placement Bootcamp",
    description: "Our flagship program covering end-to-end DSA, system design, quantitative aptitude, and live interview prep.",
    duration: "12 Weeks",
    lessons: "180+ Lessons",
    price: "₹2,999",
    features: [
      "Advanced DSA & Problem Solving",
      "Quantitative & Logical Reasoning",
      "Mock Interviews & Resume Reviews",
      "Direct Referrals & Placement Support",
    ],
    badge: "Most Popular",
    isPopular: true,
  },
  {
    title: "Aptitude & Reasoning Pro",
    description: "Targeted curriculum for clearing the initial screening rounds and online assessments with speed.",
    duration: "6 Weeks",
    lessons: "90+ Lessons",
    price: "₹999",
    features: [
      "Quantitative math shortcuts",
      "Logical reasoning case sheets",
      "Verbal ability & grammar mastery",
      "25+ Full-length practice tests",
    ],
    badge: "Core Skills",
    isPopular: false,
  },
  {
    title: "DSA & Coding Masterclass",
    description: "Deep dive into complex data structures, algorithms, runtime optimizations, and competitive programming.",
    duration: "10 Weeks",
    lessons: "150+ Lessons",
    price: "₹1,999",
    features: [
      "Advanced graph & tree algorithms",
      "Competitive programming patterns",
      "Low-level & High-level design",
      "Mock coding test series",
    ],
    badge: "Coding Only",
    isPopular: false,
  },
];

const testSeries = [
  { title: "TCS NQT Practice Pack", tests: "25 National Mocks", questions: "750+ Solved Questions" },
  { title: "Infosys InfyTQ Prep", tests: "20 Practice Mocks", questions: "600+ Solved Questions" },
  { title: "Wipro NLTH Mock Tests", tests: "18 Standard Mocks", questions: "540+ Solved Questions" },
  { title: "Accenture Cognitive Assessment", tests: "15 Cognitive Mocks", questions: "450+ Solved Questions" },
];

export default function Courses() {
  const revealRef = useScrollReveal();

  return (
    <section
      id="courses"
      aria-labelledby="courses-heading"
      className="relative bg-background border-t border-border py-20 sm:py-28"
    >
      <div ref={revealRef} className="reveal mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3.5 py-1.5 rounded-full mb-4 inline-block">
            Syllabus & Pathways
          </span>
          <h2
            id="courses-heading"
            className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            Structured Preparation Pathways
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground mt-3 leading-relaxed">
            Choose a focused path to build your skills or take comprehensive mock test series tailored for top recruitment drives.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3 mb-20">
          {courses.map((course) => (
            <article
              key={course.title}
              className={`border rounded-2xl bg-card p-8 flex flex-col justify-between transition-all duration-300 relative ${
                course.isPopular
                  ? "border-primary shadow-xl shadow-primary/5 ring-1 ring-primary"
                  : "border-border shadow-sm hover:border-primary/30"
              }`}
            >
              {course.isPopular && (
                <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                  Best Seller
                </span>
              )}
              
              <div>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs font-bold text-muted-foreground">{course.badge}</span>
                  <span className="text-xs font-medium text-muted-foreground bg-muted px-2.5 py-1 rounded-lg">{course.duration}</span>
                </div>

                <h3 className="text-lg font-bold text-foreground mb-3">
                  {course.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6">
                  {course.description}
                </p>

                <ul className="space-y-3 mb-8">
                  {course.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-xs sm:text-sm text-muted-foreground">
                      <svg className="h-4 w-4 text-success shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="border-t border-border pt-6 flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-black text-foreground">{course.price}</span>
                  </div>
                  <Link
                    href="#"
                    className={`rounded-xl px-5 py-2.5 text-xs font-bold transition-all ${
                      course.isPopular
                        ? "bg-primary text-white hover:bg-primary-hover shadow-md shadow-primary/10"
                        : "bg-muted text-foreground hover:bg-border"
                    }`}
                  >
                    Select Course
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="border-t border-border/80 pt-16">
          <h3 className="text-lg font-bold text-foreground mb-8">Targeted Mock Assessments</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {testSeries.map((series) => (
              <div
                key={series.title}
                className="border border-border bg-card p-5 rounded-2xl hover:border-primary/30 transition-all duration-200 flex flex-col justify-between shadow-sm hover:-translate-y-0.5"
              >
                <div>
                  <h4 className="text-sm font-bold text-foreground mb-1.5">{series.title}</h4>
                  <p className="text-xs text-muted-foreground">{series.tests} • {series.questions}</p>
                </div>
                <div className="mt-5 flex items-center gap-1.5 text-xs font-bold text-primary">
                  <span>Start Practice</span>
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
