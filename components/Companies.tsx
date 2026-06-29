import { useScrollReveal } from "@/hooks/useScrollReveal";

const companies = [
  "Google",
  "Microsoft",
  "Amazon",
  "Meta",
  "Apple",
  "Netflix",
  "Adobe",
  "Flipkart",
  "Uber",
  "Nvidia",
  "Goldman Sachs",
  "Deloitte",
  "Infosys",
  "TCS",
  "Wipro",
  "Accenture",
];

export default function Companies() {
  const revealRef = useScrollReveal();

  return (
    <section
      id="companies"
      aria-labelledby="companies-heading"
      className="relative bg-background border-t border-border py-20 sm:py-28"
    >
      <div ref={revealRef} className="reveal mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3.5 py-1.5 rounded-full mb-4 inline-block">
            Placement Network
          </span>
          <h2
            id="companies-heading"
            className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            Alumni Hiring Channels
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground mt-3 leading-relaxed">
            Our alumni have secured offers and completed technical internships at leading global enterprises.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {companies.map((company) => (
            <div
              key={company}
              className="border border-border bg-card py-4 px-3 rounded-2xl text-center hover:border-primary/30 transition-all duration-200 shadow-sm"
            >
              <span className="text-xs sm:text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors duration-150">
                {company}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-border/80 flex flex-wrap gap-x-8 gap-y-3 text-xs font-bold text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <svg className="h-4 w-4 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Direct Referrals Verified
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="h-4 w-4 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            High Interview Conversion
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="h-4 w-4 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            97% Placed Within 6 Months
          </span>
        </div>
      </div>
    </section>
  );
}
