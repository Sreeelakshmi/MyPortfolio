# Sreelakshmi Rajesh — Portfolio

A premium, blue-themed portfolio built with React + Vite, Framer Motion, and React Icons.

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

To build for production:

```bash
npm run build
npm run preview
```

## ⚠️ Before you deploy — edit your real content

All editable content lives in **one file**: `src/data/siteData.js`.
Every placeholder is marked with a comment — search the file for `PLACEHOLDER` and fill in:

- Real email, phone, and location
- Real GitHub / LinkedIn / Twitter / Instagram links
- Real experience, education, projects, certifications
- Add your resume PDF to `public/resume.pdf` (the Hero "Resume" button links to `/resume.pdf`)
- Add a real photo to `public/profile.jpg` (160×160px+, square) — until then the About section shows your initials as a fallback avatar
- Replace `public/og-image.png` with a real social-share image (1200×630px) for `index.html`'s Open Graph tags

## Project structure

```
src/
  components/        # One folder per section (Navbar, Hero, About, Skills, ...)
  components/common/ # Loader, ScrollProgress, ScrollToTop
  context/            ThemeContext.jsx (dark/light, persisted to localStorage)
  data/                siteData.js — all your content lives here
  styles/              variables.css (design tokens), globals.css (base styles)
```

## Design system

- **Colors**: deep navy background with an electric-blue gradient accent — tokens in `src/styles/variables.css`, with a light theme variant.
- **Type**: Space Grotesk (headings), Inter (body), JetBrains Mono (labels/eyebrows).
- **Style**: glassmorphism cards (`.glass-card`), scroll-triggered Framer Motion reveals, animated hero typewriter, gradient scroll-progress bar.

## Deploying

This is a static Vite build — deploy the `dist/` folder to Vercel, Netlify, GitHub Pages, or any static host.

- **Vercel**: import the repo, framework preset "Vite", no config needed.
- **Netlify**: build command `npm run build`, publish directory `dist`.
- **GitHub Pages**: set `base: '/your-repo-name/'` in `vite.config.js`, then `npm run build` and deploy `dist`.
