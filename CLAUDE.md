# Emmanuel's Terminal Portfolio - Project Context

## Overview
Interactive terminal-based portfolio website built with Nuxt 3. Users navigate content by typing commands in a simulated terminal interface.

## Tech Stack
- **Framework**: Nuxt 3 (Static Site Generation)
- **Styling**: Tailwind CSS with terminal theme
- **Animations**: GSAP (typewriter, transitions)
- **Deployment**: GitHub Pages via GitHub Actions

## Project Structure
```
portfolio/
├── app/
│   ├── pages/index.vue              # Single page with terminal layout
│   ├── components/
│   │   ├── terminal/                # Terminal UI components
│   │   │   ├── TerminalLayout.vue   # Main split layout container
│   │   │   ├── TerminalSidebar.vue  # Left profile panel
│   │   │   ├── TerminalWindow.vue   # Right terminal area
│   │   │   ├── TerminalInput.vue    # Command input with suggestions
│   │   │   ├── TerminalOutput.vue   # History/output container
│   │   │   ├── TerminalLine.vue     # Single output line
│   │   │   └── TerminalWelcome.vue  # ASCII art welcome
│   │   ├── content/                 # Content display components
│   │   │   ├── ContentCard.vue      # Base card component
│   │   │   ├── ProjectCard.vue      # Project display
│   │   │   ├── ExperienceCard.vue   # Work experience
│   │   │   ├── SkillsGrid.vue       # Skills by category
│   │   │   └── InterestsDisplay.vue # Hobbies/interests
│   │   └── ui/                      # Reusable UI components
│   │       ├── TechIcon.vue         # Tech badge with icon
│   │       ├── TypewriterText.vue   # Typing animation
│   │       ├── SocialIcon.vue       # Social link button
│   │       ├── CommandSuggestions.vue # Command dropdown
│   │       └── DetailModal.vue      # Expanded details modal
│   ├── composables/
│   │   ├── useTerminal.ts           # Terminal state management
│   │   ├── useCommands.ts           # Command parsing/execution
│   │   └── useTypewriter.ts         # Typewriter animation
│   ├── data/
│   │   ├── resume.ts                # Experiences, projects, skills, interests
│   │   ├── profile.ts               # Sidebar profile data
│   │   ├── commands.ts              # Command definitions
│   │   ├── techIcons.ts             # Tech to icon mapping
│   │   └── ascii.ts                 # ASCII art content
│   ├── plugins/
│   │   └── gsap.client.ts           # GSAP initialization
│   ├── layouts/
│   │   └── default.vue              # Minimal layout wrapper
│   └── assets/css/
│       ├── main.css                 # Terminal theme variables
│       └── terminal.css             # CRT effects, animations
├── public/images/                   # Profile image, assets
├── docs/                            # Documentation
│   ├── THEMING.md                   # Color/effect customization
│   ├── CONTENT.md                   # Adding content guide
│   └── COMPONENTS.md                # Component API reference
├── nuxt.config.ts                   # Nuxt configuration
├── tailwind.config.ts               # Tailwind theme
└── .github/workflows/deploy.yml     # GitHub Pages deployment
```

## Terminal Commands

| Command | Aliases | Description |
|---------|---------|-------------|
| `/projects` | `/proj`, `/p` | Display projects |
| `/work-experience` | `/exp`, `/work`, `/w` | Work history |
| `/skills` | `/skill`, `/tech`, `/s` | Tech stack |
| `/interests` | `/hobbies`, `/fun`, `/i` | Personal interests |
| `/about` | `/me`, `/bio`, `/a` | About me |
| `/contact` | `/email`, `/c` | Contact info |
| `/home` | `/h`, `/start` | Return to welcome |
| `/help` | `/?` | Show commands |
| `/clear` | `/cls` | Clear terminal |

### Easter Eggs
- `/sudo` - Permission denied joke
- `/matrix` - Matrix rain effect
- `/coffee` - ASCII coffee cup
- `/hack` - Fake hacking animation
- `/vim` - Vim escape joke

## Design System

### Colors (CSS Variables)
- **Background**: `--terminal-bg` (#0D1117)
- **Secondary**: `--terminal-bg-secondary` (#161B22)
- **Green**: `--terminal-green` (#4ADE80)
- **Cyan**: `--terminal-cyan` (#22D3EE)
- **Text**: `--terminal-text` (#E6EDF3)
- **Border**: `--terminal-border` (#30363D)

### Typography
- **Terminal**: JetBrains Mono
- **Pixel accents**: Silkscreen

### Visual Effects
- Scanline overlay (CRT effect)
- Text glow on terminal green
- Blinking cursor
- Typewriter text animation

## Commands
```bash
npm run dev      # Development server (http://localhost:3000)
npm run build    # Build for production
npm run generate # Generate static files
npm run preview  # Preview production build
```

## Common Tasks

### Add new project
Edit `projects` array in `app/data/resume.ts`

### Add new experience
Edit `experiences` array in `app/data/resume.ts`

### Add new skill
1. Add to appropriate category in `skills` object in `app/data/resume.ts`
2. Add icon mapping in `app/data/techIcons.ts` if new tech

### Update profile
Edit `app/data/profile.ts` for sidebar content

### Change theme colors
Edit CSS variables in `app/assets/css/main.css`

### Add new command
1. Add command definition in `app/data/commands.ts`
2. Implement handler in `app/composables/useCommands.ts`

### Modify ASCII art
Edit `app/data/ascii.ts`

## Layout Behavior

### Desktop (>1024px)
- Split layout: Sidebar (40%) + Terminal (60%)
- After command: Sidebar (33%) + Content (67%)
- Smooth width transitions

### Tablet (768-1024px)
- Collapsible sidebar with toggle button
- Full-width terminal when collapsed

### Mobile (<768px)
- Sidebar hidden by default
- Floating profile button opens drawer
- Full-width terminal

## Key Features
1. **Command Input**: Type commands to navigate
2. **Tab Completion**: Auto-complete commands
3. **Command Suggestions**: Dropdown while typing
4. **History Navigation**: Up/Down arrows for past commands
5. **Typewriter Effect**: Animated text output
6. **Modal Details**: Click cards for full details
7. **Responsive Design**: Works on all screen sizes

## Important Notes
- Node.js 22+ required
- GSAP animations are client-side only
- GitHub Pages requires `npm run generate`
- All animations respect `prefers-reduced-motion`
- Profile image goes in `public/images/`
