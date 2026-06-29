import Link from "next/link";

const footerLinks = {
  platform: {
    title: "Platform",
    links: [
      { label: "Features", href: "#features" },
      { label: "Syllabus Pathways", href: "#courses" },
      { label: "Mock Assessments", href: "#courses" },
    ],
  },
  company: {
    title: "Company",
    links: [
      { label: "About Us", href: "#" },
      { label: "Success Stories", href: "#testimonials" },
      { label: "Contact Careers", href: "#" },
    ],
  },
  resources: {
    title: "Resources",
    links: [
      { label: "Syllabus Docs", href: "#" },
      { label: "Help & Support", href: "#" },
      { label: "FAQs", href: "#" },
    ],
  },
  legal: {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },
};

const socialLinks = [
  { label: "Twitter", href: "https://twitter.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "GitHub", href: "https://github.com" },
  { label: "YouTube", href: "https://youtube.com" },
];

export default function Footer() {
  return (
    <footer
      id="footer"
      role="contentinfo"
      className="relative bg-background border-t border-border py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        
        <div className="border border-border rounded-2xl bg-card p-8 mb-16 flex flex-col md:flex-row md:items-center md:justify-between gap-6 shadow-sm">
          <div>
            <h3 className="text-lg font-bold text-foreground mb-1">
              Ready to land your dream offer?
            </h3>
            <p className="text-sm text-muted-foreground">
              Sign up today and get instant access to our free assessment practice modules.
            </p>
          </div>
          <div className="flex gap-4">
            <Link
              href="#courses"
              className="rounded-xl bg-primary text-white px-6 py-3 text-xs font-bold hover:bg-primary-hover shadow-md shadow-primary/10 transition-all text-center"
            >
              Get Started Free
            </Link>
            <Link
              href="#"
              className="rounded-xl border border-border bg-card text-foreground px-6 py-3 text-xs font-bold hover:bg-muted transition-all text-center"
            >
              Read Syllabus
            </Link>
          </div>
        </div>

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2 flex flex-col items-start">
            <Link href="/" className="flex items-center gap-2 mb-4 group" aria-label="CrackTheCampus Home">
              <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-[10px] font-bold">
                C
              </div>
              <span className="text-base font-extrabold tracking-tight text-foreground">
                Crack<span className="text-primary font-black">The</span>Campus
              </span>
            </Link>
            <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground max-w-xs">
              Structured assessment practice, study guides, DSA pathways, and direct hiring networks to accelerate your career.
            </p>
          </div>

          {Object.values(footerLinks).map((section) => (
            <nav key={section.title} aria-label={`${section.title} links`}>
              <h3 className="text-xs font-bold uppercase tracking-wider text-foreground mb-4">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors duration-150"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-muted-foreground">
            <a href="mailto:support@crackthecampus.com" className="hover:text-foreground transition-colors">
              support@crackthecampus.com
            </a>
            <span className="hidden sm:inline text-border">|</span>
            <a href="tel:+911234567890" className="hover:text-foreground transition-colors">
              +91 12345 67890
            </a>
          </div>

          <div className="flex gap-6">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs sm:text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors duration-150"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 text-center sm:text-left">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} CrackTheCampus. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
