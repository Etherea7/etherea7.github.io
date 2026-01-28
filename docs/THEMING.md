# Theming Guide

This guide explains how to customize the terminal portfolio's visual appearance.

## Color System

The terminal uses CSS custom properties (variables) defined in `app/assets/css/main.css`. All colors can be customized by modifying these variables.

### Core Colors

```css
:root {
  /* Backgrounds */
  --terminal-bg: #0D1117;           /* Main terminal background */
  --terminal-bg-secondary: #161B22; /* Sidebar, cards, inputs */
  --terminal-bg-elevated: #21262D;  /* Hover states, highlights */

  /* Terminal Green (Primary) */
  --terminal-green: #4ADE80;        /* Main terminal text, prompts */
  --terminal-green-dim: #22C55E;    /* Secondary terminal elements */
  --terminal-green-glow: #00FF0040; /* Glow effects (with alpha) */

  /* Accent Colors */
  --terminal-cyan: #22D3EE;         /* Links, project highlights */
  --terminal-yellow: #FACC15;       /* Warnings, skill badges */
  --terminal-magenta: #E879F9;      /* Experience highlights */
  --terminal-orange: #FB923C;       /* Interests, hobbies */
  --terminal-red: #F87171;          /* Errors, alerts */

  /* Text Colors */
  --terminal-text: #E6EDF3;         /* Primary content text */
  --terminal-text-muted: #8B949E;   /* Secondary text, comments */
  --terminal-text-subtle: #484F58;  /* Timestamps, placeholders */

  /* Borders & UI */
  --terminal-border: #30363D;       /* Card borders, dividers */
  --terminal-scrollbar: #484F58;    /* Scrollbar thumb */
}
```

### Creating Custom Themes

To create a custom theme, create a new CSS file or add a class that overrides these variables:

```css
/* Example: Amber/Orange theme */
.theme-amber {
  --terminal-bg: #1A1410;
  --terminal-green: #F59E0B;
  --terminal-green-dim: #D97706;
  --terminal-green-glow: #F59E0B40;
  --terminal-cyan: #FBBF24;
}

/* Example: Purple/Cyberpunk theme */
.theme-cyberpunk {
  --terminal-bg: #0F0A1A;
  --terminal-green: #A855F7;
  --terminal-green-dim: #9333EA;
  --terminal-cyan: #EC4899;
}
```

Apply custom themes by adding the class to the root element in `app/layouts/default.vue`.

## Visual Effects

### Scanlines

The CRT scanline effect intensity can be adjusted:

```css
:root {
  --scanline-opacity: 0.03; /* 0 = off, 0.1 = very visible */
}
```

To disable scanlines entirely, set to `0` or remove the `.terminal-scanlines` class from the layout.

### Text Glow

The green terminal glow effect:

```css
:root {
  --crt-glow-spread: 2px; /* Increase for more glow, 0 to disable */
}
```

### Cursor Blink

Modify the cursor blink animation in `tailwind.config.ts`:

```ts
animation: {
  'cursor-blink': 'blink 1s step-end infinite', // Change timing
}
```

## Typography

### Fonts

The terminal uses these font families (configured in `tailwind.config.ts`):

- **Terminal text**: JetBrains Mono (monospace)
- **Pixel accents**: Silkscreen (for retro elements)
- **Display text**: Space Grotesk (headings in cards)

Fonts are loaded via Google Fonts in `nuxt.config.ts`. To change fonts:

1. Update the Google Fonts link in `nuxt.config.ts`
2. Update `fontFamily` in `tailwind.config.ts`
3. Update font classes in `main.css` if needed

### Font Sizes

Terminal text sizes follow Tailwind's scale. Common sizes used:

- Prompt/commands: `text-sm` (14px)
- Output text: `text-sm` or `text-base`
- Card titles: `text-lg` or `text-xl`
- ASCII art: `text-xs` (12px)

## Tailwind Configuration

The terminal colors are also available as Tailwind classes:

```html
<div class="bg-terminal-bg text-terminal-green border-terminal-border">
  <!-- Uses CSS variables via Tailwind -->
</div>
```

See `tailwind.config.ts` for the full color mapping.

## Accessibility

### Reduced Motion

All animations respect the `prefers-reduced-motion` media query. When enabled:

- Scanline animations are disabled
- Text glow is removed
- Typewriter effect types instantly
- Transitions are minimized

### High Contrast

The default terminal theme already provides high contrast (light text on dark background). The WCAG contrast ratio for:

- Green on dark: ~8:1 (AAA compliant)
- White text on dark: ~15:1 (AAA compliant)

## Quick Customization Checklist

1. **Change primary color**: Modify `--terminal-green` and related variables
2. **Change background**: Modify `--terminal-bg` and `--terminal-bg-secondary`
3. **Disable effects**: Set `--scanline-opacity: 0` and `--crt-glow-spread: 0`
4. **Change fonts**: Update Google Fonts link and Tailwind config
5. **Adjust animations**: Modify keyframes in Tailwind config or CSS
