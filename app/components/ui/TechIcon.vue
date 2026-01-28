<script setup lang="ts">
import { computed } from 'vue'
import { getTechIcon } from '~/data/techIcons'

interface Props {
  name: string
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  showLabel: false,
})

const iconData = computed(() => getTechIcon(props.name))

const sizeClasses = {
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base',
}

const iconSizes = {
  sm: 12,
  md: 16,
  lg: 20,
}
</script>

<template>
  <div
    class="tech-badge inline-flex items-center gap-1.5"
    :class="sizeClasses[size]"
    :title="iconData.name"
  >
    <Icon
      :name="iconData.icon"
      :size="iconSizes[size]"
      :class="iconData.color"
    />
    <span v-if="showLabel" class="text-terminal-text-muted">
      {{ iconData.name }}
    </span>
  </div>
</template>
