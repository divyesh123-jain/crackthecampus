import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useCountUp } from "@/hooks/useCountUp";

interface StatItemProps {
  value: number;
  suffix: string;
  label: string;
  description: string;
}

function StatItem({ value, suffix, label, description }: StatItemProps) {
  const { count, ref } = useCountUp(value, 1500);

  return (
    <div
      ref={ref}
      className="border border-border bg-card p-6 rounded-2xl premium-shadow hover:border-primary/30 transition-all duration-200"
    >
      <p className="text-4xl font-extrabold tracking-tight text-primary mb-2">
        {count.toLocaleString()}{suffix}
      </p>
      <p className="text-sm font-bold text-foreground mb-1">
        {label}
      </p>
      <p className="text-xs text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );
}

const stats: StatItemProps[] = [
  {
    value: 50000,
    suffix: "+",
    label: "Active Students",
    description: "Solving problem sets and competitive mocks daily.",
  },
  {
    value: 93,
    suffix: "%",
    label: "Placement Rate",
    description: "Graduates successfully placed in premium engineering roles.",
  },
  {
    value: 500,
    suffix: "+",
    label: "Hiring Partners",
    description: "Direct relationships with recruiters from top corporations.",
  },
  {
    value: 12,
    suffix: " LPA",
    label: "Average Package",
    description: "The median starting compensation for placed candidates.",
  },
];

export default function Statistics() {
  const revealRef = useScrollReveal();

  return (
    <section
      id="statistics"
      aria-labelledby="statistics-heading"
      className="relative bg-background border-t border-border py-20 sm:py-28"
    >
      <div ref={revealRef} className="reveal mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3.5 py-1.5 rounded-full mb-4 inline-block">
            Track Record
          </span>
          <h2
            id="statistics-heading"
            className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            Numbers that represent real success
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground mt-3 leading-relaxed">
            Our goal is to maximize your career trajectory. Check out the verified outcomes achieved by our community.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatItem key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
