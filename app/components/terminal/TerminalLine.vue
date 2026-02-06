<script setup lang="ts">
import { computed } from 'vue'
import type { TerminalEntry } from '~/composables/useTerminal'

const props = defineProps<{
  entry: TerminalEntry
}>()

const parsedContent = computed(() => {
  if (props.entry.type !== 'output') return []
  
  const urlRegex = /(https?:\/\/[^\s]+)/g
  const parts = props.entry.content.split(urlRegex)
  
  return parts.map(part => ({
    text: part,
    isUrl: /^(https?:\/\/[^\s]+)$/.test(part)
  }))
})

// Format timestamp
const formatTime = (date: Date) => {
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
}
</script>

<template>
  <div class="terminal-line font-mono text-sm">
    <!-- Command Line -->
    <div v-if="entry.type === 'command'" class="flex items-start gap-2">
      <span class="terminal-prompt whitespace-nowrap">
        <span class="text-terminal-cyan">visitor</span>@<span class="text-terminal-magenta">emmanuel.dev</span>
        <span class="text-terminal-text-muted"> ~</span>
        <span class="text-terminal-green"> $</span>
      </span>
      <span class="text-terminal-green">{{ entry.content }}</span>
    </div>

    <!-- Component Line -->
    <div v-if="entry.component" class="terminal-component mt-4 mb-4">
      <component :is="entry.component" />
    </div>

    <!-- Output Line -->
    <div v-else-if="entry.type === 'output'" class="terminal-output whitespace-pre">
      <template v-for="(part, index) in parsedContent" :key="index">
        <a 
          v-if="part.isUrl" 
          :href="part.text" 
          target="_blank" 
          rel="noopener noreferrer" 
          class="text-terminal-cyan hover:underline"
        >{{ part.text }}</a>
        <span v-else>{{ part.text }}</span>
      </template>
    </div>

    <!-- Error Line -->
    <div v-else-if="entry.type === 'error'" class="terminal-output-error flex items-center gap-2">
      <Icon name="ph:x-circle" size="16" />
      <span>{{ entry.content }}</span>
    </div>

    <!-- System Line -->
    <div v-else-if="entry.type === 'system'" class="terminal-output-muted flex items-center gap-2">
      <Icon name="ph:info" size="16" class="text-terminal-cyan" />
      <span>{{ entry.content }}</span>
    </div>
  </div>
</template>

<style scoped>
.terminal-line {
  line-height: 1.6;
}
</style>
