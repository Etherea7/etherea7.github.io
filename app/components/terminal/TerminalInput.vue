<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useCommands } from '~/composables/useCommands'

const { executeCommand, getSuggestions, navigateHistory, tabComplete, resetHistoryIndex } = useCommands()

const input = ref('')
const inputRef = ref<HTMLInputElement | null>(null)
const showSuggestions = ref(false)
const selectedSuggestionIndex = ref(0)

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
})

// Handle form submission
const handleSubmit = () => {
  if (showSuggestions.value && suggestions.value.length > 0) {
    // Select highlighted suggestion
    selectSuggestion(suggestions.value[selectedSuggestionIndex.value])
    return
  }

  if (!input.value.trim()) return

  executeCommand(input.value)
  input.value = ''
  showSuggestions.value = false
  resetHistoryIndex()
}

// Handle keyboard navigation
const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'ArrowUp') {
    event.preventDefault()
    if (showSuggestions.value && suggestions.value.length > 0) {
      // Navigate suggestions
      selectedSuggestionIndex.value = Math.max(0, selectedSuggestionIndex.value - 1)
    } else {
      // Navigate command history
      const historyCommand = navigateHistory('up')
      if (historyCommand) input.value = historyCommand
    }
  } else if (event.key === 'ArrowDown') {
    event.preventDefault()
    if (showSuggestions.value && suggestions.value.length > 0) {
      // Navigate suggestions
      selectedSuggestionIndex.value = Math.min(suggestions.value.length - 1, selectedSuggestionIndex.value + 1)
    } else {
      // Navigate command history
      const historyCommand = navigateHistory('down')
      input.value = historyCommand
    }
  } else if (event.key === 'Tab') {
    event.preventDefault()
    if (suggestions.value.length > 0) {
      selectSuggestion(suggestions.value[selectedSuggestionIndex.value])
    } else {
      input.value = tabComplete(input.value)
    }
  } else if (event.key === 'Escape') {
    showSuggestions.value = false
  }
}

// Select a suggestion
const selectSuggestion = (suggestion: { name: string }) => {
  input.value = `/${suggestion.name}`
  showSuggestions.value = false
  inputRef.value?.focus()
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
    class="relative p-4"
    @click="focusInput"
  >
    <!-- Command Suggestions -->
    <Transition name="fade">
      <div
        v-if="showSuggestions && suggestions.length > 0"
        class="absolute bottom-full left-4 right-4 mb-2 command-suggestions max-h-48 overflow-y-auto"
      >
        <button
          v-for="(suggestion, index) in suggestions"
          :key="suggestion.name"
          class="command-suggestion-item w-full text-left flex items-center"
          :class="{ selected: index === selectedSuggestionIndex }"
          @click="selectSuggestion(suggestion)"
          @mouseenter="selectedSuggestionIndex = index"
        >
          <span class="command-name">/{{ suggestion.name }}&nbsp; - &nbsp;</span>
          <span class="command-desc">{{ suggestion.description }}</span>
        </button>
      </div>
    </Transition>

    <!-- Input Line -->
    <form @submit.prevent="handleSubmit" class="flex items-center gap-2">
      <!-- Prompt -->
      <span class="terminal-prompt whitespace-nowrap">
        <span class="terminal-prompt-user">visitor</span>@<span class="text-terminal-cyan">emmanuel.dev</span>
        <span class="terminal-prompt-path"> ~</span>
        <span class="terminal-prompt-symbol"> $</span>
      </span>

      <!-- Input Field -->
      <input
        ref="inputRef"
        v-model="input"
        type="text"
        class="terminal-input flex-1"
        style="background: transparent !important; border: none !important; outline: none !important; box-shadow: none !important; caret-color: #4ADE80;"
        placeholder="Type a command..."
        autocomplete="off"
        autocapitalize="off"
        spellcheck="false"
        @keydown="handleKeydown"
      />
    </form>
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
