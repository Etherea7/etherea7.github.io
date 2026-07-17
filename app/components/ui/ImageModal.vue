<script setup lang="ts">
import { nextTick, ref, watch, onUnmounted } from 'vue'

interface Props {
  show: boolean
  src: string
  alt?: string
}

const props = withDefaults(defineProps<Props>(), {
  alt: 'Image'
})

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
    <Transition name="image-modal">
      <div
        v-if="show"
        ref="dialogRef"
        role="dialog"
        aria-modal="true"
        :aria-label="`Image preview: ${alt}`"
        tabindex="-1"
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        <!-- Backdrop -->
        <div
          class="absolute inset-0 bg-black/90 backdrop-blur-md"
          @click="emit('close')"
        />

        <!-- Modal Content -->
        <div class="relative max-w-[90vw] max-h-[90vh]">
          <!-- Close Button -->
          <button
            type="button"
            aria-label="Close image preview"
            @click="emit('close')"
            class="absolute -top-12 right-0 p-2 text-white/70 hover:text-white transition-colors z-10"
            title="Close (ESC)"
          >
            <Icon name="ph:x" size="28" />
          </button>

          <!-- Image Container -->
          <div class="relative group">
            <img
              :src="src"
              :alt="alt"
              class="max-w-full max-h-[85vh] rounded-xl shadow-2xl object-contain border-2 border-white/10"
            />
            
            <!-- Image Alt Text Overlay -->
            <div 
              class="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent rounded-b-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              <p class="text-white text-sm text-center font-medium">{{ alt }}</p>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.image-modal-enter-active,
.image-modal-leave-active {
  transition: opacity 0.3s ease;
}

.image-modal-enter-from,
.image-modal-leave-to {
  opacity: 0;
}

.image-modal-enter-active > div:last-child,
.image-modal-leave-active > div:last-child {
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.image-modal-enter-from > div:last-child {
  transform: scale(0.9);
  opacity: 0;
}

.image-modal-leave-to > div:last-child {
  transform: scale(0.9);
  opacity: 0;
}
</style>
