<script setup lang="ts">
const props = defineProps<{
  title?: string
  subtitle?: string
  noPadding?: boolean
  transparent?: boolean
  class?: string
}>()
</script>

<template>
  <div 
    class="relative group rounded-3xl border-2 border-[var(--accent-primary)]/30 bg-white backdrop-blur-sm overflow-hidden transition-all duration-300 hover:border-[var(--accent-primary)] hover:shadow-xl hover:shadow-[var(--accent-primary)]/10 hover:-translate-y-1"
    :class="[props.class, { 'p-6': !noPadding, 'bg-transparent border-none': transparent }]"
  >
    <!-- Glass reflection effect with green tint -->
    <div class="absolute inset-0 bg-gradient-to-br from-[var(--accent-primary)]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
    
    <!-- Content -->
    <div class="relative z-10 h-full flex flex-col">
      <div v-if="title || subtitle" class="mb-4">
        <h3 v-if="title" class="font-pixel text-lg text-[var(--accent-primary)]">{{ title }}</h3>
        <p v-if="subtitle" class="text-sm text-gray-600">{{ subtitle }}</p>
      </div>
      <slot />
    </div>
  </div>
</template>

