<script setup lang="ts">
import { nextTick, ref, watch, onUnmounted } from 'vue'
import type { Experience } from '~/data/resume'
import { getTechIcon } from '~/data/techIcons'

interface Props {
  show: boolean
  item: Experience | null
}

const props = defineProps<Props>()

const emit = defineEmits<{
  close: []
}>()

const dialogRef = ref<HTMLElement | null>(null)
let previouslyFocusedElement: HTMLElement | null = null
const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && props.show) {
    emit('close')
    return
  }

  if (event.key === 'Tab' && props.show && dialogRef.value) {
    const focusableElements = Array.from(
      dialogRef.value.querySelectorAll<HTMLElement>(focusableSelector),
    )
    const firstElement = focusableElements[0]
    const lastElement = focusableElements.at(-1)

    if (!firstElement || !lastElement) {
      event.preventDefault()
      dialogRef.value.focus()
    } else if (event.shiftKey && (
      document.activeElement === firstElement
      || document.activeElement === dialogRef.value
    )) {
      event.preventDefault()
      lastElement.focus()
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault()
      firstElement.focus()
    }
  }
}

// Add/remove event listener
watch(() => props.show, (isShown) => {
  if (isShown) {
    previouslyFocusedElement = document.activeElement as HTMLElement | null
    document.addEventListener('keydown', handleKeydown)
    document.body.style.overflow = 'hidden'
    nextTick(() => dialogRef.value?.focus())
  } else {
    document.removeEventListener('keydown', handleKeydown)
    document.body.style.overflow = ''
    previouslyFocusedElement?.focus()
    previouslyFocusedElement = null
  }
})

// Cleanup on unmount
onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="show && item"
        ref="dialogRef"
        role="dialog"
        aria-modal="true"
        aria-label="Project or work details"
        tabindex="-1"
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        <!-- Backdrop -->
        <div
          class="absolute inset-0 bg-black/80 backdrop-blur-sm"
          @click="emit('close')"
        />

        <!-- Modal Content -->
        <div class="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-terminal-bg-secondary border border-terminal-border rounded-lg shadow-2xl">
          <!-- Header -->
          <div class="sticky top-0 flex items-start justify-between p-6 bg-terminal-bg-secondary/95 backdrop-blur-sm border-b border-terminal-border">
            <div>
              <div class="flex items-center gap-3 mb-2">
                <h2 class="text-xl font-bold text-terminal-text">
                  {{ item.type === 'project' ? item.role : item.company }}
                </h2>
                <span
                  class="text-xs px-2 py-1 rounded"
                  :class="item.type === 'project'
                    ? 'bg-terminal-cyan/10 text-terminal-cyan'
                    : 'bg-terminal-magenta/10 text-terminal-magenta'"
                >
                  {{ item.type === 'project' ? 'Project' : 'Work' }}
                </span>
              </div>
              <p class="text-terminal-text-muted">
                {{ item.type === 'project' ? item.company : item.role }}
              </p>
            </div>

            <button
              type="button"
              aria-label="Close details"
              @click="emit('close')"
              class="p-2 text-terminal-text-muted hover:text-terminal-text transition-colors"
            >
              <Icon name="ph:x" size="24" />
            </button>
          </div>

          <!-- Body -->
          <div class="p-6 space-y-6">
            <!-- Duration -->
            <div class="flex items-center gap-2 text-sm">
              <Icon name="ph:calendar" class="text-terminal-green" />
              <span class="text-terminal-text-muted">{{ item.duration }}</span>
            </div>

            <!-- Description -->
            <div>
              <h3 class="text-sm font-semibold text-terminal-text-muted uppercase tracking-wider mb-2">
                Description
              </h3>
              <p class="text-terminal-text leading-relaxed">
                {{ item.description }}
              </p>
            </div>

            <!-- Learnings / Achievements -->
            <div v-if="item.learnings.length > 0">
              <h3 class="text-sm font-semibold text-terminal-text-muted uppercase tracking-wider mb-3">
                {{ item.type === 'project' ? 'Key Features' : 'Key Achievements' }}
              </h3>
              <ul class="space-y-2">
                <li
                  v-for="(learning, index) in item.learnings"
                  :key="index"
                  class="flex items-start gap-3 text-terminal-text"
                >
                  <Icon
                    name="ph:check-circle-duotone"
                    size="18"
                    class="mt-0.5 text-terminal-green flex-shrink-0"
                  />
                  <span>{{ learning }}</span>
                </li>
              </ul>
            </div>

            <!-- Technologies -->
            <div v-if="item.technologies.length > 0">
              <h3 class="text-sm font-semibold text-terminal-text-muted uppercase tracking-wider mb-3">
                Technologies Used
              </h3>
              <div class="flex flex-wrap gap-2">
                <div
                  v-for="tech in item.technologies"
                  :key="tech"
                  class="flex items-center gap-2 px-3 py-2 bg-terminal-bg border border-terminal-border rounded-lg"
                >
                  <Icon
                    :name="getTechIcon(tech).icon"
                    size="18"
                    :class="getTechIcon(tech).color"
                  />
                  <span class="text-sm text-terminal-text">{{ tech }}</span>
                </div>
              </div>
            </div>

            <!-- External Link -->
            <div v-if="item.link">
              <a
                :href="item.link"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-4 py-2 bg-terminal-green/10 border border-terminal-green text-terminal-green rounded-lg hover:bg-terminal-green/20 transition-colors"
              >
                <Icon name="ph:arrow-square-out" size="18" />
                <span>View Project</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active > div:last-child,
.modal-leave-active > div:last-child {
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.modal-enter-from > div:last-child {
  transform: scale(0.95);
  opacity: 0;
}

.modal-leave-to > div:last-child {
  transform: scale(0.95);
  opacity: 0;
}
</style>
