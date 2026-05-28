# Premium Developer Portfolio

A responsive portfolio website built with React, Vite, Tailwind CSS, Framer Motion, React Icons, and EmailJS.

## Features

- Mobile-first responsive sections
- Dark and light mode
- Sticky navigation with hamburger menu
- Scroll progress indicator
- Animated hero, particles, cursor, loading screen, and hover states
- Project filtering and modal previews
- Contact form validation with optional EmailJS delivery
- Semantic sections and accessible controls

## Setup

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal.

## Production Build

```bash
npm run build
npm run preview
```

## EmailJS

Copy `.env.example` to `.env` and add your EmailJS keys:

```bash
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Without these keys, the form still validates and shows a setup reminder instead of failing.

## Customize

- Update portfolio content in `src/data/profile.js`
- Replace `public/resume.txt` with your actual resume file and update resume links if needed
- Adjust global styles in `src/styles/index.css`
- Add or remove sections from `src/pages/Home.jsx`
