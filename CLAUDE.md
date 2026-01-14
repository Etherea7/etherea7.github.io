# Emmanuel's Portfolio - Project Context

## Overview
Personal portfolio website built with Nuxt 3, featuring a dual-personality mode toggle (Professional/Fun) with high-intensity scroll animations.

## Tech Stack
- **Framework**: Nuxt 3 (Static Site Generation)
- **Styling**: Tailwind CSS
- **Animations**: GSAP + ScrollTrigger
- **Deployment**: GitHub Pages via GitHub Actions

## Project Structure
```
portfolio/
├── app/
│   ├── pages/index.vue          # Main page (mode toggle switches content)
│   ├── components/
│   │   ├── layout/              # Navbar, Footer, ModeToggle
│   │   ├── ui/                  # BentoCard, TechBadge, ExpandableCard
│   │   ├── sections/            # Professional mode sections
│   │   └── fun/                 # Fun mode sections
│   ├── composables/
│   │   ├── useMode.ts           # Mode state management (professional/fun)
│   │   └── useScrollAnimations.ts # GSAP animation helpers
│   ├── plugins/
│   │   └── gsap.client.ts       # GSAP initialization (client-only)
│   ├── layouts/
│   │   └── default.vue          # Main layout wrapper
│   └── assets/css/main.css      # Global styles, CSS variables
├── public/                       # Static assets
├── nuxt.config.ts               # Nuxt configuration
├── tailwind.config.ts           # Tailwind theme
└── .github/workflows/deploy.yml  # GitHub Pages deployment
```

## Design System

### Colors
- **Base**: Warm cream (#FAF7F2), Soft beige (#F0EBE3)
- **Primary Accent**: Sage green (#9CAF88)
- **Secondary Accent**: Soft cyan (#7EC8C8)
- **Fun Mode Accents**: Turquoise (#40E0D0), Light coral (#F08080)

### Typography
- **Display**: Space Grotesk (headings, body)
- **Mono**: JetBrains Mono (code, tech elements)
- **Pixel**: Silkscreen (accents, mode toggle - 8-bit feel)

## Key Features
1. **Mode Toggle**: Switch between Professional and Fun modes with animated transitions
2. **Bento Grid**: Asymmetric card layout for experiences/projects
3. **Scroll Animations**: GSAP ScrollTrigger for reveal animations
4. **Expandable Cards**: Click to reveal detailed content

## Commands
```bash
npm run dev      # Development server (http://localhost:3000)
npm run build    # Build for production
npm run generate # Generate static files to .output/public/
npm run preview  # Preview production build
```

## Deployment
- Automatic via GitHub Actions on push to main
- Static files served from GitHub Pages
- Custom domain can be configured in repo Settings > Pages

## Content Data
- Experience/Project data hardcoded in section components
- Images stored in public/images/
- No CMS - edit Vue files directly for content changes

## Animation Notes
- GSAP initialized in `plugins/gsap.client.ts` (client-only)
- ScrollTrigger for scroll-based animations
- Mode transitions use Vue Transitions + GSAP
- All animations respect `prefers-reduced-motion`

## Common Tasks

### Add new project
Edit the `projects` array in `app/components/sections/ProjectsShowcase.vue`

### Add new experience
Edit the `experiences` array in `app/components/sections/ExperienceGrid.vue`

### Change colors
Update `tailwind.config.ts` theme.extend.colors and `assets/css/main.css` CSS variables

### Modify animations
Check `app/composables/useScrollAnimations.ts` for reusable animation functions

### Update contact info
Edit `app/components/layout/Footer.vue` socialLinks array

## Mode Toggle Behavior
- State managed in `app/composables/useMode.ts`
- Toggle button in `app/components/layout/ModeToggle.vue`
- Professional mode: Shows Experience, Projects, Skills sections
- Fun mode: Shows Hobbies, Media, Fun Facts sections
- Color palette shifts based on mode (CSS variables + Tailwind classes)

## Important Notes
- Node.js 20+ required for Nuxt 3
- GSAP animations are client-side only (see `.client.ts` plugin)
- GitHub Pages requires static generation (`npm run generate`)
- All paths are relative (baseURL: '/')
