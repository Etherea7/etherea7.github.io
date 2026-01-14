<script setup lang="ts">
interface Props {
  expanded?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  expanded: false,
})

const emit = defineEmits<{
  toggle: []
}>()

const isExpanded = ref(props.expanded)

const toggle = () => {
  isExpanded.value = !isExpanded.value
  emit('toggle')
}

// Sync with prop changes
watch(
  () => props.expanded,
  (newVal) => {
    isExpanded.value = newVal
  }
)
</script>

<template>
  <div
    class="expandable-card rounded-2xl bg-white border-2 border-cream-200 overflow-hidden transition-all duration-500"
    :class="isExpanded ? 'shadow-xl' : 'shadow-md hover:shadow-lg'"
  >
    <!-- Header (always visible) -->
    <div
      @click="toggle"
      class="p-6 cursor-pointer transition-colors duration-300 hover:bg-cream-50"
    >
      <div class="flex items-start justify-between">
        <div class="flex-1">
          <slot name="header" />
        </div>

        <!-- Expand/Collapse Icon -->
        <button
          class="ml-4 p-2 rounded-full transition-all duration-300"
          :class="isExpanded ? 'bg-sage-100 rotate-180' : 'bg-cream-100'"
        >
          <Icon name="ph:caret-down" class="w-5 h-5 text-slate" />
        </button>
      </div>
    </div>

    <!-- Expandable Content -->
    <Transition
      enter-active-class="transition-all duration-500 ease-out"
      enter-from-class="max-h-0 opacity-0"
      enter-to-class="max-h-screen opacity-100"
      leave-active-class="transition-all duration-300 ease-in"
      leave-from-class="max-h-screen opacity-100"
      leave-to-class="max-h-0 opacity-0"
    >
      <div v-show="isExpanded" class="overflow-hidden">
        <div class="px-6 pb-6 border-t border-cream-200 pt-4">
          <slot name="content" />
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.expandable-card {
  will-change: box-shadow;
}
</style>
