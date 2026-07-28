# Nandkishore Kushwah — Portfolio

A premium, dark-glassmorphism developer portfolio built with React 19, Vite, Tailwind CSS,
Framer Motion and React Router.

## ✨ Features

- Dark + glassmorphism + minimal design system
- Animated hero with typewriter role text and a floating "code card" with orbiting tech icons
- Scroll-reveal animations throughout (Framer Motion)
- Custom animated cursor, scroll progress bar, floating particle background
- Skills with animated progress bars, categorized skill groups
- Experience timeline, featured project cards (live demo + GitHub + tech badges)
- Services, testimonials carousel, animated stats counters
- Contact form wired for EmailJS
- Premium loading screen, back-to-top button, smooth page transitions
- SEO: meta tags, Open Graph/Twitter cards, JSON-LD, `robots.txt`, `sitemap.xml`
- Fully responsive, mobile-first, accessible (visible focus states, reduced-motion support)

## 🧱 Tech Stack

React 19 · Vite · Tailwind CSS · Framer Motion · React Icons · GSAP (available) · React Router · EmailJS

## 📁 Folder Structure

```
src/
  components/   Reusable UI building blocks (Navbar, Hero, Projects, Contact, etc.)
  pages/        Route-level pages (Home, NotFound)
  hooks/        Custom hooks
  data/         Centralized portfolio content (portfolioData.js)
  assets/       Static assets
  utils/        Helper utilities
```

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## ✏️ Editing Content

All copy — name, role, projects, skills, experience, testimonials, services — lives in a single
file: `src/data/portfolioData.js`. Update it there and every section updates automatically.

## 📧 Setting up the Contact Form (EmailJS)

1. Create a free account at [emailjs.com](https://www.emailjs.com).
2. Create an Email Service and an Email Template with fields: `user_name`, `user_email`,
   `subject`, `message`.
3. Open `src/components/Contact.jsx` and replace:

```js
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'
```

with your actual IDs/key from the EmailJS dashboard. Until then, the form runs in demo mode
(simulated success) so the UI can still be reviewed.

## 📄 Resume

Drop your resume PDF into `public/` as `resume-nandkishore-kushwah.pdf` — it's already linked
from the Hero and Navbar "Resume" buttons.

## 🖼️ Project Images / Avatars

Project preview images and testimonial avatars currently use royalty-free Unsplash/Pravatar URLs
as placeholders — swap them for real screenshots in `src/data/portfolioData.js` before shipping.

## 🔍 SEO Checklist Before Deploy

- Update `https://nandkishorekushwah.dev/` references in `index.html`, `public/robots.txt` and
  `public/sitemap.xml` with your real domain.
- Add a real `public/og-image.png` (1200×630) for social share previews.
- Submit `sitemap.xml` to Google Search Console after deploying.
