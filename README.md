# Accredian Enterprise Landing Page Clone

A responsive recreation of the **Accredian Enterprise** landing page built using **Next.js**, **TypeScript**, and **Tailwind CSS**. The project focuses on clean UI, reusable components, responsive design, smooth user experience, and API integration.

---

## 🚀 Live Demo

- **Live Website:** https://accredian-enterprise-eosin-mu.vercel.app/
- **GitHub Repository:** https://github.com/Ekanshiganglas/accredian-enterprise

---

## 📦 Setup Instructions

### Prerequisites

- Node.js (v18 or later)
- npm

### Installation

```bash
git clone <YOUR_GITHUB_REPO_URL>
cd accredian-enterprise

npm install
npm run dev
```

Open your browser and visit:

```
http://localhost:3000
```

### Production Build

```bash
npm run build
npm start
```

---

# 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Routing | Next.js App Router |
| API | Next.js Route Handlers |
| Deployment | Vercel |

---

# 📂 Project Structure

```
accredian-enterprise/
│
├── app/
│   ├── api/
│   │   └── leads/
│   │       └── route.ts
│   │
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx
│   │   ├── TrustedSection.tsx
│   │   ├── SolutionSection.tsx
│   │   ├── ProgramsSection.tsx
│   │   ├── WhySection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── ContactSection.tsx
│   │   └── Footer.tsx
│   │
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── data/
│   └── leads.json
│
├── public/
│
├── package.json
│
└── README.md
```

---

# 🏗️ Approach

The project was developed by studying the structure and flow of the Accredian Enterprise landing page and recreating it using reusable React components.

Key implementation decisions include:

- Built using the Next.js App Router.
- Component-based architecture for better maintainability.
- Mobile-first responsive design.
- Smooth scrolling navigation.
- Lead capture form with API integration.
- Clean folder organization.
- Reusable UI components.
- Optimized layout for desktop, tablet, and mobile devices.

---

# 🤖 AI Usage

AI tools were used as development assistants throughout the project.

### Where AI Helped

- Generated the initial project structure using Antigravity.
- Assisted with creating reusable component layouts.
- Helped scaffold TypeScript boilerplate and API routes.
- Suggested responsive styling and UI improvements.
- Helped with debugging and deployment guidance.

### Manual Improvements

The following work was completed manually:

- Refined the overall UI to better match the reference website.
- Improved spacing, typography, and section alignment.
- Enhanced responsiveness across different screen sizes.
- Organized and reviewed the component structure.
- Tested and fixed deployment issues.
- Verified content consistency and overall user experience.

---

# ✅ Features Implemented

- Fully responsive design
- Sticky navigation bar
- Hero section
- Trusted companies section
- Solutions section
- Programs section
- Why Accredian section
- Testimonials section
- Contact / Lead capture form
- Footer
- Smooth scrolling navigation
- API integration using Next.js Route Handlers
- Form validation
- Clean reusable component structure

---

# ⭐ Bonus Features

- Lead capture form
- API route for storing lead data
- Client-side and server-side form validation
- Responsive navigation menu

---

# 🔮 Future Improvements

Given more development time, the following improvements could be added:

- Database integration (PostgreSQL/Supabase)
- Authentication for admin dashboard
- Email notifications for new leads
- CMS integration
- Framer Motion animations
- Analytics integration
- Automated testing (Jest & Playwright)
- Dark mode support
- Internationalization (i18n)
- Admin dashboard to manage leads

---

# 📱 Responsiveness

The application has been designed and tested for:

- Desktop
- Tablet
- Mobile devices

---

# 🚀 Deployment

The project is deployed on **Vercel**.

To deploy manually:

```bash
npm run build
```

or connect the GitHub repository directly with Vercel for automatic deployments.

---

# 🙏 Acknowledgements

- Reference Website: Accredian Enterprise
- Next.js
- Tailwind CSS
- Vercel
- Antigravity
- ChatGPT (used for guidance, debugging assistance, deployment support, and project review)

---

## 📌 Notes

This project was developed as part of a frontend assessment. The implementation is an independent recreation based on the publicly available reference website and is intended solely for learning and evaluation purposes.
