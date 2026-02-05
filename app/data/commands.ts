export interface Command {
  name: string
  aliases: string[]
  description: string
  usage: string
  category: 'navigation' | 'utility' | 'easter-egg'
}

export const commands: Command[] = [
  // Navigation Commands
  {
    name: 'projects',
    aliases: ['proj', 'p'],
    description: 'Display my projects and side projects',
    usage: '/projects',
    category: 'navigation',
  },
  {
    name: 'work-experience',
    aliases: ['experience', 'exp', 'work', 'w'],
    description: 'View my work experience history',
    usage: '/work-experience',
    category: 'navigation',
  },
  {
    name: 'skills',
    aliases: ['skill', 'tech', 'stack', 's'],
    description: 'Browse my technical skills and certifications',
    usage: '/skills',
    category: 'navigation',
  },
  {
    name: 'interests',
    aliases: ['hobbies', 'fun', 'i'],
    description: 'Discover my personal interests and hobbies',
    usage: '/interests',
    category: 'navigation',
  },
  {
    name: 'about',
    aliases: ['me', 'bio', 'a'],
    description: 'Learn more about me',
    usage: '/about',
    category: 'navigation',
  },
  {
    name: 'contact',
    aliases: ['email', 'c'],
    description: 'Get my contact information',
    usage: '/contact',
    category: 'navigation',
  },
  {
    name: 'home',
    aliases: ['h', 'start', 'welcome'],
    description: 'Return to the welcome screen',
    usage: '/home',
    category: 'navigation',
  },

  // Utility Commands
  {
    name: 'help',
    aliases: ['?', 'commands'],
    description: 'Show available commands',
    usage: '/help',
    category: 'utility',
  },
  {
    name: 'clear',
    aliases: ['cls', 'clr'],
    description: 'Clear the terminal screen',
    usage: '/clear',
    category: 'utility',
  },

  // Easter Egg Commands
  {
    name: 'sudo',
    aliases: ['su'],
    description: 'Nice try...',
    usage: '/sudo [command]',
    category: 'easter-egg',
  },
  {
    name: 'matrix',
    aliases: ['neo'],
    description: 'Enter the Matrix',
    usage: '/matrix',
    category: 'easter-egg',
  },
  {
    name: 'coffee',
    aliases: ['brew', 'cafe'],
    description: 'Brew some coffee',
    usage: '/coffee',
    category: 'easter-egg',
  },
  {
    name: 'hack',
    aliases: ['hacker'],
    description: 'Initiate hacking sequence',
    usage: '/hack',
    category: 'easter-egg',
  },
  {
    name: 'vim',
    aliases: ['vi', 'nvim'],
    description: 'Open vim',
    usage: '/vim',
    category: 'easter-egg',
  },
  {
    name: 'neofetch',
    aliases: ['neowof', 'fetch'],
    description: 'Display system information',
    usage: '/neofetch',
    category: 'easter-egg',
  },
  {
    name: 'snake',
    aliases: ['game', 'play'],
    description: 'Play a game of snake',
    usage: '/snake',
    category: 'easter-egg',
  },
  {
    name: 'theme',
    aliases: ['colors', 'style'],
    description: 'Change terminal theme (default, ubuntu, matrix, cyberpunk)',
    usage: '/theme [name]',
    category: 'utility',
  },
]

// Get all command names and aliases for matching
export function getAllCommandNames(): string[] {
  const names: string[] = []
  commands.forEach(cmd => {
    names.push(cmd.name)
    names.push(...cmd.aliases)
  })
  return names
}

// Find command by name or alias
export function findCommand(input: string): Command | undefined {
  const normalizedInput = input.toLowerCase().replace(/^\//, '')
  return commands.find(
    cmd => cmd.name === normalizedInput || cmd.aliases.includes(normalizedInput)
  )
}

// Get suggestions based on partial input
export function getCommandSuggestions(input: string): Command[] {
  if (!input) return []
  const normalizedInput = input.toLowerCase().replace(/^\//, '')

  return commands.filter(cmd => {
    if (cmd.name.startsWith(normalizedInput)) return true
    return cmd.aliases.some(alias => alias.startsWith(normalizedInput))
  })
}
