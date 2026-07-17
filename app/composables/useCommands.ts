import { defineAsyncComponent, ref, markRaw } from 'vue'
import { useTerminal } from './useTerminal'
import { commands, findCommand, getCommandSuggestions, type Command } from '~/data/commands'
import {
  coffeeArt,
  sudoResponse,
  vimResponse,
  hackingLines,
} from '~/data/ascii'

const TerminalNeofetch = defineAsyncComponent(() => import('~/components/terminal/TerminalNeofetch.vue'))
const TerminalSnake = defineAsyncComponent(() => import('~/components/terminal/TerminalSnake.vue'))
const ContentProjectsGrid = defineAsyncComponent(() => import('~/components/content/ContentProjectsGrid.vue'))
const ContentExperienceList = defineAsyncComponent(() => import('~/components/content/ContentExperienceList.vue'))
const ContentSkillsGrid = defineAsyncComponent(() => import('~/components/content/ContentSkillsGrid.vue'))
const ContentInterestsDisplay = defineAsyncComponent(() => import('~/components/content/ContentInterestsDisplay.vue'))
const ContentAbout = defineAsyncComponent(() => import('~/components/content/ContentAbout.vue'))
const ContentContact = defineAsyncComponent(() => import('~/components/content/ContentContact.vue'))
const ContentHelp = defineAsyncComponent(() => import('~/components/content/ContentHelp.vue'))

// Command history for up/down navigation
const commandHistory = ref<string[]>([])
const historyIndex = ref(-1)

export function useCommands() {
  const terminal = useTerminal()

  // Execute a command
  const executeCommand = async (input: string) => {
    const trimmedInput = input.trim()

    if (!trimmedInput) return

    // Add to command history
    commandHistory.value.push(trimmedInput)
    historyIndex.value = commandHistory.value.length

    // Echo the command
    terminal.addCommand(trimmedInput)

    // Parse command
    const parts = trimmedInput.split(' ')
    const commandPart = parts[0].toLowerCase()

    // Check if it starts with /
    if (!commandPart.startsWith('/')) {
      terminal.addError(`Command not found: ${trimmedInput}`)
      terminal.addSystem('Type /help to see available commands')
      return
    }

    const cmd = findCommand(commandPart)

    if (!cmd) {
      terminal.addError(`Unknown command: ${commandPart}`)
      terminal.addSystem('Type /help to see available commands')
      return
    }

    // Execute command based on name
    const args = parts.slice(1)
    await handleCommand(cmd, args)
  }

  // Handle specific commands
  const handleCommand = async (cmd: Command, args: string[] = []) => {
    switch (cmd.name) {
      case 'home':
        terminal.clearHistory()
        terminal.setView('home')
        break

      case 'projects':
        terminal.setView('projects')
        terminal.addOutput('', markRaw(ContentProjectsGrid))
        break

      case 'work-experience':
        terminal.setView('experience')
        terminal.addOutput('', markRaw(ContentExperienceList))
        break

      case 'skills':
        terminal.setView('skills')
        terminal.addOutput('', markRaw(ContentSkillsGrid))
        break

      case 'interests':
        terminal.setView('interests')
        terminal.addOutput('', markRaw(ContentInterestsDisplay))
        break

      case 'about':
        terminal.setView('about')
        terminal.addOutput('', markRaw(ContentAbout))
        break

      case 'contact':
        terminal.setView('contact')
        terminal.addOutput('', markRaw(ContentContact))
        break

      case 'help':
        terminal.setView('help')
        terminal.addOutput('', markRaw(ContentHelp))
        break

      case 'clear':
        terminal.clearHistory()
        terminal.setView('home')
        break

      // Easter eggs
      case 'sudo':
        terminal.addOutput(sudoResponse)
        break

      case 'vim':
        terminal.addOutput(vimResponse)
        break

      case 'coffee':
        terminal.addOutput(coffeeArt)
        break

      case 'matrix':
        await runMatrixEffect()
        break

      case 'hack':
        await runHackingEffect()
        break

      case 'neofetch':
        // Dynamic import to avoid circular dependencies if any, though explicit import is better
        // We will assume explicit imports at top of file
        terminal.addOutput('', markRaw(TerminalNeofetch))
        break

      case 'snake':
        terminal.addOutput('', markRaw(TerminalSnake))
        break

      case 'theme':
        const themeName = args[0] || 'list'
        handleThemeCommand(themeName)
        break

      default:
        terminal.addError(`Command handler not implemented: ${cmd.name}`)
    }
  }

  // Theme handler
  const handleThemeCommand = (themeName: string) => {
    const validThemes = ['default', 'ubuntu', 'matrix', 'cyberpunk', 'retro']

    if (themeName === 'list') {
      terminal.addSystem(`Available themes: ${validThemes.join(', ')}`)
      return
    }

    if (validThemes.includes(themeName)) {
      terminal.setTheme(themeName)
      terminal.addSystem(`Theme changed to: ${themeName}`)
    } else {
      terminal.addError(`Unknown theme: ${themeName}`)
      terminal.addSystem(`Available themes: ${validThemes.join(', ')}`)
    }
  }

  // Matrix effect
  const runMatrixEffect = async () => {
    terminal.setTheme('matrix')
    terminal.addSystem('Entering the Matrix...')
    // The actual matrix animation would be handled by a component
    // This just triggers the state
    await sleep(2000)
    terminal.addOutput('You chose the red pill. Welcome back to reality.')
  }

  // Hacking effect
  const runHackingEffect = async () => {
    terminal.setTheme('matrix')
    terminal.setTyping(true)
    for (const line of hackingLines) {
      terminal.addSystem(line)
      await sleep(100)
    }
    terminal.setTyping(false)
    terminal.addSystem('Access Granted.')
    setTimeout(() => terminal.setTheme('default'), 2000)
  }

  // Get suggestions for autocomplete
  const getSuggestions = (input: string): Command[] => {
    if (!input || !input.startsWith('/')) return []
    return getCommandSuggestions(input)
  }

  // Navigate command history
  const navigateHistory = (direction: 'up' | 'down'): string => {
    if (commandHistory.value.length === 0) return ''

    if (direction === 'up') {
      if (historyIndex.value > 0) {
        historyIndex.value--
      }
    } else {
      if (historyIndex.value < commandHistory.value.length - 1) {
        historyIndex.value++
      } else {
        historyIndex.value = commandHistory.value.length
        return ''
      }
    }

    return commandHistory.value[historyIndex.value] || ''
  }

  // Tab completion
  const tabComplete = (input: string): string => {
    const suggestions = getSuggestions(input)
    if (suggestions.length === 1) {
      return `/${suggestions[0].name}`
    }
    return input
  }

  // Reset history navigation
  const resetHistoryIndex = () => {
    historyIndex.value = commandHistory.value.length
  }

  return {
    commands,
    commandHistory,
    historyIndex,
    executeCommand,
    getSuggestions,
    navigateHistory,
    tabComplete,
    resetHistoryIndex,
  }
}

// Helper function
function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}
