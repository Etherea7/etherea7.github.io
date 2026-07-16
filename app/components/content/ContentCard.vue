<script setup lang="ts">
interface Props {
  title: string
  subtitle?: string
  tags?: string[]
  clickable?: boolean
  accentColor?: 'cyan' | 'magenta' | 'yellow' | 'orange' | 'green'
}

const props = withDefaults(defineProps<Props>(), {
  subtitle: '',
  tags: () => [],
  clickable: true,
  accentColor: 'cyan',
})

const emit = defineEmits<{
  click: []
}>()

const colorClasses = {
  cyan: 'hover:border-terminal-cyan',
  magenta: 'hover:border-terminal-magenta',
  yellow: 'hover:border-terminal-yellow',
  orange: 'hover:border-terminal-orange',
  green: 'hover:border-terminal-green',
}
</script>

<template>
  <button
    type="button"
    class="content-card card-hover w-full p-6 text-left"
    :class="[
      clickable && 'cursor-pointer',
      colorClasses[accentColor],
    ]"
    :disabled="!clickable"
    @click="emit('click')"
  >
    <!-- Header -->
    <div class="flex items-start justify-between gap-4 mb-3">
      <div>
        <h3 class="content-card-title text-lg">{{ title }}</h3>
        <p v-if="subtitle" class="content-card-subtitle mt-1">{{ subtitle }}</p>
      </div>
      <slot name="badge" />
    </div>

    <!-- Content -->
    <slot />

    <!-- Tags -->
    <div v-if="tags.length > 0" class="flex flex-wrap gap-2 mt-4">
      <TechIcon
        v-for="tag in tags"
        :key="tag"
        :name="tag"
        size="sm"
        show-label
      />
    </div>

    <!-- Footer -->
    <slot name="footer" />
  </button>
</template>
