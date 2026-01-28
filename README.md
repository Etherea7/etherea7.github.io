# Emmanuel's Terminal Portfolio

An interactive terminal-based portfolio website built with Nuxt 3. Navigate through my work, projects, and interests by typing commands in a simulated terminal interface.

## Features

- **Terminal Interface**: Navigate using familiar command-line commands
- **Split Layout**: Profile sidebar + interactive terminal area
- **Command System**: Tab completion, command history, and suggestions
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Dark Theme**: Hacker-style black/green aesthetic with CRT effects
- **Easter Eggs**: Hidden commands for a bit of fun

## Commands

| Command | Aliases | Description |
|---------|---------|-------------|
| `/projects` | `/p`, `/proj` | View my projects |
| `/work-experience` | `/w`, `/exp` | See work history |
| `/skills` | `/s`, `/tech` | Browse tech stack |
| `/interests` | `/i`, `/hobbies` | Personal interests |
| `/about` | `/a`, `/me` | About me |
| `/contact` | `/c`, `/email` | Contact information |
| `/home` | `/h` | Return to welcome screen |
| `/help` | `/?` | Show all commands |
| `/clear` | `/cls` | Clear terminal |

### Keyboard Shortcuts

- **Tab**: Auto-complete commands
- **Up/Down**: Navigate command history
- **Esc**: Close modals

## Tech Stack

- **Framework**: Nuxt 3 (Vue 3)
- **Styling**: Tailwind CSS
- **Animations**: GSAP
- **Deployment**: GitHub Pages
- **Icons**: Nuxt Icon (Phosphor, Simple Icons, Logos)

## Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Generate static site (for GitHub Pages)
npm run generate

# Preview production build
npm run preview
```

## Project Structure

```
portfolio/
├── app/
│   ├── components/
│   │   ├── terminal/    # Terminal UI components
│   │   ├── content/     # Content display components
│   │   └── ui/          # Reusable UI components
│   ├── composables/     # Vue composables
│   ├── data/            # Content data files
│   ├── pages/           # Page components
│   └── assets/css/      # Styles
├── docs/                # Documentation
└── public/              # Static assets
```

## Customization

### Adding Content

- **Projects/Experience**: Edit `app/data/resume.ts`
- **Profile**: Edit `app/data/profile.ts`
- **Tech Icons**: Edit `app/data/techIcons.ts`
- **ASCII Art**: Edit `app/data/ascii.ts`
- **Commands**: Edit `app/data/commands.ts`

### Theming

- **Colors**: Edit CSS variables in `app/assets/css/main.css`
- **Effects**: Adjust scanline opacity and glow in CSS variables

See `docs/THEMING.md` for detailed customization guide.

## Documentation

- [Theming Guide](docs/THEMING.md) - Customize colors and effects
- [Content Guide](docs/CONTENT.md) - Add projects, experiences, skills
- [Components Reference](docs/COMPONENTS.md) - Component API documentation

## Deployment

The site automatically deploys to GitHub Pages on push to main via GitHub Actions.

```bash
# Generate static site
npm run generate

# Files are output to .output/public/
```

## License

MIT

---

Built with Nuxt 3 and deployed on GitHub Pages.
