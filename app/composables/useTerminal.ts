import { ref, computed } from 'vue'
import type { Component } from 'vue'

export type ViewType = 'home' | 'projects' | 'experience' | 'skills' | 'interests' | 'about' | 'contact' | 'help'

export interface TerminalEntry {
  id: string
  type: 'command' | 'output' | 'error' | 'system'
  content: string
  component?: Component
  timestamp: Date
}

// Shared state across components
const history = ref<TerminalEntry[]>([])
const currentView = ref<ViewType>('home')
const isTyping = ref(false)
const sidebarExpanded = ref(true)
const theme = ref('default')

let entryIdCounter = 0

export function useTerminal() {
  // Generate unique ID for entries
  const generateId = () => {
    entryIdCounter++
    return `entry-${entryIdCounter}-${Date.now()}`
  }

  // Add a new entry to history
  const addEntry = (entry: Omit<TerminalEntry, 'id' | 'timestamp'>) => {
    history.value.push({
      ...entry,
      id: generateId(),
      timestamp: new Date(),
    })
  }

  // Add command echo
  const addCommand = (command: string) => {
    addEntry({
      type: 'command',
      content: command,
    })
  }

  // Add output (can be string or component)
  const addOutput = (content: string, component?: Component) => {
    addEntry({
      type: 'output',
      content,
      component,
    })
  }

  // Add error message
  const addError = (message: string) => {
    addEntry({
      type: 'error',
      content: message,
    })
  }

  // Add system message
  const addSystem = (message: string) => {
    addEntry({
      type: 'system',
      content: message,
    })
  }

  // Clear terminal history
  const clearHistory = () => {
    history.value = []
  }

  // Set current view
  const setView = (view: ViewType) => {
    currentView.value = view
    // Collapse sidebar when showing content (except home)
    sidebarExpanded.value = view === 'home'
  }

  // Check if there's content being displayed
  const hasContent = computed(() => currentView.value !== 'home')

  // Toggle sidebar
  const toggleSidebar = () => {
    sidebarExpanded.value = !sidebarExpanded.value
  }

  // Set typing state
  const setTyping = (value: boolean) => {
    isTyping.value = value
  }


  return {
    // State
    history,
    currentView,
    isTyping,
    sidebarExpanded,
    hasContent,
    theme,

    // Actions
    addEntry,
    addCommand,
    addOutput,
    addError,
    addSystem,
    clearHistory,
    setView,
    toggleSidebar,
    setTyping,
    setTheme: (newTheme: string) => theme.value = newTheme,
  }
}
