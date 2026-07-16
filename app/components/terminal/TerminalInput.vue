<script setup lang="ts">
import { ref, computed, watch, onMounted, nextTick } from 'vue'
import { useCommands } from '~/composables/useCommands'

const { executeCommand, getSuggestions, navigateHistory, tabComplete, resetHistoryIndex } = useCommands()

const input = ref('')
const inputRef = ref<HTMLInputElement | null>(null)
const showSuggestions = ref(false)
const selectedSuggestionIndex = ref(0)
const cursorPosition = ref(0)
const activeSuggestionId = computed(() => (
  showSuggestions.value && suggestions.value.length > 0
    ? `terminal-command-suggestion-${selectedSuggestionIndex.value}`
    : undefined
))

// Get matching suggestions
const suggestions = computed(() => {
  if (!input.value || !input.value.startsWith('/')) {
    return []
  }
  return getSuggestions(input.value)
})

// Watch input changes
watch(input, (newValue) => {
  showSuggestions.value = newValue.startsWith('/') && suggestions.value.length > 0
  selectedSuggestionIndex.value = 0
  // Update cursor position on input change
  nextTick(() => {
    updateCursorPosition()
  })
})

const updateCursorPosition = () => {
  if (inputRef.value) {
    cursorPosition.value = inputRef.value.selectionStart || 0
  }
}

// Handle form submission
const handleSubmit = () => {
  const selectedSuggestion = showSuggestions.value
    ? suggestions.value[selectedSuggestionIndex.value]
    : undefined
  const command = selectedSuggestion ? `/${selectedSuggestion.name}` : input.value.trim()

  showSuggestions.value = false
  if (!command) return

  executeCommand(command)
  input.value = ''
  cursorPosition.value = 0
  resetHistoryIndex()
}

// Handle keyboard navigation
const handleKeydown = (event: KeyboardEvent) => {
  // Defer cursor update to next tick to capture new position after keypress
  setTimeout(updateCursorPosition, 0)

  if (event.key === 'ArrowUp') {
    event.preventDefault()
    if (showSuggestions.value && suggestions.value.length > 0) {
      // Navigate suggestions
      selectedSuggestionIndex.value = Math.max(0, selectedSuggestionIndex.value - 1)
    } else {
      // Navigate command history
      const historyCommand = navigateHistory('up')
      if (historyCommand !== null) {
        input.value = historyCommand
        // Move cursor to end
        nextTick(() => {
          if (inputRef.value) {
            inputRef.value.selectionStart = inputRef.value.selectionEnd = input.value.length
            updateCursorPosition()
          }
        })
      }
    }
  } else if (event.key === 'ArrowDown') {
    event.preventDefault()
    if (showSuggestions.value && suggestions.value.length > 0) {
      // Navigate suggestions
      selectedSuggestionIndex.value = Math.min(suggestions.value.length - 1, selectedSuggestionIndex.value + 1)
    } else {
      // Navigate command history
      const historyCommand = navigateHistory('down')
      // historyCommand can be null if we go back to the empty input
      input.value = historyCommand || ''
      nextTick(() => {
        if (inputRef.value) {
          inputRef.value.selectionStart = inputRef.value.selectionEnd = input.value.length
          updateCursorPosition()
        }
      })
    }
  } else if (event.key === 'Tab') {
    event.preventDefault()
    if (suggestions.value.length > 0) {
      selectSuggestion(suggestions.value[selectedSuggestionIndex.value])
    } else {
      const completed = tabComplete(input.value)
      if (completed !== input.value) {
        input.value = completed
        nextTick(() => {
           if (inputRef.value) {
             inputRef.value.selectionStart = inputRef.value.selectionEnd = input.value.length
             updateCursorPosition()
           }
        })
      }
    }
  } else if (event.key === 'Escape') {
    if (showSuggestions.value) {
      showSuggestions.value = false
    } else {
      input.value = ''
      cursorPosition.value = 0
    }
  }
}

// Select a suggestion
const selectSuggestion = (suggestion: { name: string }) => {
  input.value = `/${suggestion.name}`
  showSuggestions.value = false
  inputRef.value?.focus()
  nextTick(() => {
    if (inputRef.value) {
      inputRef.value.selectionStart = inputRef.value.selectionEnd = input.value.length
      updateCursorPosition()
    }
  })
}

// Focus input on mount
onMounted(() => {
  inputRef.value?.focus()
})

// Focus input when clicking anywhere in the terminal
const focusInput = () => {
  inputRef.value?.focus()
}
</script>

<template>
  <div
    class="relative px-4 py-3"
    @click="focusInput"
  >
    <!-- Floating Command Bar Container -->
    <div class="max-w-3xl mx-auto relative group">
      <!-- Command Suggestions -->
      <Transition name="fade">
        <div
          v-if="showSuggestions && suggestions.length > 0"
          id="terminal-command-suggestions"
          role="listbox"
          class="bg-terminal-bg-secondary border border-terminal-border rounded-xl shadow-lg absolute bottom-full left-0 right-0 mb-3 command-suggestions max-h-48 overflow-y-auto"
        >
          <button
            v-for="(suggestion, index) in suggestions"
            :key="suggestion.name"
            :id="`terminal-command-suggestion-${index}`"
            role="option"
            :aria-selected="index === selectedSuggestionIndex"
            class="command-suggestion-item w-full text-left flex items-center"
            :class="{ selected: index === selectedSuggestionIndex }"
            @click="selectSuggestion(suggestion)"
            @mouseenter="selectedSuggestionIndex = index"
          >
            <span class="command-name text-terminal-green">/{{ suggestion.name }}&nbsp; - &nbsp;</span>
            <span class="command-desc text-terminal-text" >{{ suggestion.description }}</span>
          </button>
        </div>
      </Transition>

      <!-- Input Box -->
      <div 
        class="relative bg-terminal-bg-secondary border border-terminal-border rounded-xl shadow-lg transition-all duration-300 group-hover:border-terminal-green/50 group-hover:shadow-[0_0_15px_rgba(74,222,128,0.1)]"
      >
        <form @submit.prevent="handleSubmit" class="flex items-center gap-3 px-4 py-3">
          <!-- Prompt -->
          <span class="terminal-prompt whitespace-nowrap text-terminal-green select-none flex items-center gap-2 text-sm">
            <span class="text-terminal-green">➜</span>
            <span class="terminal-prompt-path">~</span>
          </span>

          <!-- Container for Input and Visuals -->
          <div class="relative flex-1">
              <!-- Visual Layer (What user sees) -->
              <div class="absolute inset-0 pointer-events-none flex font-mono text-[16px] leading-normal overflow-hidden whitespace-pre items-center">
                  <span class="text-terminal-green">{{ input.slice(0, cursorPosition) }}</span>
                  <span class="text-terminal-green animate-cursor-blink text-[1.1em] leading-none -mt-1">█</span>
                  <span class="text-terminal-green">{{ input.slice(cursorPosition) }}</span>
              </div>

              <!-- Real Input (Invisible but interactive) -->
              <input
                ref="inputRef"
                v-model="input"
                type="text"
                aria-label="Terminal command"
                role="combobox"
                aria-autocomplete="list"
                :aria-expanded="showSuggestions && suggestions.length > 0"
                aria-controls="terminal-command-suggestions"
                :aria-activedescendant="activeSuggestionId"
                class="text-terminal-green w-full opacity-0 cursor-text caret-transparent bg-transparent border-none outline-none p-0 m-0 font-mono text-[16px] h-6"
                autocomplete="off"
                autocapitalize="off"
                spellcheck="false"
                @keydown="handleKeydown"
                @input="updateCursorPosition"
                @click="updateCursorPosition"
                @select="updateCursorPosition"
              />
          </div>
          
          <!-- Return/Enter Hint -->
          <div class="text-terminal-text-muted text-xs font-mono opacity-50 hidden sm:block">
            ↩
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(4px);
}
</style>
