# Content Management Guide

This guide explains how to add, edit, and manage content in the terminal portfolio.

## Data Files Location

All content is stored in TypeScript files under `app/data/`:

```
app/data/
├── resume.ts      # Work experience, projects, skills, interests
├── profile.ts     # Sidebar profile information
├── commands.ts    # Terminal command definitions
├── techIcons.ts   # Technology to icon mapping
└── ascii.ts       # ASCII art content
```

## Adding Work Experience

Edit `app/data/resume.ts`:

```typescript
export const experiences: Experience[] = [
  {
    id: 'unique-id',           // Unique identifier (kebab-case)
    company: 'Company Name',
    role: 'Your Job Title',
    duration: 'Jan 2024 - Present',  // or just 'Present' for current
    description: 'Brief one-line description of the role.',
    learnings: [
      'Achievement or responsibility #1',
      'Achievement or responsibility #2',
      'Achievement or responsibility #3',
    ],
    technologies: ['Python', 'React', 'AWS'],  // Must match techIcons.ts
    type: 'work',
  },
  // ... more experiences
]
```

**Tips:**
- Keep `description` to 1-2 sentences
- List 3-5 `learnings` as bullet points
- Use technology names that exist in `techIcons.ts` for proper icons

## Adding Projects

Projects use the same interface as experiences. Edit `app/data/resume.ts`:

```typescript
export const projects: Experience[] = [
  {
    id: 'project-id',
    company: 'Project Context',     // e.g., 'Personal', 'Hackathon', 'School'
    role: 'Project Name',
    duration: 'Timeline or Status',
    description: 'What the project does.',
    learnings: [
      'Key feature or technology used',
      'Problem solved or impact',
    ],
    technologies: ['Vue 3', 'Firebase', 'Tailwind'],
    type: 'project',
    link: 'https://github.com/you/project',  // Optional: external link
  },
]
```

## Adding Skills

Skills are organized by category in `app/data/resume.ts`:

```typescript
export const skills = {
  languages: ['Python', 'JavaScript', 'TypeScript', 'SQL'],
  frameworks: ['Vue 3', 'Nuxt', 'React', 'Next.js'],
  data: ['Pandas', 'Spark', 'Tableau'],
  ai: ['LangChain', 'PyTorch', 'LLMs', 'RAG'],
  tools: ['Git', 'Docker', 'AWS', 'Firebase'],
}
```

**Adding a new category:**
1. Add the new key to the `skills` object
2. Update `SkillsGrid.vue` to display the new category

## Adding Interests/Hobbies

Edit the `interests` array in `app/data/resume.ts`:

```typescript
export const interests: Interest[] = [
  {
    id: 'gaming',
    name: 'Gaming',
    icon: 'ph:game-controller-duotone',  // Phosphor icon name
    description: 'Short description of this interest',
    details: ['Specific game 1', 'Specific game 2'],  // Optional specifics
  },
]
```

## Updating Profile Information

Edit `app/data/profile.ts`:

```typescript
export const profile: ProfileData = {
  profileImage: '/images/profile.jpg',  // Path in public/ folder
  name: 'Your Name',
  title: 'Your Title',
  status: {
    label: 'Currently at',
    company: 'Company Name',
    active: true,  // Shows green dot indicator
  },
  bio: 'A brief bio about yourself.',
  socials: [
    { name: 'GitHub', url: 'https://github.com/you', icon: 'ph:github-logo' },
    { name: 'LinkedIn', url: 'https://linkedin.com/in/you', icon: 'ph:linkedin-logo' },
    { name: 'Email', url: 'mailto:you@email.com', icon: 'ph:envelope' },
  ],
  topSkills: ['Python', 'Vue 3', 'Docker'],  // Shown in sidebar
  currentlyWorkingOn: 'Brief description of current work',
}
```

## Adding Technology Icons

When adding new technologies, update `app/data/techIcons.ts`:

```typescript
export const techIcons: Record<string, TechIconMapping> = {
  'New Tech': {
    name: 'New Tech',
    icon: 'logos:new-tech',  // Icon from iconify
    color: 'text-blue-400', // Tailwind color class
  },
  // ...
}
```

**Finding icons:**
- Visit [Iconify](https://icon-sets.iconify.design/)
- Search for your technology
- Use the full icon name (e.g., `logos:python`, `ph:code`)

## Adding ASCII Art

Edit `app/data/ascii.ts` to customize the welcome message:

```typescript
export const welcomeArt = `
   Your ASCII art here
   Can be multiple lines
`

export const commandHints = `
  Type a command to explore:
    /projects  - View my projects
    /skills    - See my tech stack
`
```

**Tips for ASCII art:**
- Use a monospace font when creating
- Keep width under 60 characters for mobile
- Test rendering in the terminal

## Adding Custom Commands

Edit `app/data/commands.ts`:

```typescript
export const commands: Command[] = [
  {
    name: 'custom',
    aliases: ['c', 'cu'],           // Short versions
    description: 'What this command does',
    usage: '/custom [args]',
    category: 'navigation',         // or 'utility', 'easter-egg'
  },
]
```

Then implement the command handler in `app/composables/useCommands.ts`.

## Content Best Practices

1. **Keep descriptions concise** - Terminal UI works best with brief text
2. **Use consistent formatting** - Same structure for all experiences/projects
3. **Match technology names** - Ensure tech names match `techIcons.ts` exactly
4. **Test on mobile** - Long text may wrap awkwardly on small screens
5. **Update profile image** - Place in `public/images/` folder

## Fact-Checking Professional Content

Employment and project claims must come from a direct user statement or a
public source. Do not infer internal duties, dates, technologies, achievements,
or graduation status from a job title or company name.
