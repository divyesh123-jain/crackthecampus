import Link from "next/link";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Hero() {
  const revealRef = useScrollReveal(0.1);

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative w-full bg-background pt-40 pb-24 flex flex-col items-center overflow-hidden"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div
        ref={revealRef}
        className="reveal mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 w-full text-center relative z-10 flex flex-col items-center"
      >
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
          </span>
          Placement Season 2026 Live
        </div>

        <h1
          id="hero-heading"
          className="mb-6 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl leading-[1.15]"
        >
          Crack Your Dream
          <br />
          <span className="text-primary">Campus Placement</span>
        </h1>

        <p className="mb-10 max-w-2xl text-base sm:text-lg leading-relaxed text-muted-foreground">
          Master coding interviews, system design, and quantitative aptitude assessments. 
          Gain access to curated study pathways, real-time mock tests, and actionable 
          feedback designed by top-tier engineering teams.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 w-full sm:w-auto">
          <Link
            href="#courses"
            className="inline-flex items-center justify-center rounded-xl bg-primary px-8 py-4 text-xs sm:text-sm font-bold text-white hover:bg-primary-hover shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 text-center min-w-[200px]"
          >
            Start Free Preparation
          </Link>
          <Link
            href="#features"
            className="inline-flex items-center justify-center rounded-xl border border-border bg-card px-8 py-4 text-xs sm:text-sm font-bold text-foreground hover:bg-muted transition-all hover:-translate-y-0.5 text-center min-w-[200px]"
          >
            Explore Syllabus
          </Link>
        </div>

        <div className="mt-12 flex items-center justify-center gap-2 text-xs font-semibold text-muted-foreground">
          <span>Trusted by 50,000+ Students</span>
          <span className="text-border">|</span>
          <span className="flex items-center gap-1 text-accent font-bold">
            ★★★★★ <span className="text-foreground">4.9/5 rating</span>
          </span>
        </div>
      </div>
    </section>
  );
}
