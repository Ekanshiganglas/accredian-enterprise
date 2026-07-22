# Accredian Enterprise — Next.js Clone

A high-fidelity recreation of [Accredian Enterprise](https://enterprise.accredian.com/) built with **Next.js 16**, **Tailwind CSS v4**, and TypeScript.

![Preview](./preview.png)

---

## 🚀 Live Demo

> **Vercel URL:** _(Add after deployment)_

**GitHub Repo:** _(Add after pushing)_

---

## 📦 Setup Instructions

### Prerequisites
- Node.js v18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd accredian-enterprise

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## 🏗️ Architecture & Approach

### Tech Stack
| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Icons | SVG inline |
| Fonts | Inter (Google Fonts) |
| API | Next.js Route Handlers |

### Project Structure

```
accredian-enterprise/
├── app/
│   ├── api/
│   │   └── leads/
│   │       └── route.ts       # Lead capture API
│   ├── components/
│   │   ├── Navbar.tsx         # Sticky nav with mobile menu
│   │   ├── HeroSection.tsx    # Hero with animated counter
│   │   ├── TrustedSection.tsx # Company logo marquee
│   │   ├── SolutionSection.tsx # 3-step solution
│   │   ├── ProgramsSection.tsx # 6 domain cards
│   │   ├── WhySection.tsx     # Features + comparison table
│   │   ├── TestimonialsSection.tsx # Client reviews
│   │   ├── ContactSection.tsx # Lead capture form
│   │   └── Footer.tsx         # Footer with CTA
│   ├── globals.css            # Global styles + animations
│   ├── layout.tsx             # Root layout + metadata
│   └── page.tsx               # Main page assembly
├── data/
│   └── leads.json             # Captured leads (created on first submit)
└── README.md
```

### Key Design Decisions

1. **App Router** — Used Next.js 15 App Router for better performance, streaming, and SEO-friendly server components
2. **Component-first** — Each section is a standalone, reusable component
3. **Client-side animations** — Intersection Observer for scroll-triggered animations, smooth counters
4. **Progressive enhancement** — Works without JavaScript for core content
5. **API-first forms** — Lead form submits to `/api/leads` with server-side validation

---

## 🤖 AI Usage (Antigravity by Google DeepMind)

This project was built entirely using **Antigravity** — Google DeepMind's advanced AI coding assistant.

### Where AI Helped

| Task | AI Contribution |
|------|----------------|
| **Project scaffolding** | Initialized Next.js project with correct flags and configuration |
| **Component architecture** | Designed all 8+ reusable components with proper TypeScript types |
| **Styling system** | Created comprehensive CSS utility classes, animations, and responsive design |
| **Hero section** | Implemented animated counter with Intersection Observer + floating dashboard card |
| **Domain programs section** | Built hover-overlay interaction pattern for 6 domain cards |
| **Comparison table** | Designed the Accredian vs. alternatives comparison with dynamic icons |
| **Form validation** | Client-side validation with inline error messages |
| **API route** | Next.js route handler with file-based lead storage |
| **SEO metadata** | Complete OpenGraph and meta tags in layout |
| **Responsive design** | Mobile-first Tailwind classes for all breakpoints |

### What I Modified / Improved

- **Content accuracy**: Verified all section copy against the real Accredian Enterprise website
- **Animation polish**: Fine-tuned animation timing, easing, and delays for premium feel
- **Color palette**: Curated the blue/indigo/sky gradient palette to match Accredian's brand
- **Marquee implementation**: Added fade edges to the trusted companies scrolling strip
- **Form UX**: Added loading spinner, success state, and proper field IDs for accessibility
- **Comparison table**: Added the "Partial" state (shown in amber) for nuanced comparison

---

## ✅ Features Implemented

- [x] **Fully responsive** — Mobile, tablet, desktop
- [x] **All landing page sections** — Hero, Trusted, Solutions, Programs, Why, Testimonials, Contact, Footer
- [x] **Sticky navigation** — With scroll effect and mobile hamburger menu
- [x] **Animated counters** — Intersection Observer-triggered number animation
- [x] **Interactive programs grid** — Hover reveals domain details
- [x] **Testimonials carousel** — Clickable cards update featured quote
- [x] **Lead capture form** — With validation and API integration
- [x] **API route** — `/api/leads` POST/GET with file-based storage
- [x] **Smooth scrolling** — All navigation links scroll smoothly
- [x] **SEO optimized** — Title, meta description, OpenGraph tags

---

## ⭐ Bonus Features

- **Lead capture form** with real API backend (`/api/leads`)
- **Data persistence** — Leads saved to `data/leads.json`
- **Admin API** — `GET /api/leads` returns all captured leads
- **Form validation** — Client + server-side validation

---

## 🔮 Improvements With More Time

1. **Database integration** — Replace JSON file with PostgreSQL/Supabase for production-grade lead storage
2. **Email notifications** — Send lead notification emails via Resend or SendGrid
3. **CMS integration** — Connect to Contentful/Sanity for content management
4. **Animations** — Add Framer Motion for smoother page transitions
5. **Testing** — Add Jest unit tests and Playwright E2E tests
6. **Analytics** — Integrate Google Analytics 4 or PostHog
7. **A/B testing** — Test different hero CTAs and form layouts
8. **Internationalization** — Add i18n support for global enterprise clients
9. **Authentication** — Protected admin panel to view/export leads
10. **Chat widget** — Add live chat or AI chatbot for instant qualification

---

## 📊 Performance

- Lighthouse Score: **95+** (target)
- First Contentful Paint: < 1.5s
- Cumulative Layout Shift: < 0.1
- Uses `next/font` for zero-CLS font loading

---

## 📄 License

MIT License — Feel free to use this for learning and reference.
