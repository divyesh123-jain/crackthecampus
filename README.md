# 🎓 CrackTheCampus — Landing Page

> India's #1 placement preparation platform. A premium, production-ready landing page built from scratch with Next.js, TypeScript, and Tailwind CSS.

![Next.js](https://img.shields.io/badge/Next.js-16.2-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-06B6D4?style=flat-square&logo=tailwindcss)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)

---

## 📋 Table of Contents

- [Technical Approach](#-technical-approach)
- [Project Structure](#-project-structure)
- [Features](#-features)
- [Design Decisions](#-design-decisions)
- [Getting Started](#-getting-started)
- [Extra Features](#-extra-features)
- [Assumptions](#-assumptions)

---

## 🧠 Technical Approach

### Architecture
- **Framework**: Next.js 16 with Pages Router for optimal SSG/SSR flexibility
- **Language**: TypeScript for type safety and improved developer experience
- **Styling**: Tailwind CSS v4 with `@theme inline` for custom design tokens
- **State Management**: React Context API for theme state (dark mode)
- **Animations**: CSS keyframes + IntersectionObserver for scroll-triggered reveals

### Design Philosophy
1. **Product-First Thinking**: Every section is designed with conversion in mind — clear CTAs, trust signals, social proof, and compelling value propositions
2. **Visual Hierarchy**: Strategic use of gradient text, card elevation, and whitespace to guide the user's eye
3. **Component Isolation**: Each section is a self-contained component with zero cross-dependencies
4. **Dark Mode as a First-Class Feature**: Not an afterthought — colors are carefully chosen for both themes using CSS custom properties

---

## 📁 Project Structure

```
my-app/
├── components/           # Reusable UI components
│   ├── Navbar.tsx        # Fixed nav with glassmorphism, mobile drawer
│   ├── Hero.tsx          # Landing hero with dashboard preview card
│   ├── Features.tsx      # 6 feature cards with gradient icons
│   ├── Statistics.tsx    # Count-up animated stat cards
│   ├── Testimonials.tsx  # 6 student success story cards
│   ├── Companies.tsx     # 16 company logos (grid + marquee)
│   ├── Courses.tsx       # 3 pricing cards + 4 test series tiles
│   └── Footer.tsx        # CTA banner + structured nav + socials
├── context/
│   └── ThemeContext.tsx   # Dark mode context + localStorage persistence
├── hooks/
│   ├── useScrollReveal.ts # IntersectionObserver scroll animation
│   └── useCountUp.ts     # Animated number count-up hook
├── pages/
│   ├── _app.tsx          # App wrapper with ThemeProvider
│   ├── _document.tsx     # SEO meta tags, Google Fonts, Open Graph
│   └── index.tsx         # Main page assembling all sections
├── styles/
│   └── globals.css       # Design system tokens, keyframes, utilities
├── public/               # Static assets
└── package.json
```

---

## ✨ Features

### Required Sections (All Implemented)

| Section | Key Highlights |
|---------|---------------|
| **Hero** | Gradient headline, animated dashboard preview, floating badges, social proof (4.9★ rating) |
| **Features** | 6 cards: Aptitude, Coding, Interviews, Analytics, Resources, Community |
| **Statistics** | 4 animated count-up metrics: 50,000+ students, 93% placement rate, 500+ companies, 12 LPA |
| **Testimonials** | 6 student stories with ratings, company badges, and salary packages |
| **Companies** | 16 company logos (Google, Microsoft, Amazon, etc.) with desktop grid + mobile marquee |
| **Courses** | 3 pricing-style cards (Bootcamp, Aptitude, DSA) + 4 company-specific test series |
| **Footer** | Gradient CTA banner, 4 navigation columns, contact info, 5 social links |

---

## 🎨 Design Decisions

### Color System
- **Primary**: Indigo (`#6366f1`) — trust, professionalism, tech
- **Secondary**: Cyan (`#06b6d4`) — freshness, innovation
- **Accent**: Amber (`#f59e0b`) — attention, energy (used for stars/highlights)
- **Success**: Emerald (`#10b981`) — positive outcomes, placement badges

### Typography
- **Font**: Inter (Google Fonts) — clean, modern, excellent readability at all sizes
- **Scale**: Responsive sizing from `text-sm` to `text-7xl` with tight tracking for headlines

### Animations
- Scroll-reveal with IntersectionObserver (no external libraries)
- Count-up animation with cubic ease-out for statistics
- Floating effect on hero dashboard card
- Pulsing glow on achievement badges
- Gradient text shimmer effects
- Smooth 300ms transitions on all interactive elements

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Visit `http://localhost:3000` to see the landing page.

---

## 🌟 Extra Features (Beyond Requirements)

1. **🌙 Dark Mode Toggle** — Smooth theme switching with localStorage persistence and system preference detection
2. **🎭 Glassmorphism Navbar** — Frosted glass effect on scroll with backdrop-filter blur
3. **📱 Mobile Drawer** — Slide-in navigation with animated hamburger icon and body scroll lock
4. **🔢 Count-Up Animation** — Numbers animate from 0 to target when scrolled into view
5. **✨ Scroll Reveal** — Sections fade in with upward motion as you scroll
6. **🎨 Gradient Text** — Multi-stop gradient on key headlines for visual impact
7. **📊 Hero Dashboard Preview** — Interactive-looking progress card with live data visualization
8. **🏷️ Floating Achievement Badges** — "Placed at Google" and "12 LPA" badges with pulse animation
9. **🏢 Company Marquee** — Auto-scrolling company logos on mobile/tablet with pause-on-hover
10. **📋 SEO Optimization** — Open Graph tags, Twitter Card, meta descriptions, semantic HTML
11. **♿ Accessibility** — ARIA labels, roles, keyboard navigation, focus-visible indicators
12. **🎯 Social Proof** — Star ratings, avatar stack, and student count in hero
13. **🌊 Wave Divider** — SVG wave transition between hero and features sections
14. **📐 Custom Scrollbar** — Styled scrollbar matching the design system
15. **🖱️ Hover Micro-interactions** — Scale, glow, underline, and translate effects on cards/buttons

---

## 📌 Assumptions

1. **No Backend Required** — This is a static landing page; all data is hardcoded for demonstration
2. **No Image Assets** — Company logos use styled typography initials instead of actual logo files
3. **Placement Data** — Statistics and testimonials use realistic but fictional data
4. **Navigation Links** — Internal section anchors; external links are placeholder `#` hrefs
5. **Pages Router** — Used Next.js Pages Router as the project was scaffolded with it
6. **No External Animation Library** — All animations are CSS-only + custom React hooks for maximum performance
7. **Tailwind v4** — Uses the new `@theme inline` and `@import "tailwindcss"` syntax

---

## 📊 Performance

- **Zero external dependencies** beyond Next.js, React, and Tailwind CSS
- **Static generation** — All pages pre-rendered at build time
- **CSS-only animations** — No JavaScript animation libraries (60fps guaranteed)
- **Lazy scroll triggers** — IntersectionObserver for on-demand animation activation
- **Font optimization** — Google Fonts with `display=swap` for non-blocking load

---

Built with ❤️ for the CrackTheCampus Frontend Assessment
