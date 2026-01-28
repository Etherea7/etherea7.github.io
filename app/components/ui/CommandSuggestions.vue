<script setup lang="ts">
import type { Command } from '~/data/commands'

interface Props {
  suggestions: Command[]
  selectedIndex: number
  visible: boolean
}

defineProps<Props>()

const emit = defineEmits<{
  select: [command: Command]
}>()
</script>

<template>
  <Transition name="fade">
    <div
      v-if="visible && suggestions.length > 0"
      class="command-suggestions"
    >
      <button
        v-for="(suggestion, index) in suggestions"
        :key="suggestion.name"
        class="command-suggestion-item w-full text-left"
        :class="{ selected: index === selectedIndex }"
        @click="emit('select', suggestion)"
      >
        <span class="command-name">/{{ suggestion.name }}</span>
        <span class="command-desc">{{ suggestion.description }}</span>
      </button>
    </div>
  </Transition>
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
