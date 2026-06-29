import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Software Engineer",
    company: "Google",
    text: "CrackTheCampus completely transformed my preparation strategy. The aptitude section was structured logically, and mock interviews built real confidence. Placed successfully.",
    package: "₹32 LPA",
    stars: 5,
  },
  {
    name: "Rahul Verma",
    role: "Data Analyst",
    company: "Microsoft",
    text: "The analytics dashboard helped me target my weak areas in logical reasoning. Within 3 months of practice, I secured my target role.",
    package: "₹28 LPA",
    stars: 5,
  },
  {
    name: "Ananya Patel",
    role: "Frontend Dev",
    company: "Amazon",
    text: "The company-specific DSA prep tracks matched actual online assessments perfectly. Spot-on coding problems.",
    package: "₹26 LPA",
    stars: 5,
  },
  {
    name: "Vikram Singh",
    role: "Backend Engineer",
    company: "Flipkart",
    text: "Coming from a tier-2 college, structured learning paths and live test series bridged the gap completely. Highly recommended.",
    package: "₹22 LPA",
    stars: 5,
  },
  {
    name: "Sneha Gupta",
    role: "Product Analyst",
    company: "Uber",
    text: "Verbal ability and communication modules were absolute lifesavers. The holistic interview prep gave me a massive edge.",
    package: "₹24 LPA",
    stars: 5,
  },
  {
    name: "Arjun Reddy",
    role: "ML Engineer",
    company: "Nvidia",
    text: "AI-based interview simulators and speed test cards gave me exact feedback to optimize technical explanations.",
    package: "₹35 LPA",
    stars: 5,
  },
];

export default function Testimonials() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const revealRef = useScrollReveal();

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative bg-background border-t border-border py-20 sm:py-28"
    >
      <div ref={revealRef} className="reveal mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3.5 py-1.5 rounded-full mb-4 inline-block">
            Student Reviews
          </span>
          <h2
            id="testimonials-heading"
            className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            From preparation to dream offer
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground mt-3 leading-relaxed">
            Read authentic stories from candidates who used our structured curriculum to secure competitive roles at top tech companies.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <article
              key={t.name}
              className={`border p-6 rounded-2xl bg-card transition-all duration-300 flex flex-col justify-between ${
                hoveredIndex === i 
                  ? "border-primary shadow-lg shadow-primary/5 -translate-y-1" 
                  : "border-border shadow-sm"
              }`}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div>
                <div className="flex gap-1 mb-4 text-accent text-sm">
                  {"★".repeat(t.stars)}
                </div>
                <blockquote className="text-sm text-muted-foreground leading-relaxed italic mb-6">
                  &ldquo;{t.text}&rdquo;
                </blockquote>
              </div>

              <div className="border-t border-border pt-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-foreground">{t.name}</p>
                  <p className="text-[11px] font-medium text-muted-foreground">
                    {t.role} @ <span className="text-primary font-semibold">{t.company}</span>
                  </p>
                </div>
                <span className="text-[10px] font-bold border border-border px-2.5 py-1 rounded-lg bg-muted text-foreground">
                  {t.package}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
