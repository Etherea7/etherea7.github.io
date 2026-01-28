# Component Reference

This document provides API reference for all terminal portfolio components.

## Terminal Components

### TerminalLayout

Main container that manages the split-screen layout.

**Location:** `app/components/terminal/TerminalLayout.vue`

**Props:** None (uses composables for state)

**Slots:**
- Default slot renders terminal content

**Features:**
- Responsive sidebar (hidden on mobile)
- Animated width transitions
- Mobile drawer toggle

---

### TerminalSidebar

Left panel displaying profile information.

**Location:** `app/components/terminal/TerminalSidebar.vue`

**Props:** None (reads from `profile.ts`)

**Sections:**
- Profile image
- Name and title
- Current status with indicator
- Bio text
- Social links
- Top skills badges
- "Currently working on" section

---

### TerminalWindow

Main terminal area containing output and input.

**Location:** `app/components/terminal/TerminalWindow.vue`

**Props:** None (uses `useTerminal` composable)

**Features:**
- Scrollable output history
- Auto-scroll to bottom on new content
- Contains TerminalOutput and TerminalInput

---

### TerminalInput

Command input field with prompt.

**Location:** `app/components/terminal/TerminalInput.vue`

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `prompt` | `string` | `'visitor@emmanuel.dev ~ $'` | Command prompt text |

**Emits:**
| Event | Payload | Description |
|-------|---------|-------------|
| `submit` | `string` | Emitted when command is submitted |

**Features:**
- Blinking cursor animation
- Command history navigation (up/down arrows)
- Tab completion
- Command suggestions dropdown

---

### TerminalOutput

Container for terminal history/output.

**Location:** `app/components/terminal/TerminalOutput.vue`

**Props:** None (uses `useTerminal` composable)

**Features:**
- Renders TerminalLine components
- Manages typewriter animation queue
- Supports different output types

---

### TerminalLine

Single line or block of terminal output.

**Location:** `app/components/terminal/TerminalLine.vue`

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `entry` | `TerminalEntry` | required | Entry data to render |

**Entry Types:**
- `command` - User input with prompt echo
- `output` - Command result (text or component)
- `error` - Error message in red
- `system` - System message in muted color

---

### TerminalWelcome

ASCII art welcome message and command hints.

**Location:** `app/components/terminal/TerminalWelcome.vue`

**Props:** None (reads from `ascii.ts`)

**Features:**
- ASCII art name banner
- Available commands list
- Typewriter reveal animation

---

## Content Components

### ContentCard

Base card component for all content types.

**Location:** `app/components/content/ContentCard.vue`

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | required | Card title |
| `subtitle` | `string` | `''` | Secondary text |
| `tags` | `string[]` | `[]` | Technology tags |
| `clickable` | `boolean` | `true` | Enable click interaction |
| `accentColor` | `string` | `'cyan'` | Accent color variant |

**Emits:**
| Event | Payload | Description |
|-------|---------|-------------|
| `click` | none | Emitted when card is clicked |

**Slots:**
- `default` - Main card content
- `footer` - Footer area content

---

### ProjectCard

Project display card extending ContentCard.

**Location:** `app/components/content/ProjectCard.vue`

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `project` | `Experience` | required | Project data object |

**Features:**
- Project name and context
- Description text
- Technology icons
- External link indicator
- Click to open detail modal

---

### ExperienceCard

Work experience card extending ContentCard.

**Location:** `app/components/content/ExperienceCard.vue`

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `experience` | `Experience` | required | Experience data object |

**Features:**
- Company and role
- Duration badge
- Description
- Technology icons
- Click to open detail modal

---

### SkillsGrid

Grid display of skills by category.

**Location:** `app/components/content/SkillsGrid.vue`

**Props:** None (reads from `resume.ts`)

**Features:**
- Categorized skill sections
- TechIcon for each skill
- Responsive grid layout

---

### InterestsDisplay

Hobbies and interests display.

**Location:** `app/components/content/InterestsDisplay.vue`

**Props:** None (reads from `resume.ts`)

**Features:**
- Interest cards with icons
- Detail expansion
- Playful styling

---

## UI Components

### TechIcon

Technology badge with icon.

**Location:** `app/components/ui/TechIcon.vue`

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | required | Technology name |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Icon size |
| `showLabel` | `boolean` | `false` | Show text label |

**Features:**
- Auto-maps to icon from techIcons.ts
- Fallback for unknown technologies
- Tooltip with full name

---

### TypewriterText

Text with typewriter animation.

**Location:** `app/components/ui/TypewriterText.vue`

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `text` | `string` | required | Text to animate |
| `speed` | `number` | `30` | Ms per character |
| `delay` | `number` | `0` | Start delay in ms |
| `showCursor` | `boolean` | `true` | Show blinking cursor |

**Emits:**
| Event | Payload | Description |
|-------|---------|-------------|
| `complete` | none | Fired when typing finishes |

---

### SocialIcon

Social media link button.

**Location:** `app/components/ui/SocialIcon.vue`

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | required | Platform name |
| `url` | `string` | required | Link URL |
| `icon` | `string` | required | Icon name |

---

### CommandSuggestions

Dropdown showing matching commands.

**Location:** `app/components/ui/CommandSuggestions.vue`

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `suggestions` | `Command[]` | `[]` | Matching commands |
| `selectedIndex` | `number` | `0` | Currently selected |
| `visible` | `boolean` | `false` | Show/hide dropdown |

**Emits:**
| Event | Payload | Description |
|-------|---------|-------------|
| `select` | `Command` | When suggestion is selected |

---

### DetailModal

Modal for expanded card details.

**Location:** `app/components/ui/DetailModal.vue`

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `item` | `Experience \| null` | `null` | Item to display |
| `show` | `boolean` | `false` | Modal visibility |

**Emits:**
| Event | Payload | Description |
|-------|---------|-------------|
| `close` | none | When modal should close |

**Features:**
- Backdrop click to close
- ESC key to close
- Full item details display
- Technology badges
- External link button

---

## Composables

### useTerminal

Terminal state management.

**Location:** `app/composables/useTerminal.ts`

**Returns:**
```typescript
{
  history: Ref<TerminalEntry[]>      // Output history
  currentView: Ref<ViewType>        // Current active view
  isTyping: Ref<boolean>            // Typewriter active
  sidebarExpanded: Ref<boolean>     // Sidebar visibility
  addEntry: (entry) => void         // Add to history
  clearHistory: () => void          // Clear all output
  setView: (view) => void           // Change active view
}
```

---

### useCommands

Command parsing and execution.

**Location:** `app/composables/useCommands.ts`

**Returns:**
```typescript
{
  commands: Command[]                    // All available commands
  executeCommand: (input) => void        // Parse and run command
  getSuggestions: (input) => Command[]   // Get matching commands
  commandHistory: Ref<string[]>          // Past commands
  historyIndex: Ref<number>              // Current history position
}
```

---

### useTypewriter

Typewriter animation utility.

**Location:** `app/composables/useTypewriter.ts`

**Returns:**
```typescript
{
  typewrite: (el, text, speed?) => Promise<void>
  isTyping: Ref<boolean>
  cancel: () => void
}
```
